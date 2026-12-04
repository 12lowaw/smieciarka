// Miasto: Elektrobus, śmieciarka, kosze i wyścig
import { CONFIG } from '../data/config.js';
import { TEXTS } from '../data/texts.js';
import { state, depositCargo, recordLost, cargoCapacity, hasBuilt, busBoosted } from '../core/state.js';
import { on, emit } from '../core/events.js';
import { openOverlay, isOverlayOpen } from '../core/scenes.js';
import { el, pick, timers } from '../core/assets.js';
import { play } from '../core/sfx.js';
import { DIRS, find, passable } from '../city/grid.js';
import { renderMap, setPointBuilt, TILE } from '../city/mapView.js';
import { createVehicle } from '../city/vehicle.js';
import { createBins, fillBin, emptyBin, ewasteIn, tickBins, drawBins } from '../city/bins.js';
import { createTruck } from '../city/truck.js';
import { createInput } from '../city/input.js';
import { applyEvent, eventDef, showEventCard } from '../city/dayEvents.js';
import { trail, floatText, routeDots, nightfall, createResidents } from '../city/effects.js';

const STEP = 0.05;          // s – krok pętli ruchu
const INTRO_DELAY = 2000;
const INTRO_GAP = 4000;

let scene = null;

const say = (text, mood) => emit('say', { text, mood });

function sidePanel(input) {
  const panel = el('aside', 'city-panel');
  const info = el('div', 'card city-info');
  const event = el('div', 'city-event');
  info.append(
    el('h3', '', 'Wyścig o sprzęt'),
    el('p', '', '⌨️ Strzałki / WSAD'),
    el('p', '', '🗑️ Liczba przy koszu = elektroodpady'),
    el('p', '', '🚛 Pomarańczowy kosz = cel śmieciarki'),
    el('p', '', '🏭 Ładunek oddajesz na PSZOK'),
    event,
  );
  panel.append(info, input.pad);
  return { panel, event };
}

function build(root) {
  const input = createInput();
  const { panel, event } = sidePanel(input);
  const wrap = el('div', 'map-wrap');
  const map = renderMap();
  const route = el('div', 'route');
  const shade = el('div', 'night');
  const timer = timers();
  const bins = createBins();
  const blocked = new Set();
  const bus = createVehicle('bus', '🚌', 'Elektrobus', find('E'));
  const garbage = createVehicle('truck', '🚛', 'Śmieciarka', find('G'));
  const arrow = el('div', 'bus-arrow', '➤');
  bus.node.append(arrow);
  map.append(route, ...bins.map((b) => b.view.node), bus.node, garbage.node, shade);
  wrap.append(map);
  root.append(panel, wrap);

  const s = {
    root, map, wrap, route, shade, input, timer, bins, blocked, bus, garbage, arrow, event,
    now: 0, running: false, paused: false, busWait: 0, lastWarn: -Infinity, offs: [],
    residents: createResidents(map, blocked, timer),
  };
  s.truck = createTruck({
    vehicle: garbage, bins, blocked,
    onArrive: (bin, seconds, now) => collect(s, bin, seconds, now),
    onStep: (pos) => trail(map, pos, 'truck', timer),
  });
  return s;
}

function collect(s, bin, seconds, now) {
  const lost = ewasteIn(bin).length;
  if (lost) recordLost(lost);
  emptyBin(bin, now);
  emit('bin:collected', { binId: bin.id, lost });
  s.garbage.node.classList.add('working');
  bin.view.node.classList.add('blink');
  s.timer.later(seconds * 1000, () => {
    s.garbage.node.classList.remove('working');
    bin.view.node.classList.remove('blink');
  });
  if (!lost) return;
  say(pick(TEXTS.reactions.truckFirst), 'worried');
  play('truck');
  s.wrap.classList.remove('shake');
  void s.wrap.offsetWidth;
  s.wrap.classList.add('shake');
}

function warnAbout(s, binId) {
  const bin = s.bins.find((b) => b.id === binId);
  const threshold = hasBuilt('sensor') ? 1 : CONFIG.TRUCK_BIG_LOAD;
  if (ewasteIn(bin).length < threshold || s.now - s.lastWarn < CONFIG.TRUCK_WARN_COOLDOWN) return;
  s.lastWarn = s.now;
  say(TEXTS.reactions.truckBig[0], 'worried');
}

function enterTile(s) {
  const { x, y } = s.bus.pos;
  const bin = s.bins.find((b) => b.x === x && b.y === y);
  if (bin?.items.length) {
    s.input.clear();
    openOverlay('smietnik', { binId: bin.id, items: bin.items.map((i) => ({ ...i })) });
    return;
  }
  const pszok = find('P');
  if (x !== pszok.x || y !== pszok.y) return;
  if (!state.cargo.length) { say(pick(TEXTS.reactions.emptyCargo), 'neutral'); return; }
  const count = depositCargo();
  floatText(s.map, s.bus.pos, `+${count} 📦`, s.timer);
  play('good');
  say(pick(TEXTS.reactions.deposited), 'happy');
}

function driveBus(s) {
  if (s.busWait > 0) { s.busWait -= STEP; return; }
  const dir = s.input.wanted().find((d) => passable(s.bus.pos.x + DIRS[d][0], s.bus.pos.y + DIRS[d][1], s.blocked));
  s.input.consume();
  s.bus.node.classList.toggle('driving', Boolean(dir));
  if (!dir) return;
  const seconds = CONFIG.BUS_TILE_SECONDS * (state.upgrades.engine ? CONFIG.UPGRADES.engine.factor : 1)
    * (busBoosted() ? CONFIG.BUS_BATTERY_FACTOR : 1);
  trail(s.map, s.bus.pos, 'bus', s.timer);
  s.bus.moveTo({ x: s.bus.pos.x + DIRS[dir][0], y: s.bus.pos.y + DIRS[dir][1] }, seconds);
  s.busWait = seconds - STEP / 2;
  enterTile(s);
}

function draw(s) {
  drawBins(s.bins, s.truck.target?.id, s.truck.eta());
  routeDots(s.route, s.truck.target ? s.truck.path : []);
  const full = state.cargo.length >= cargoCapacity();
  s.bus.node.classList.toggle('full', full);
  const [px, py] = s.map.dataset.pszok.split(',').map(Number);
  const angle = Math.atan2(py - s.bus.pos.y, px - s.bus.pos.x) * (180 / Math.PI);
  s.arrow.style.transform = `rotate(${angle}deg) translateX(${TILE * 0.7}px)`;
  nightfall(s.shade, s.map);
}

function frame(s) {
  if (!s.running || s.paused || isOverlayOpen()) return;
  s.now += STEP;
  s.truck.update(STEP, s.now);
  s.residents(STEP);
  driveBus(s);
  draw(s);
}

function startDay(s) {
  s.running = true;
  s.bins.forEach((b) => fillBin(b, s.now));
  const def = eventDef();
  if (def) {
    applyEvent(s);
    s.event.textContent = `${def.emoji} ${def.title}`;
    emit('game:pause');
    showEventCard(s.root, s.timer, () => { if (!isOverlayOpen()) emit('game:resume'); });
  }
  if (state.day === 1) {
    TEXTS.intro.forEach((line, i) => s.timer.later(INTRO_DELAY + i * INTRO_GAP, () => say(line, 'happy')));
  }
  draw(s);
}

function listen(s) {
  s.offs = [
    on('day:start', () => startDay(s)),
    on('day:end', () => { s.running = false; s.input.clear(); }),
    on('game:pause', () => { s.paused = true; s.input.clear(); s.map.classList.add('paused'); }),
    on('game:resume', () => { s.paused = false; s.input.clear(); s.map.classList.remove('paused'); }),
    on('tick', ({ dt }) => tickBins(s.bins, dt, s.now)),
    on('truck:target', ({ binId }) => warnAbout(s, binId)),
    on('network:built', ({ id }) => setPointBuilt(s.map, id, true)),
    on('overlay:closed', ({ id, result }) => {
      if (id !== 'smietnik' || !result) return;
      const bin = s.bins.find((b) => b.id === result.binId);
      if (!bin) return;
      bin.items = result.left;
      if (!ewasteIn(bin).length) bin.star = false;
      draw(s);
    }),
  ];
}

export default {
  id: 'miasto',
  type: 'screen',
  mount(root) {
    scene = build(root);
    ['school', 'shop'].forEach((id) => setPointBuilt(scene.map, id, state.network[id]));
    listen(scene);
    scene.loop = setInterval(() => frame(scene), STEP * 1000);
  },
  unmount() {
    if (!scene) return;
    clearInterval(scene.loop);
    scene.timer.clear();
    scene.input.destroy();
    scene.offs.forEach((off) => off());
    scene = null;
  },
};

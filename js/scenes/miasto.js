// Miasto: elektrośmieciarka objeżdża PSZOK-i i kosze na elektroodpady
import { CONFIG } from '../data/config.js';
import { TEXTS } from '../data/texts.js';
import { state, depositCargo, recordLost, cargoCapacity, hasBuilt, busBoosted } from '../core/state.js';
import { finishDay } from '../core/flow.js';
import { on, emit } from '../core/events.js';
import { openOverlay, isOverlayOpen } from '../core/scenes.js';
import { el, button, fold, pick, timers } from '../core/assets.js';
import { play, engine } from '../core/sfx.js';
import { DIRS, COLS, ROWS, bfs, find, passable } from '../city/grid.js';
import { renderMap, setPointBuilt, TILE } from '../city/mapView.js';
import { createVehicle } from '../city/vehicle.js';
import { createBins, fillBin, isOpen, tickBins, drawBins } from '../city/bins.js';
import { createInput } from '../city/input.js';
import { applyEvent, eventDef, showEventCard } from '../city/dayEvents.js';
import { trail, floatText, nightfall, createResidents } from '../city/effects.js';

const STEP = 0.05;          // s – krok pętli ruchu
const INTRO_DELAY = 2000;
const INTRO_GAP = 4000;

let scene = null;

const say = (text, mood) => emit('say', { text, mood });

function sidePanel(input) {
  const panel = el('aside', 'city-panel');
  const help = fold(TEXTS.city.helpTitle, ...TEXTS.city.help.map((line) => el('p', '', line)));
  help.classList.add('card', 'city-info');
  const event = el('div', 'city-event');
  const actions = el('div', 'city-end');
  const stop = button(TEXTS.city.pause, 'btn-ghost btn-small', () => {});
  const finish = button(TEXTS.city.finish, 'btn-primary btn-small', () => {});
  actions.append(stop, finish);
  panel.append(help, event, actions, input.pad);
  return { panel, event, stop, finish };
}

function build(root) {
  const input = createInput();
  const { panel, event, stop, finish } = sidePanel(input);
  const wrap = el('div', 'map-wrap');
  const map = renderMap();
  const shade = el('div', 'night');
  const timer = timers();
  const bins = createBins();
  const blocked = new Set();
  const bus = createVehicle('ewaste_truck', '🚚', 'Pojazd zbiórki', find('E'));
  bus.node.classList.add('vehicle-bus');
  const arrow = el('div', 'bus-arrow', '➤');
  bus.node.append(arrow);
  map.append(...bins.map((b) => b.view.node), bus.node, shade);
  wrap.append(map);
  root.append(panel, wrap);

  return {
    root, map, wrap, shade, input, timer, bins, blocked, bus, arrow, event, stop, finish,
    now: 0, running: false, paused: false, busWait: 0, heading: null, want: null, path: [], lastWarn: -Infinity, offs: [],
    residents: createResidents(map, blocked, timer),
  };
}

function overflow(s, count) {
  recordLost(count);
  if (s.now - s.lastWarn < CONFIG.TRUCK_WARN_COOLDOWN) return;
  s.lastWarn = s.now;
  say(pick(TEXTS.reactions.overflow), 'worried');
}

function unload(s) {
  if (!state.cargo.length) { say(pick(TEXTS.reactions.emptyCargo), 'neutral'); return; }
  halt(s);
  const count = depositCargo();
  floatText(s.map, s.bus.pos, `+${count} 📦`, s.timer);
  play('unload');
  say(pick(TEXTS.reactions.deposited), 'happy');
}

function enterTile(s) {
  const { x, y } = s.bus.pos;
  const bin = s.bins.find((b) => b.x === x && b.y === y);
  if (bin && isOpen(bin) && bin.items.length) {
    halt(s);
    openOverlay('smietnik', { binId: bin.id, type: bin.type, items: bin.items.map((i) => ({ ...i })) });
    return;
  }
  const base = find('G');
  if (x === base.x && y === base.y) unload(s);
}

function halt(s) {
  engine(false);
  s.input.clear();
  s.heading = null;
  s.want = null;
  s.path = [];
}

const canGo = (s, dir) => passable(s.bus.pos.x + DIRS[dir][0], s.bus.pos.y + DIRS[dir][1], s.blocked);
const BACK = { left: 'right', right: 'left', up: 'down', down: 'up' };

const dirTo = (from, to) => Object.keys(DIRS).find((d) => from.x + DIRS[d][0] === to.x && from.y + DIRS[d][1] === to.y);

// bez klawisza pojazd jedzie dalej prosto i sam pokonuje zakręty; na rozwidleniu bez drogi prosto staje
function cruise(s) {
  if (!s.heading) return null;
  if (canGo(s, s.heading)) return s.heading;
  const turns = Object.keys(DIRS).filter((d) => d !== BACK[s.heading] && canGo(s, d));
  return turns.length === 1 ? turns[0] : null;
}

function nextDirection(s) {
  const pressed = s.input.wanted();
  if (pressed.length) { s.want = pressed[0]; s.path = []; }
  s.input.consume();
  if (s.path.length) return dirTo(s.bus.pos, s.path.shift()) ?? null;
  // skręt wciśnięty za wcześnie czeka do najbliższej okazji
  const dir = [...pressed, s.want].find((d) => d && canGo(s, d));
  if (!dir) return cruise(s);
  if (dir === s.want) s.want = null;
  return dir;
}

function driveBus(s) {
  if (s.busWait > 0) { s.busWait -= STEP; return; }
  const dir = nextDirection(s);
  s.heading = dir;
  s.bus.node.classList.toggle('driving', Boolean(dir));
  engine(Boolean(dir));
  if (!dir) return;
  const seconds = CONFIG.BUS_TILE_SECONDS * (state.upgrades.engine ? CONFIG.UPGRADES.engine.factor : 1)
    * (busBoosted() ? CONFIG.BUS_BATTERY_FACTOR : 1);
  trail(s.map, s.bus.pos, 'bus', s.timer);
  s.bus.moveTo({ x: s.bus.pos.x + DIRS[dir][0], y: s.bus.pos.y + DIRS[dir][1] }, seconds);
  s.busWait = seconds - STEP / 2;
  if (!s.path.length) enterTile(s);      // w trasie z kliknięcia otwieramy dopiero cel
}

// kliknięcie w drogę lub punkt na mapie: pojazd sam tam dojedzie
function driveTo(s, event) {
  if (s.paused || isOverlayOpen()) return;
  const box = s.map.getBoundingClientRect();
  const goal = {
    x: Math.floor(((event.clientX - box.left) / box.width) * COLS),
    y: Math.floor(((event.clientY - box.top) / box.height) * ROWS),
  };
  if (!passable(goal.x, goal.y, s.blocked)) return;
  const path = bfs(s.bus.pos, goal, s.blocked);
  if (!path?.length) return;
  halt(s);
  s.path = path;
}

function bindDriving(s) {
  s.map.addEventListener('click', (e) => driveTo(s, e));
  const stop = el('button', 'dpad-stop', '⏹');
  stop.type = 'button';
  stop.title = TEXTS.city.stop;
  stop.addEventListener('click', () => { halt(s); stop.blur(); });
  s.input.pad.append(stop);
  const key = (e) => { if (e.code === 'Space') { e.preventDefault(); halt(s); } };
  addEventListener('keydown', key);
  s.offs.push(() => removeEventListener('keydown', key));
}

function draw(s) {
  drawBins(s.bins);
  const full = state.cargo.length >= cargoCapacity();
  s.bus.node.classList.toggle('full', full);
  const [px, py] = s.map.dataset.base.split(',').map(Number);
  const angle = Math.atan2(py - s.bus.pos.y, px - s.bus.pos.x) * (180 / Math.PI);
  s.arrow.style.transform = `rotate(${angle}deg) translateX(${TILE * 0.7}px)`;
  nightfall(s.shade, s.map);
}

function frame(s) {
  if (!s.running || s.paused || isOverlayOpen()) return;
  s.now += STEP;
  s.residents(STEP);
  driveBus(s);
  draw(s);
}

function pause(s) {
  if (!s.running || s.paused || isOverlayOpen()) return;
  emit('game:pause');
  const veil = el('div', 'veil');
  const card = el('div', 'card info-card pop');
  card.append(el('h2', '', TEXTS.city.paused), button(TEXTS.city.resume, 'btn-primary', () => { veil.remove(); emit('game:resume'); }));
  veil.append(card);
  s.root.append(veil);
}

// wcześniejszy koniec: reszta dnia mija bez nas, więc przepełnione punkty też się liczą
function finishEarly(s) {
  let lost = 0;
  for (let left = CONFIG.DEMO ? 0 : state.timeLeft; left >= 1; left -= 1) {
    s.now += 1;
    lost += tickBins(s.bins, 1, s.now, hasBuilt('sensor'));
  }
  if (lost) recordLost(lost);
  finishDay();
}

function bindPause(s) {
  s.finish.addEventListener('click', () => finishEarly(s));
  s.stop.addEventListener('click', () => { s.stop.blur(); pause(s); });
  const key = (e) => { if (e.code === 'Escape') pause(s); };
  const hidden = () => { if (document.hidden) pause(s); };
  addEventListener('keydown', key);
  addEventListener('visibilitychange', hidden);
  s.offs.push(() => removeEventListener('keydown', key), () => removeEventListener('visibilitychange', hidden));
}

// karta z zadaniem dnia; po niej ewentualne wydarzenie
function briefing(s, onDone) {
  const day = TEXTS.scenario.days[Math.min(state.day, TEXTS.scenario.days.length) - 1];
  const veil = el('div', 'veil briefing');
  const card = el('div', 'card info-card pop');
  card.append(el('small', '', `${TEXTS.scenario.heading} ${state.day}`), el('h2', '', day.title), el('p', '', day.story),
    el('p', 'goal', `${TEXTS.scenario.goal} ${day.goal}`),
    button(TEXTS.scenario.start, 'btn-primary', () => { veil.remove(); onDone(); }));
  veil.append(card);
  s.root.append(veil);
}

function startDay(s) {
  s.running = true;
  s.bins.forEach((b) => fillBin(b, s.now));
  const def = eventDef();
  if (def) {
    applyEvent(s);
    s.event.textContent = `${def.emoji} ${def.title}`;
  }
  const resume = () => { if (!isOverlayOpen()) emit('game:resume'); };
  const begin = () => {
    if (def) showEventCard(s.root, s.timer, resume);
    else resume();
    if (state.day === 1) TEXTS.intro.forEach((line, i) => s.timer.later(INTRO_DELAY + i * INTRO_GAP, () => say(line, 'happy')));
  };
  emit('game:pause');
  briefing(s, begin);
  draw(s);
}

function listen(s) {
  s.offs = [
    on('day:start', () => startDay(s)),
    on('day:end', () => { s.running = false; halt(s); }),
    on('game:pause', () => { s.paused = true; halt(s); s.map.classList.add('paused'); }),
    on('game:resume', () => { s.paused = false; halt(s); s.map.classList.remove('paused'); }),
    on('tick', ({ dt }) => {
      const lost = tickBins(s.bins, dt, s.now, hasBuilt('sensor'));
      if (lost) overflow(s, lost);
    }),
    on('network:built', ({ id }) => setPointBuilt(s.map, id, true)),
    on('overlay:closed', ({ id, result }) => {
      if (id !== 'smietnik' || !result) return;
      const bin = s.bins.find((b) => b.id === result.binId);
      if (!bin) return;
      bin.items = result.left;
      if (!bin.items.length) bin.star = false;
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
    bindPause(scene);
    bindDriving(scene);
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

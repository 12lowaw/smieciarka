// Tryb pokazowy (?demo=<etap>): jedna ciągła rozgrywka z opisem kroków i autopilotem
import { CONFIG } from '../data/config.js';
import { TEXTS } from '../data/texts.js';
import { state, newInstance, takeDepot, resetGame } from './state.js';
import { showScreen, openOverlay } from './scenes.js';
import { beginDay, goBatteries, openSorting, openPlant, goFactory } from './flow.js';
import { fillState } from './mock.js';
import { act, pause, currentStage, resetRoute } from './demoPilot.js';
import { el } from './assets.js';

const WATCH_MS = 300;
const START_POINTS = 150;                                   // starczy na punkt w szkole
const STOCK = { copper: 2, plastic: 4, glass: 2 };          // zapas na pierwsze budowle

const pszok = () => [['smartfon', 90], ['bateria', 95], ['laptop', 70], ['router', 85], ['powerbank', 80], ['toster', 40]]
  .map(([id, c]) => newInstance(id, c));

// etapy w oknach otwieramy od razu, z ekranem przejazdu w tle
const under = (leg, open, items) => { showScreen('transport', { leg }); open(items); };

// nowa rozgrywka pokazowa od pierwszego dnia
function freshGame() {
  resetGame();
  resetRoute();
  state.points = START_POINTS;
  Object.assign(state.materials, STOCK);
  beginDay();
}

// skok do etapu (z przykładowym stanem)
const JUMPS = {
  start: () => showScreen('start'),
  miasto: () => beginDay(),
  zbieranie: () => { beginDay(); document.querySelector('.briefing button')?.click?.(); openOverlay('smietnik', { binId: 0, type: 'pszok', items: pszok() }); },
  baterie: goBatteries,
  sortownia: () => under('sorting', openSorting, takeDepot()),
  zaklad: () => under('plant', openPlant, state.toRecycle.splice(0)),
  fabryka: goFactory,
  dzien: () => showScreen('koniecDnia'),
  final: () => showScreen('final'),
};
const IDS = Object.keys(JUMPS);

const pilot = { timer: null, mode: null, from: null };

function stopPilot() {
  clearTimeout(pilot.timer);
  pilot.mode = null;
}

function loop() {
  const stage = currentStage();
  if (stage === 'final' || (pilot.mode === 'step' && stage !== pilot.from)) { stopPilot(); return; }
  const wait = pause();
  pilot.timer = setTimeout(() => {
    if (!pilot.mode) return;
    const next = act(freshGame);
    pilot.timer = setTimeout(loop, next);
  }, wait);
}

function runPilot(mode) {
  const wasAuto = pilot.mode === 'all';
  stopPilot();
  if (mode === 'all' && wasAuto) return;          // drugi klik zatrzymuje cały pokaz
  pilot.mode = mode;
  pilot.from = currentStage();
  loop();
}

function button(label, className, onClick) {
  const node = el('button', className, label);
  node.type = 'button';
  node.addEventListener('click', () => { node.blur(); onClick(); });
  return node;
}

const link = (href, label) => { const a = el('a', '', label); a.href = href; return a; };

function bar() {
  const t = TEXTS.demo;
  const nav = el('nav', 'demo-bar');
  const guide = el('p', 'demo-guide');
  const row = el('div', 'demo-row');
  const chips = IDS.map((id, i) => link(`?demo=${id}`, `${i + 1}. ${t.stages[id][0]}`));
  const one = button(t.run, 'main', () => runPilot('step'));
  const all = button(t.auto, 'main', () => runPilot('all'));
  row.append(one, all, ...chips, link('?demo=start', t.again), link(location.pathname, t.exit));
  nav.append(guide, row);

  let shown = null;
  const draw = () => {
    const stage = currentStage();
    if (pilot.mode === 'step' && stage !== pilot.from) stopPilot();   // krok skończony
    const label = pilot.mode === 'all' ? t.stop : t.auto;
    if (all.textContent !== label) all.textContent = label;
    one.disabled = stage === 'final';
    all.disabled = stage === 'final';
    if (stage === shown) return;
    shown = stage;
    const index = IDS.indexOf(stage);
    guide.replaceChildren(el('strong', '', `${t.step} ${index + 1}/${IDS.length} · ${t.stages[stage][0]}`),
      el('span', '', `${t.stages[stage][1]} ${stage === 'final' ? '' : t.hint}`));
    chips.forEach((c, i) => c.classList.toggle('now', i === index));
  };
  setInterval(draw, WATCH_MS);
  return { nav, draw };
}

export function runDemoIfRequested() {
  if (!CONFIG.DEMO) return false;
  const wanted = new URLSearchParams(location.search).get('demo');
  const id = IDS.includes(wanted) ? wanted : 'start';
  if (id === 'start') resetGame();
  else { fillState(1); state.cargo = []; }
  const { nav, draw } = bar();
  document.body.append(nav);
  JUMPS[id]();
  draw();
  return true;
}

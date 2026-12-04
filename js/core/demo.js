// Tryb pokazowy (?demo=<etap>): pasek na dole, każdy etap otwiera się jednym kliknięciem
import { CONFIG } from '../data/config.js';
import { state, newInstance, takeDepot } from './state.js';
import { showScreen, openOverlay } from './scenes.js';
import { beginDay, goBatteries, openSorting, openPlant, goFactory } from './flow.js';
import { fillState } from './mock.js';
import { el } from './assets.js';

const pszok = () => [['smartfon', 90], ['bateria', 95], ['laptop', 70], ['router', 85], ['powerbank', 80], ['toster', 40]]
  .map(([id, c]) => newInstance(id, c));

// etapy w oknach otwieramy od razu, z ekranem przejazdu w tle
const under = (leg, open, items) => { showScreen('transport', { leg }); open(items); };

const STAGES = [
  ['start', '1. Start', () => showScreen('start')],
  ['miasto', '2. Miasto', () => beginDay()],
  ['zbieranie', '3. PSZOK', () => { beginDay(); document.querySelector('.briefing button')?.click?.(); openOverlay('smietnik', { binId: 0, type: 'pszok', items: pszok() }); }],
  ['baterie', '4. Baterie', goBatteries],
  ['sortownia', '5. Sortownia', () => under('sorting', openSorting, takeDepot())],
  ['zaklad', '6. Zakład', () => under('plant', openPlant, state.toRecycle.splice(0))],
  ['fabryka', '7. Fabryka', goFactory],
  ['dzien', '8. Koniec dnia', () => showScreen('koniecDnia')],
  ['final', '9. Finał', () => showScreen('final')],
];

function bar(index) {
  const nav = el('nav', 'demo-bar');
  const link = (id, label, className = '') => {
    const a = el('a', className, label);
    a.href = id ? `?demo=${id}` : location.pathname;
    nav.append(a);
  };
  STAGES.forEach(([id, label], i) => link(id, label, i === index ? 'now' : ''));
  const next = STAGES[index + 1];
  if (next) link(next[0], 'Następny etap ➜', 'next');
  link(null, '✕ Wyjdź');
  return nav;
}

export function runDemoIfRequested() {
  if (!CONFIG.DEMO) return false;
  const wanted = new URLSearchParams(location.search).get('demo');
  const index = Math.max(0, STAGES.findIndex(([id]) => id === wanted));
  fillState(1);
  state.cargo = [];
  document.body.append(bar(index));
  STAGES[index][2]();
  return true;
}

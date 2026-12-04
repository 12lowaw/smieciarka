// Przejazd ciężarówki między etapami obiegu
import { CONFIG } from '../data/config.js';
import { TEXTS } from '../data/texts.js';
import { el, button, asset, timers } from '../core/assets.js';
import { play } from '../core/sfx.js';

const ENDS = {
  battery: { from: ['battery_bin', '🔋'], to: ['hazard', '⚠️'], truck: ['battery_truck', '🚛'] },
  sorting: { from: ['pszok', '♻️'], to: ['sorting', '🏢'], truck: ['ewaste_truck', '🚚'] },
  plant: { from: ['sorting', '🏢'], to: ['plant', '🏭'], truck: ['ewaste_truck', '🚚'] },
  factory: { from: ['plant', '🏭'], to: ['factory', '🏗️'], truck: ['ewaste_truck', '🚚'] },
};
let timer = null;

function stop([file, emoji], label) {
  const box = el('figure', 'stop');
  box.append(asset('city', file, emoji, label, 'stop-img'), el('figcaption', '', label));
  return box;
}

export default {
  id: 'transport',
  type: 'screen',
  mount(root, { leg = 'plant', count, onDone }) {
    timer = timers();
    const text = TEXTS.transport[leg];
    let done = false;
    const finish = () => { if (done) return; done = true; timer.clear(); onDone?.(); };
    const road = el('div', 'transport-road');
    road.style.setProperty('--drive', `${CONFIG.TRANSPORT_SECONDS}s`);
    road.append(asset('city', ...ENDS[leg].truck, text.title, 'transport-truck'));
    const stops = el('div', 'stops');
    stops.append(stop(ENDS[leg].from, text.from), stop(ENDS[leg].to, text.to));
    const card = el('section', 'card transport-card pop');
    card.append(el('h2', '', text.title), el('p', '', text.desc));
    if (count) card.append(el('span', 'badge', `Na pace: ${count} szt.`));
    root.append(card, stops, road, button(TEXTS.transport.skip, 'btn-primary btn-big transport-skip', finish));
    play('truck');
    if (!CONFIG.DEMO) timer.later(CONFIG.TRANSPORT_SECONDS * 1000, finish);   // w demo czekamy na klik
  },
  unmount() { timer?.clear(); },
};

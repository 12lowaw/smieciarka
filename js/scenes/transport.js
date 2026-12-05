// Przejazd ciężarówki między etapami obiegu
import { CONFIG } from '../data/config.js';
import { TEXTS } from '../data/texts.js';
import { MATERIALS } from '../data/items.js';
import { el, button, asset, materialImg, timers } from '../core/assets.js';
import { play } from '../core/sfx.js';

const ENDS = {
  plant: { from: ['pszok', '♻️'], to: ['plant', '🏭'], truck: ['ewaste_truck', '🚚'] },
  battery: { from: ['plant', '🏭'], to: ['battery_plant', '🔋'], truck: ['battery_truck', '🚛'] },
  factory: { from: ['battery_plant', '🏭'], to: ['factory', '🏗️'], truck: ['ewaste_truck', '🚚'] },
};
let timer = null;

// co odzyska specjalny zakład z baterii
function recoveredList(ids) {
  const sums = ids.reduce((all, id) => ({ ...all, [id]: (all[id] || 0) + 1 }), {});
  const box = el('div', 'summary-chips');
  Object.entries(sums).forEach(([id, n]) => {
    const chip = el('span', `badge mat-${id}`);
    chip.append(materialImg(id, MATERIALS[id], 'badge-img'), el('span', '', `${MATERIALS[id].name} ×${n}`));
    box.append(chip);
  });
  return box;
}

function stop([file, emoji], label) {
  const box = el('figure', 'stop');
  box.append(asset('city', file, emoji, label, 'stop-img'), el('figcaption', '', label));
  return box;
}

export default {
  id: 'transport',
  type: 'screen',
  mount(root, { leg = 'plant', count, recovered, onDone }) {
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
    if (recovered?.length) card.append(el('p', '', text.recovered), recoveredList(recovered));
    root.append(card, stops, road, button(TEXTS.transport.skip, 'btn-primary btn-big transport-skip', finish));
    play('truck');
    if (!CONFIG.DEMO && !recovered) timer.later(CONFIG.TRANSPORT_SECONDS * 1000, finish);   // w demo czekamy na klik
  },
  unmount() { timer?.clear(); },
};

// Specjalny zakład recyklingu baterii: rozdział według rodzaju, potem linia dla każdego rodzaju
import { CONFIG } from '../data/config.js';
import { TEXTS } from '../data/texts.js';
import { getItem } from '../data/items.js';
import { CHEMISTRY_YIELD, chemistryOf } from '../data/processing.js';
import { scoreDecision, recordBattery, addMaterial, batteryPoints } from '../core/state.js';
import { el, itemImg } from '../core/assets.js';
import { play } from '../core/sfx.js';
import { matchPhase, stepPhase, say } from './phases.js';

const BETWEEN_MS = 700;
const chem = (instance) => instance.chem || chemistryOf(instance.id);

const label = (instance) => (instance.part ? `${TEXTS.process.batteryFrom} ${getItem(instance.id).name}` : getItem(instance.id).name);

function classify(ctx, onDone) {
  const t = TEXTS.process.chemistry;
  return matchPhase({
    chips: ctx.list.map((instance) => ({
      instance, to: chem(instance), label: label(instance),
      icon: () => (instance.part ? el('span', 'chip-icon', t[chem(instance)].icon) : itemImg(getItem(instance.id), 'chip-img')),
    })),
    targets: Object.entries(t).map(([id, c]) => ({ id, ...c })),
    onGood: ({ instance }) => {
      scoreDecision(true, batteryPoints(), 'battery');
      recordBattery(instance);
      ctx.onBattery();
      play('hazard');
    },
    onDone: () => ctx.timer.later(BETWEEN_MS, onDone),
  });
}

function line(ctx, id, onDone) {
  return stepPhase({
    steps: TEXTS.process.lines[id].steps,
    onDone: () => {
      ctx.list.filter((i) => chem(i) === id).forEach(() => CHEMISTRY_YIELD[id].forEach((m) => { addMaterial(m); ctx.gain(m); }));
      play('good');
      say(TEXTS.process.lines[id].done, 'happy');
      ctx.timer.later(BETWEEN_MS * 2, onDone);
    },
  });
}

// ctx: { list, timer, gain(materialId), onBattery(), onDone() }
export function batteryPanel(ctx) {
  const node = el('div', 'dismantle');
  const title = el('h3', '', TEXTS.process.classify);
  const body = el('div', '');
  const kinds = [...new Set(ctx.list.map(chem))];
  const next = () => {
    const id = kinds.shift();
    if (!id) { ctx.onDone(); return; }
    title.textContent = TEXTS.process.lines[id].title;
    body.replaceChildren(line(ctx, id, next));
  };
  body.append(classify(ctx, next));
  node.append(title, body, el('p', 'tray-hint', TEXTS.process.batteryInfo));
  return node;
}

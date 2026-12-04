// Demontaż w zakładzie: usuwanie elementów → rozdrabnianie → separacja (świetlówki mają własną linię)
import { CONFIG } from '../data/config.js';
import { TEXTS } from '../data/texts.js';
import { MATERIALS } from '../data/items.js';
import { DEVICES, PART_TARGET, PART_YIELD, FRACTION_TARGET, LAMP_IDS, LAMP_YIELD, chemistryOf } from '../data/processing.js';
import { scoreDecision, addMaterial, addBattery } from '../core/state.js';
import { el, button, materialImg } from '../core/assets.js';
import { play } from '../core/sfx.js';
import { matchPhase, stepPhase, say } from './phases.js';

const BETWEEN_MS = 500;
const SHRED_MS = 1500;

const targetList = (texts) => Object.entries(texts).map(([id, t]) => ({ id, ...t }));

// ctx: { def, timer, gain(materialId), onBattery(), onDone() }
function frame(ctx, names) {
  const node = el('div', 'dismantle');
  const bar = el('ol', 'phase-bar');
  bar.append(...names.map((n) => el('li', '', n)));
  const body = el('div', '');
  node.append(bar, body);
  const show = (index, content) => {
    [...bar.children].forEach((li, i) => { li.className = i === index ? 'now' : i < index ? 'done' : ''; });
    body.replaceChildren(content);
  };
  return { node, show };
}

function give(ctx, id) {
  addMaterial(id);
  ctx.gain(id);
}

function removePart(ctx, data, part) {
  if (part === 'battery') { addBattery(ctx.def.id, chemistryOf(ctx.def.id)); ctx.onBattery(); }
  (part === 'pcb' ? data.pcb : PART_YIELD[part]).forEach((id) => give(ctx, id));
  scoreDecision(true, CONFIG.POINTS.materialOk, 'part');
  play(part === 'battery' ? 'hazard' : 'clink');
}

function partsPhase(ctx, data, onDone) {
  const t = TEXTS.process;
  return matchPhase({
    chips: data.parts.map((part) => ({
      part, to: PART_TARGET[part], label: t.parts[part].label, icon: () => el('span', 'chip-icon', t.parts[part].icon),
    })),
    targets: targetList(t.targets),
    onGood: (chip) => removePart(ctx, data, chip.part),
    onDone: () => ctx.timer.later(BETWEEN_MS, onDone),
  });
}

function shredPhase(ctx, onDone) {
  const box = el('div', 'phase shred pop');
  const run = button(TEXTS.process.shred, 'btn-primary btn-big shred-button', () => {
    run.disabled = true;
    box.classList.add('running');
    play('machine');
    ctx.timer.later(SHRED_MS, onDone);
  });
  box.append(el('div', 'shred-teeth', '⚙️⚙️⚙️'), el('p', 'tray-hint', TEXTS.process.shredInfo), run);
  return box;
}

function separatePhase(ctx, data, onDone) {
  return matchPhase({
    chips: data.fractions.map((id) => ({
      id, to: FRACTION_TARGET[id], label: MATERIALS[id].name, icon: () => materialImg(id, MATERIALS[id], 'chip-img'),
    })),
    targets: targetList(TEXTS.process.separators),
    onGood: (chip) => { give(ctx, chip.id); scoreDecision(true, CONFIG.POINTS.materialOk, 'fraction'); play('clink'); },
    onDone: () => ctx.timer.later(BETWEEN_MS, onDone),
  });
}

function lampLine(ctx) {
  const t = TEXTS.process.lamp;
  const { node, show } = frame(ctx, [t.title]);
  show(0, stepPhase({
    steps: t.steps,
    onDone: () => {
      LAMP_YIELD.forEach((id) => give(ctx, id));
      say(t.done, 'happy');
      ctx.timer.later(BETWEEN_MS * 2, ctx.onDone);
    },
  }));
  node.append(el('p', 'tray-hint', t.info));
  return node;
}

export function dismantlePanel(ctx) {
  if (LAMP_IDS.includes(ctx.def.id)) return lampLine(ctx);
  const data = DEVICES[ctx.def.id];
  const { node, show } = frame(ctx, TEXTS.process.phases);
  const separate = () => show(2, separatePhase(ctx, data, ctx.onDone));
  const shred = () => (data.fractions.length ? show(1, shredPhase(ctx, separate)) : ctx.onDone());
  if (data.parts.length) show(0, partsPhase(ctx, data, shred));
  else shred();
  node.append(el('p', 'tray-hint', TEXTS.safety.noDiy));
  return node;
}

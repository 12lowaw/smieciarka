// Rozkładanie w zakładzie: wyjmujesz ważne części, a reszta idzie do rozdrabniarki
import { CONFIG } from '../data/config.js';
import { TEXTS } from '../data/texts.js';
import { DEVICES, PART_TARGET, PART_YIELD, LAMP_IDS, LAMP_YIELD, chemistryOf } from '../data/processing.js';
import { scoreDecision, addMaterial, addBattery } from '../core/state.js';
import { el, button } from '../core/assets.js';
import { play } from '../core/sfx.js';
import { matchPhase } from './phases.js';

const BETWEEN_MS = 500;
const MACHINE_MS = 1500;

function give(ctx, id) {
  addMaterial(id);
  ctx.gain(id);
}

// pasek etapów i miejsce na zadanie
function frame(names) {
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

// jeden duży przycisk uruchamiający maszynę; po chwili wypadają z niej surowce
function machine(ctx, { icon, info, label, yields }) {
  const box = el('div', 'phase shred pop');
  const run = button(label, 'btn-primary btn-big shred-button', () => {
    run.disabled = true;
    box.classList.add('running');
    play('machine');
    ctx.timer.later(MACHINE_MS, () => {
      yields.forEach((id) => give(ctx, id));
      play('clink');
      ctx.onDone();
    });
  });
  box.append(el('div', 'shred-teeth', icon), el('p', 'tray-hint', info), run);
  return box;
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
    targets: Object.entries(t.targets).map(([id, target]) => ({ id, ...target })),
    onGood: (chip) => removePart(ctx, data, chip.part),
    onDone: () => ctx.timer.later(BETWEEN_MS, onDone),
  });
}

export function dismantlePanel(ctx) {
  const t = TEXTS.process;
  if (LAMP_IDS.includes(ctx.def.id)) {
    const { node, show } = frame([t.lamp.title]);
    show(0, machine(ctx, { icon: '💡', info: t.lamp.info, label: t.lamp.button, yields: LAMP_YIELD }));
    return node;
  }
  const data = DEVICES[ctx.def.id];
  const { node, show } = frame(t.phases);
  const shred = () => (data.fractions.length
    ? show(1, machine(ctx, { icon: '⚙️⚙️⚙️', info: t.shredInfo, label: t.shred, yields: data.fractions }))
    : ctx.onDone());
  if (data.parts.length) show(0, partsPhase(ctx, data, shred));
  else shred();
  node.append(el('p', 'tray-hint', TEXTS.safety.noDiy));
  return node;
}

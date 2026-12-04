// Zakład przetwarzania (mode 'recycle') i specjalny zakład recyklingu baterii (mode 'battery')
import { CONFIG } from '../data/config.js';
import { TEXTS } from '../data/texts.js';
import { MATERIALS, getItem } from '../data/items.js';
import { recordReturned } from '../core/state.js';
import { closeOverlay } from '../core/scenes.js';
import { el, button, itemImg, materialImg, timers } from '../core/assets.js';
import { dismantlePanel } from '../sort/dismantle.js';
import { batteryPanel } from '../sort/batteryLine.js';
import { solveOne, say } from '../sort/phases.js';

const AUTO_MS = 150;
let view = null;

const texts = () => (view.mode === 'battery' ? TEXTS.batteryPlant : TEXTS.plant);

function tally() {
  const row = el('div', 'summary-chips');
  const entries = Object.entries(view.session.materials);
  if (!entries.length) return el('p', 'tray-hint', texts().empty);
  entries.forEach(([id, n]) => {
    const chip = el('span', `badge mat-${id}`);
    chip.append(materialImg(id, MATERIALS[id], 'badge-img'), el('span', '', `${MATERIALS[id].name} ×${n}`));
    row.append(chip);
  });
  return row;
}

function drawTally() { view.footer.replaceChildren(tally()); }

function gain(id) {
  view.session.materials[id] = (view.session.materials[id] || 0) + 1;
  drawTally();
}

function context(extra) {
  return { timer: view.timer, gain, onBattery: () => { view.session.batteries += 1; }, ...extra };
}

function autoButton() {
  const auto = button(TEXTS.plant.auto, 'btn-ghost btn-small auto-button', () => {
    auto.disabled = true;
    const tick = () => { if (!view) return; solveOne(view.stage); view.timer.later(AUTO_MS, tick); };
    tick();
  });
  return auto;
}

function summary() {
  const box = el('article', 'card summary pop');
  const { devices, batteries } = view.session;
  const lines = view.mode === 'battery'
    ? [`${TEXTS.batteryPlant.done}: ${batteries}`]
    : [`${TEXTS.plant.done}: ${devices}`, `${TEXTS.plant.removed}: ${batteries}`];
  box.append(el('h3', '', TEXTS.plant.ready), ...lines.map((t) => el('p', 'summary-line', t)),
    el('h4', '', TEXTS.plant.materials), tally(), button(texts().send, 'btn-primary', () => closeOverlay({ processed: devices + batteries })));
  view.belt.replaceChildren();
  view.footer.replaceChildren();
  view.stage.replaceChildren(box);
}

function showDevice() {
  const instance = view.queue[view.index];
  if (!instance) { summary(); return; }
  const def = getItem(instance.id);
  view.belt.replaceChildren(...view.queue.slice(view.index + 1, view.index + 7).map((i) => itemImg(getItem(i.id), 'belt-item')));
  view.progress.textContent = `${view.index + 1} / ${view.queue.length}`;
  const card = el('article', 'card item-card pop');
  const left = el('div', 'item-picture');
  left.append(itemImg(def, 'item-big'), el('h3', '', def.name), el('p', 'fact', `💡 ${def.fact}`));
  const right = el('div', 'item-info');
  right.append(dismantlePanel(context({
    def,
    onDone: () => {
      view.session.devices += 1;
      recordReturned(instance, 'dismantle', def.products);
      view.index += 1;
      showDevice();
    },
  })));
  if (CONFIG.DEMO) right.append(autoButton());
  card.append(left, right);
  view.stage.replaceChildren(card);
}

function showBatteries() {
  view.progress.textContent = `🔋 ${view.queue.length}`;
  const card = el('article', 'card item-card battery-card pop');
  const right = el('div', 'item-info');
  right.append(batteryPanel(context({ list: view.queue, onDone: summary })));
  if (CONFIG.DEMO) right.append(autoButton());
  card.append(right);
  view.stage.replaceChildren(card);
}

export default {
  id: 'sortownia',
  type: 'overlay',
  mount(root, { items, mode = 'recycle' }) {
    view = { queue: [...items], index: 0, mode, timer: timers(), session: { devices: 0, batteries: 0, materials: {} } };
    const box = el('section', `card sort-window mode-${mode} pop`);
    const head = el('header', 'window-head');
    view.progress = el('span', 'badge');
    head.append(el('h2', '', texts().title), view.progress);
    const belt = el('div', 'belt');
    view.belt = el('div', 'belt-items');
    belt.append(view.belt);
    view.stage = el('div', 'sort-stage');
    const body = el('div', 'sort-body');
    body.append(belt, view.stage);
    view.footer = el('footer', 'tally');
    box.append(head, body, view.footer);
    root.append(box);
    drawTally();
    say(texts().hint, 'neutral');
    if (mode === 'battery') showBatteries();
    else showDevice();
  },
  unmount() {
    view?.timer.clear();
    view = null;
  },
};

// Zakład przetwarzania (id sceny zostało „sortownia”)
import { TEXTS } from '../data/texts.js';
import { MATERIALS, getItem } from '../data/items.js';
import { recordReturned } from '../core/state.js';
import { closeOverlay } from '../core/scenes.js';
import { el, button, itemImg, materialImg, timers } from '../core/assets.js';
import { dismantlePanel } from '../sort/dismantle.js';
import { say } from '../sort/phases.js';

let view = null;

function tally() {
  const row = el('div', 'summary-chips');
  const entries = Object.entries(view.session.materials);
  if (!entries.length) return el('p', 'tray-hint', TEXTS.plant.empty);
  entries.forEach(([id, n]) => {
    const chip = el('span', `badge mat-${id}`);
    chip.append(materialImg(id, MATERIALS[id], 'badge-img'), el('span', '', `${MATERIALS[id].name} ×${n}`));
    row.append(chip);
  });
  return row;
}

function gain(id) {
  view.session.materials[id] = (view.session.materials[id] || 0) + 1;
  view.footer.replaceChildren(tally());
}

function summary() {
  const box = el('article', 'card summary pop');
  const { devices, batteries } = view.session;
  box.append(el('h3', '', TEXTS.plant.ready),
    el('p', 'summary-line', `${TEXTS.plant.done}: ${devices}`),
    el('p', 'summary-line', `${TEXTS.plant.removed}: ${batteries}`),
    el('h4', '', TEXTS.plant.materials), tally(),
    button(TEXTS.plant.send, 'btn-primary', () => closeOverlay({ processed: devices })));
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
  right.append(dismantlePanel({
    def, timer: view.timer, gain,
    onBattery: () => { view.session.batteries += 1; },
    onDone: () => {
      view.session.devices += 1;
      recordReturned(instance, 'dismantle', def.products);
      view.index += 1;
      showDevice();
    },
  }));
  card.append(left, right);
  view.stage.replaceChildren(card);
}

export default {
  id: 'sortownia',
  type: 'overlay',
  mount(root, { items }) {
    view = { queue: [...items], index: 0, timer: timers(), session: { devices: 0, batteries: 0, materials: {} } };
    const box = el('section', 'card sort-window pop');
    const head = el('header', 'window-head');
    view.progress = el('span', 'badge');
    head.append(el('h2', '', TEXTS.plant.title), view.progress);
    const belt = el('div', 'belt');
    view.belt = el('div', 'belt-items');
    belt.append(view.belt);
    view.stage = el('div', 'sort-stage');
    const body = el('div', 'sort-body');
    body.append(belt, view.stage);
    view.footer = el('footer', 'tally');
    view.footer.append(tally());
    box.append(head, body, view.footer);
    root.append(box);
    say(TEXTS.plant.hint, 'neutral');
    showDevice();
  },
  unmount() {
    view?.timer.clear();
    view = null;
  },
};

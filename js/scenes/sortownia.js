// Sortownia (mode 'sort') i zakład recyklingu (mode 'recycle')
import { CONFIG } from '../data/config.js';
import { TEXTS } from '../data/texts.js';
import { MATERIALS, getItem } from '../data/items.js';
import { state, scoreDecision, recordReturned, addHazardous, hazardPoints } from '../core/state.js';
import { emit } from '../core/events.js';
import { closeOverlay } from '../core/scenes.js';
import { el, button, itemImg, materialImg, pick, rand, timers } from '../core/assets.js';
import { play } from '../core/sfx.js';
import { dataWipePanel } from '../sort/dataWipe.js';
import { dismantlePanel } from '../sort/dismantle.js';

const NEXT_MS = 900;
const CONFETTI = 28;
let view = null;

const say = (text, mood) => emit('say', { text, mood });

function shake(node) {
  node.classList.remove('shake');
  void node.offsetWidth;
  node.classList.add('shake');
}

function bump(node) {
  node.textContent = Number(node.textContent) + 1;
  node.classList.remove('pop');
  void node.offsetWidth;
  node.classList.add('pop');
}

function makeContainers() {
  const row = el('div', 'containers-row');
  const make = (id, label, icon, className) => {
    const node = el('button', `container ${className}`);
    node.type = 'button';
    node.dataset.target = id;
    const count = el('strong', 'container-count', '0');
    node.append(icon, el('span', '', label), count);
    node.addEventListener('click', () => useTarget(id));
    node.addEventListener('dragover', (e) => e.preventDefault());
    node.addEventListener('drop', (e) => { e.preventDefault(); useTarget(id); });
    view.targets[id] = node;
    view.counts[id] = count;
    return node;
  };
  Object.entries(MATERIALS).forEach(([id, m]) => row.append(make(id, m.name, materialImg(id, m, 'container-img'), `mat-${id}`)));
  const hazard = make('hazard', 'Strefa niebezpieczna', el('span', 'hazard-icon', '⚠️'), 'stripes-hazard container-hazard');
  row.append(hazard);
  return row;
}

function useTarget(id) {
  if (view.job?.active) view.job.drop(id);
}

function renderQueue() {
  view.belt.replaceChildren(...view.queue.slice(view.index + 1, view.index + 7)
    .map((inst) => itemImg(getItem(inst.id), 'belt-item')));
  view.progress.textContent = `${Math.min(view.index + 1, view.queue.length)} / ${view.queue.length}`;
}

function showItem() {
  view.job = null;
  view.busy = false;
  renderQueue();
  const instance = view.queue[view.index];
  if (!instance) { summary(); return; }
  const def = getItem(instance.id);
  const card = el('article', 'card item-card pop');
  const left = el('div', 'item-picture');
  const bar = el('span', 'bar');
  const fill = el('span', 'bar-fill');
  fill.style.width = `${instance.condition}%`;
  fill.style.background = `hsl(${Math.round(instance.condition * 1.2)} 70% 45%)`;
  bar.append(fill);
  left.append(itemImg(def, 'item-big'), el('span', 'condition-label', `Stan: ${Math.round(instance.condition)}%`), bar);
  const right = el('div', 'item-info');
  if (view.mode === 'recycle') {
    card.append(left, right);
    view.stage.replaceChildren(card);
    view.card = card;
    recycle(instance, def, right);
    return;
  }
  const actions = el('div', 'actions');
  actions.append(
    button('🔧 Napraw', 'btn-primary', () => repair(instance, def, card, right)),
    button(TEXTS.sorting.toRecycle, 'btn-ghost', () => sendToPlant(instance, def, card)),
    button('⚠️ Strefa niebezpieczna', 'btn-hazard', () => toHazard(instance, def, card)),
  );
  right.append(el('h3', '', def.name), el('p', '', def.desc), el('p', 'fact', `💡 Ciekawostka: ${def.fact}`), actions);
  card.append(left, right);
  view.stage.replaceChildren(card);
  view.card = card;
}

function advance(delay = NEXT_MS) {
  view.busy = true;
  view.job = null;
  view.timer.later(delay, () => { view.index += 1; showItem(); });
}

function banner(text, className) {
  view.stage.append(el('div', `banner ${className} pop`, text));
}

function toHazard(instance, def, card) {
  if (view.busy) return;
  if (!def.hazardous) {
    scoreDecision(false, CONFIG.POINTS.hazardWrong, 'hazardWrong');
    shake(card);
    play('bad');
    say(pick(TEXTS.reactions.hazardWrong), 'worried');
    return;
  }
  view.busy = true;
  scoreDecision(true, hazardPoints(), 'hazardOk');
  addHazardous();
  recordReturned(instance, 'hazard', []);
  view.session.hazard += 1;
  bump(view.counts.hazard);
  card.classList.add('to-hazard');
  play('good');
  say(pick(TEXTS.reactions.hazardOk), 'happy');
  advance();
}

function refuseHazardous(def, card) {
  if (!def.hazardous) return false;
  scoreDecision(false, CONFIG.POINTS.hazardWrong, 'hazardWrong');
  shake(card);
  play('bad');
  say('Baterii i świetlówek nie naprawiamy ani nie rozkładamy.', 'worried');
  return true;
}

function repair(instance, def, card, panel) {
  if (view.busy || refuseHazardous(def, card)) return;
  if (!def.repairable || instance.condition < CONFIG.REPAIR_MIN_CONDITION) {
    say(pick(TEXTS.reactions.tooDamaged), 'neutral');
    sendToPlant(instance, def, card);
    return;
  }
  if (!def.hasData) { repaired(instance); return; }
  view.busy = true;
  panel.replaceChildren(el('h3', '', def.name), dataWipePanel({ def, timer: view.timer, onRelease: () => repaired(instance) }));
}

function confetti() {
  const colors = ['#c8743a', '#f2c230', '#b9c3cc', '#2f5bd3', '#8fd8e8', '#1fb57a'];
  const layer = el('div', 'confetti');
  for (let i = 0; i < CONFETTI; i += 1) {
    const dot = el('i', '');
    dot.style.background = colors[i % colors.length];
    dot.style.setProperty('--x', `${rand(-260, 260)}px`);
    dot.style.setProperty('--y', `${rand(-200, 160)}px`);
    layer.append(dot);
  }
  view.stage.append(layer);
}

function repaired(instance) {
  view.busy = true;
  scoreDecision(true, CONFIG.POINTS.repair, 'repair');
  recordReturned(instance, 'repair', ['reuse']);
  view.session.repaired += 1;
  play('good');
  say(pick(TEXTS.reactions.repairOk), 'happy');
  banner('♻️ Wraca do użytku!', 'banner-ok');
  confetti();
  advance(1400);
}

// sortownia tylko decyduje – rozbiórka dzieje się w zakładzie recyklingu
function sendToPlant(instance, def, card) {
  if (view.busy || refuseHazardous(def, card)) return;
  view.busy = true;
  state.toRecycle.push(instance);
  view.session.dismantled += 1;
  scoreDecision(true, CONFIG.POINTS.toRecycle, 'toRecycle');
  play('pick');
  banner(TEXTS.sorting.sent, 'banner-ok');
  advance();
}

function recycle(instance, def, panel) {
  view.job = dismantlePanel({
    def,
    targets: view.targets,
    timer: view.timer,
    onMaterial: (id) => { view.session.materials[id] = (view.session.materials[id] || 0) + 1; bump(view.counts[id]); },
    onBattery: () => { view.session.hazard += 1; bump(view.counts.hazard); },
    onDone: () => {
      recordReturned(instance, 'dismantle', def.products);
      view.session.dismantled += 1;
      advance(0);
    },
  });
  panel.replaceChildren(el('h3', '', `Rozbiórka: ${def.name}`), view.job.node);
  if (CONFIG.DEMO) panel.append(button('⚡ Rozłóż automatycznie', 'btn-ghost btn-small', autoRecycle));
}

function autoRecycle() {
  const job = view.job;
  [...job.node.querySelectorAll('.chip')].forEach((chip) => {
    chip.click();
    job.drop(chip.dataset.material === 'battery' ? 'hazard' : chip.dataset.material);
  });
}

function materialChips() {
  const entries = Object.entries(view.session.materials).filter(([, n]) => n > 0);
  if (!entries.length) return el('p', '', 'Nic nie rozłożono – surowce odzyskasz, rozkładając zepsuty sprzęt.');
  const row = el('div', 'summary-chips');
  entries.forEach(([id, n]) => {
    const chip = el('span', `badge mat-${id}`);
    chip.append(materialImg(id, MATERIALS[id], 'badge-img'), el('span', '', `${MATERIALS[id].name} ×${n}`));
    row.append(chip);
  });
  return row;
}

function summary() {
  const { repaired: fixed, dismantled, hazard } = view.session;
  const box = el('article', 'card summary pop');
  const recycling = view.mode === 'recycle';
  const lines = recycling
    ? [`🪛 Rozłożone i zrecyklingowane: ${dismantled}`, `⚠️ Baterie do niebezpiecznych: ${hazard}`]
    : [`🔧 Naprawione: ${fixed}`, `📦 Do zakładu recyklingu: ${dismantled}`, `⚠️ Do odpadów niebezpiecznych: ${hazard}`];
  box.append(el('h3', '', 'Gotowe!'), ...lines.map((t) => el('p', 'summary-line', t)));
  if (recycling) box.append(el('h4', '', 'Odzyskane surowce'), materialChips());
  const label = recycling ? TEXTS.plant.send : TEXTS.sorting.next;
  box.append(button(label, 'btn-primary', () => closeOverlay({ processed: view.queue.length, repaired: fixed, dismantled })));
  view.stage.replaceChildren(box);
}

function firstVisitHints() {
  if (state.seen.sort) return;
  state.seen.sort = true;
  [TEXTS.hints.sortRepair, TEXTS.hints.hazard].forEach((t) => say(t, 'neutral'));
}

export default {
  id: 'sortownia',
  type: 'overlay',
  mount(root, { items, mode = 'sort' }) {
    view = {
      queue: [...items], index: 0, mode, timer: timers(), targets: {}, counts: {}, busy: false, job: null,
      session: { repaired: 0, dismantled: 0, hazard: 0, materials: {} },
    };
    const box = el('section', `card sort-window mode-${mode} pop`);
    const head = el('header', 'window-head');
    view.progress = el('span', 'badge');
    head.append(el('h2', '', mode === 'recycle' ? TEXTS.plant.title : TEXTS.sorting.title));
    head.append(view.progress);
    const belt = el('div', 'belt');
    view.belt = el('div', 'belt-items');
    belt.append(view.belt);
    view.stage = el('div', 'sort-stage');
    const body = el('div', 'sort-body');
    body.append(belt, view.stage);
    box.append(head, body, makeContainers());
    root.append(box);
    if (mode === 'sort') firstVisitHints();
    else say(TEXTS.hints.sortDismantle, 'neutral');
    showItem();
  },
  unmount() {
    view?.timer.clear();
    view = null;
  },
};

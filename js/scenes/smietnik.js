// Okno elektrokosza / PSZOK-u: zbieranie na śmieciarkę na czas
import { CONFIG } from '../data/config.js';
import { TEXTS } from '../data/texts.js';
import { getItem } from '../data/items.js';
import { state, addCargo, scoreDecision, cargoCapacity } from '../core/state.js';
import { emit } from '../core/events.js';
import { closeOverlay } from '../core/scenes.js';
import { el, button, fold, asset, itemImg, pick, rand, shuffle, timers } from '../core/assets.js';
import { play } from '../core/sfx.js';

const COLUMNS = 5;
const PRAISE_EVERY = 3;
const HOLD_MS = 400;

let view = null;

const say = (text, mood) => emit('say', { text, mood });
const signAlways = () => true;            // w elektropunktach wszystko ma znak

function sticker(instance, slot, rows) {
  const def = getItem(instance.id);
  const node = el('button', 'sticker');
  node.type = 'button';
  node.dataset.id = def.id;
  node.setAttribute('aria-label', def.name);
  node.style.left = `${((slot % COLUMNS) + 0.5) * (100 / COLUMNS) + rand(-3, 3)}%`;
  node.style.top = `${(Math.floor(slot / COLUMNS) + 0.5) * (100 / rows) + rand(-5, 5)}%`;
  node.style.setProperty('--turn', `${rand(-25, 25)}deg`);
  node.append(itemImg(def, 'sticker-img'));
  if (def.ewaste) {
    const sign = el('img', `weee ${signAlways() ? 'weee-on' : ''}`);
    sign.src = 'assets/img/ui/przekreslony-kosz.svg';
    sign.alt = 'Znak przekreślonego kosza';
    const bar = el('span', 'bar condition');
    const fill = el('span', 'bar-fill');
    fill.style.width = `${instance.condition}%`;
    fill.style.background = `hsl(${Math.round(instance.condition * 1.2)} 70% 45%)`;
    bar.append(fill);
    node.append(sign, bar);
  }
  node.append(el('span', 'sticker-name', def.name));
  holdToPeek(node);
  node.addEventListener('click', () => choose(instance, def, node));
  return node;
}

// na dotyku: przytrzymanie pokazuje tabliczkę, bez zabierania przedmiotu
function holdToPeek(node) {
  let hold = null;
  node.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse') return;
    node.dataset.peeked = '';
    hold = view.timer.later(HOLD_MS, () => { node.classList.add('peek'); node.dataset.peeked = '1'; });
  });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach((n) => node.addEventListener(n, () => clearTimeout(hold)));
}

function wobble(node) {
  node.classList.remove('shake');
  void node.offsetWidth;
  node.classList.add('shake');
}

function fly(node) {
  const from = node.getBoundingClientRect();
  const to = view.busIcon.getBoundingClientRect();
  const scale = from.width / node.offsetWidth || 1;
  node.disabled = true;
  node.style.setProperty('--dx', `${(to.x + to.width / 2 - from.x - from.width / 2) / scale}px`);
  node.style.setProperty('--dy', `${(to.y + to.height / 2 - from.y - from.height / 2) / scale}px`);
  node.classList.add('fly');
  view.timer.later(500, () => node.remove());
}

function choose(instance, def, node) {
  if (node.dataset.peeked === '1') { node.dataset.peeked = ''; return; }
  if (!view.left.includes(instance)) return;
  if (!def.ewaste) {
    scoreDecision(false, CONFIG.POINTS.pickTrash, 'pickTrash');
    wobble(node);
    play('bad');
    say(def.desc || pick(TEXTS.reactions.wrongPick), 'worried');
    return;
  }
  if (!addCargo(instance)) { wobble(node); say(pick(TEXTS.reactions.cargoFull), 'worried'); return; }
  view.left.splice(view.left.indexOf(instance), 1);
  scoreDecision(true, CONFIG.POINTS.pickEwaste, 'pick');
  play('pick');
  fly(node);
  updateLoad();
  view.picked += 1;
  if (view.picked % PRAISE_EVERY === 1) say(pick(TEXTS.reactions.goodPick), 'happy');
}

function updateLoad() {
  view.load.textContent = `Ładunek ${state.cargo.length}/${cargoCapacity()}`;
}

function leave() {
  closeOverlay({ binId: view.binId, left: view.left });
}

function countdown(fill, label) {
  let remaining = CONFIG.BIN_PICK_SECONDS;
  view.interval = setInterval(() => {
    remaining -= 0.1;
    fill.style.width = `${Math.max(0, (remaining / CONFIG.BIN_PICK_SECONDS) * 100)}%`;
    label.textContent = `${Math.max(0, Math.ceil(remaining))} s`;
    if (remaining <= 0) leave();
  }, 100);
}

export default {
  id: 'smietnik',
  type: 'overlay',
  mount(root, { binId, type = 'ebin', items }) {
    view = { binId, left: [...items], picked: 0, timer: timers() };
    const box = el('section', 'card bin-window pop');
    const head = el('header', 'window-head');
    const bar = el('span', 'bar time-bar');
    const fill = el('span', 'bar-fill');
    const label = el('strong', 'time-label', `${CONFIG.BIN_PICK_SECONDS} s`);
    bar.append(fill);
    view.load = el('span', 'badge');
    view.busIcon = asset('city', 'ewaste_truck', '🚚', 'Elektrośmieciarka', 'bus-target');
    head.append(el('h2', '', TEXTS.spots[type]), bar, label, view.load, view.busIcon);

    const inside = el('div', 'bin-inside');
    const rows = Math.max(2, Math.ceil(items.length / COLUMNS));
    const slots = shuffle(Array.from({ length: rows * COLUMNS }, (_, i) => i));
    inside.append(...items.map((instance, i) => sticker(instance, slots[i], rows)));

    const foot = el('footer', 'window-foot');
    const law = fold(TEXTS.law.title, el('p', '', TEXTS.law.rule));
    law.classList.add('law-note');
    foot.append(law);
    if (CONFIG.DEMO) foot.append(button('⚡ Zbierz wszystko', 'btn-ghost', () => [...inside.querySelectorAll('.sticker')].forEach((n) => n.click())));
    foot.append(button('Odjeżdżam ➜', 'btn-primary', leave));
    box.append(head, inside, foot);
    root.append(box);

    updateLoad();
    countdown(fill, label);
    if (!state.seen.bin) { state.seen.bin = true; say(TEXTS.hints.bin, 'neutral'); }
  },
  unmount() {
    if (!view) return;
    clearInterval(view.interval);
    view.timer.clear();
    view = null;
  },
};

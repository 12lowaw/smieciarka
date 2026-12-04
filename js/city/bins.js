// Śmietniki: zawartość, niszczenie sprzętu, dymki
import { CONFIG } from '../data/config.js';
import { ITEMS } from '../data/items.js';
import { state, newInstance } from '../core/state.js';
import { el, asset, rand, randInt, pickWeighted } from '../core/assets.js';
import { findAll } from './grid.js';
import { TILE } from './mapView.js';

const EWASTE = ITEMS.filter((i) => i.ewaste);
const TRASH = ITEMS.filter((i) => !i.ewaste);
const weight = (def) => CONFIG.RARITY_WEIGHT[def.rarity] ?? CONFIG.RARITY_WEIGHT.common;
const isEwaste = new Set(EWASTE.map((i) => i.id));

export const ewasteIn = (bin) => bin.items.filter((i) => isEwaste.has(i.id));

const instances = (pool, n, condition) =>
  Array.from({ length: n }, () => newInstance(pickWeighted(pool, weight).id, condition()));

export function ewastePerBin() {
  const reduce = Object.entries(CONFIG.NETWORK)
    .reduce((sum, [id, p]) => sum + (state.network[id] ? p.binReduce : 0), 0);
  return Math.max(0, CONFIG.BIN_EWASTE_BASE + CONFIG.BIN_EWASTE_PER_DAY * (state.day - 1) - reduce);
}

export function fillBin(bin, now, ewasteCount = ewastePerBin()) {
  bin.items = [
    ...instances(TRASH, CONFIG.BIN_TRASH, () => 100),
    ...instances(EWASTE, ewasteCount, () => randInt(...CONFIG.BIN_START_CONDITION)),
  ];
  bin.filledAt = now;
  bin.refillAt = null;
}

export function emptyBin(bin, now) {
  bin.items = [];
  bin.star = false;
  bin.refillAt = now + rand(...CONFIG.BIN_REFILL_SECONDS);
}

function binView(bin) {
  const node = el('div', 'bin');
  node.style.transform = `translate(${bin.x * TILE}px, ${bin.y * TILE}px)`;
  const bubble = el('div', 'bin-bubble');
  const eta = el('span', 'bin-eta');
  const count = el('span', 'bin-count');
  const bar = el('span', 'bar bin-bar');
  const fill = el('span', 'bar-fill');
  bar.append(fill);
  bubble.append(eta, count, bar);
  node.append(asset('city', 'bin', '🗑️', 'Śmietnik', 'bin-img'), el('span', 'bin-star', '⭐'), bubble);
  return { node, eta, count, fill };
}

export function createBins() {
  return findAll('B').map((p, i) => {
    const bin = { id: i + 1, x: p.x, y: p.y, items: [], filledAt: 0, refillAt: null, star: false };
    bin.view = binView(bin);
    return bin;
  });
}

export function tickBins(bins, dt, now) {
  const factor = state.event === 'deszcz' ? CONFIG.RAIN_DECAY_FACTOR : 1;
  for (const bin of bins) {
    for (const item of ewasteIn(bin)) item.condition = Math.max(0, item.condition - CONFIG.DECAY_PER_SEC * factor * dt);
    if (bin.refillAt !== null && now >= bin.refillAt) fillBin(bin, now);
  }
}

export function drawBins(bins, targetId, eta) {
  for (const bin of bins) {
    const { view } = bin;
    const { node } = view;
    const list = ewasteIn(bin);
    const target = bin.id === targetId;
    node.classList.toggle('empty', bin.items.length === 0);
    node.classList.toggle('target', target);
    node.classList.toggle('urgent', target && eta < 6);
    node.classList.toggle('star', bin.star);
    view.eta.textContent = target ? `🚛 ${Math.ceil(eta)} s` : '';
    view.count.textContent = list.length;
    const average = list.reduce((s, i) => s + i.condition, 0) / Math.max(1, list.length);
    view.fill.style.width = list.length ? `${average}%` : '0%';
    view.fill.style.background = `hsl(${Math.round(average * 1.2)} 70% 45%)`;
  }
}

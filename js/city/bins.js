// Punkty zbiórki: elektrokosze, pojemniki na baterie, PSZOK-i, szkoła i sklep
import { CONFIG } from '../data/config.js';
import { ITEMS } from '../data/items.js';
import { state, hasBuilt, newInstance } from '../core/state.js';
import { el, asset, rand, randInt, pickWeighted } from '../core/assets.js';
import { findAll } from './grid.js';
import { TILE } from './mapView.js';

const TYPES = { B: 'ebin', A: 'battery', P: 'pszok', S: 'school', K: 'shop' };
const PICTURES = { ebin: ['ewaste_bin', '♻️', 'Kosz na elektroodpady'], battery: ['battery_bin', '🔋', 'Pojemnik na baterie'] };
const EWASTE = ITEMS.filter((i) => i.ewaste);
const isBatteryId = (id) => CONFIG.BATTERY_IDS.includes(id);
const POOLS = { ebin: EWASTE.filter((i) => !isBatteryId(i.id)), battery: EWASTE.filter((i) => isBatteryId(i.id)) };
const weight = (def) => CONFIG.RARITY_WEIGHT[def.rarity] ?? CONFIG.RARITY_WEIGHT.common;

// szkoła i sklep zbierają dopiero po zbudowaniu punktu
export const isOpen = (bin) => !['school', 'shop'].includes(bin.type) || state.network[bin.type];

const item = (type) => newInstance(pickWeighted(POOLS[type] || EWASTE, weight).id, randInt(...CONFIG.BIN_START_CONDITION));

function startCount(type) {
  const base = CONFIG.SPOTS[type].start;
  if (type === 'pszok' && hasBuilt('bench')) return base + CONFIG.BENCH_EXTRA_ITEMS;
  if (type === 'school' && state.event === 'zbiorka') return base * CONFIG.ZBIORKA_FACTOR;
  return base;
}

const spotMax = (type) => CONFIG.SPOTS[type].max + (hasBuilt('bigBin') ? CONFIG.BIG_BIN_EXTRA : 0);

const nextAdd = (now, slow) => now + rand(...CONFIG.SPOT_ADD_SECONDS) * (slow ? CONFIG.SENSOR_SLOW_FACTOR : 1);

export function fillBin(bin, now, count = startCount(bin.type)) {
  bin.items = isOpen(bin) ? Array.from({ length: count }, () => item(bin.type)) : [];
  bin.nextAt = nextAdd(now, hasBuilt('sensor'));
}

function binView(bin) {
  const picture = PICTURES[bin.type];
  const node = el('div', `bin ${picture ? '' : 'bin-place'}`);
  node.style.transform = `translate(${bin.x * TILE}px, ${bin.y * TILE}px)`;
  const bubble = el('div', 'bin-bubble');
  const count = el('span', 'bin-count');
  const bar = el('span', 'bar bin-bar');
  const fill = el('span', 'bar-fill');
  bar.append(fill);
  bubble.append(count, bar);
  if (picture) node.append(asset('city', ...picture, 'bin-img'));
  node.append(el('span', 'bin-star', '⭐'), bubble);
  return { node, count, fill };
}

export function createBins() {
  return findAll('BAPSK').map((p, i) => {
    const bin = { id: i + 1, type: TYPES[p.c], x: p.x, y: p.y, items: [], nextAt: 0, star: false };
    bin.view = binView(bin);
    return bin;
  });
}

// Zwraca liczbę sztuk straconych przez przepełnienie
export function tickBins(bins, dt, now, slow) {
  const factor = state.event === 'deszcz' ? CONFIG.RAIN_DECAY_FACTOR : 1;
  let lost = 0;
  for (const bin of bins.filter(isOpen)) {
    for (const it of bin.items) it.condition = Math.max(0, it.condition - CONFIG.DECAY_PER_SEC * factor * dt);
    if (now < bin.nextAt) continue;
    bin.nextAt = nextAdd(now, slow);
    const max = Math.max(spotMax(bin.type), startCount(bin.type));
    if (bin.items.length < max) bin.items.push(item(bin.type)); else lost += 1;
  }
  return lost;
}

export function drawBins(bins) {
  for (const bin of bins) {
    const { node, count, fill } = bin.view;
    const full = bin.items.length >= spotMax(bin.type);
    node.classList.toggle('closed', !isOpen(bin));
    node.classList.toggle('empty', bin.items.length === 0);
    node.classList.toggle('target', full);
    node.classList.toggle('urgent', full);
    node.classList.toggle('star', bin.star);
    count.textContent = bin.items.length;
    const average = bin.items.reduce((s, i) => s + i.condition, 0) / Math.max(1, bin.items.length);
    fill.style.width = bin.items.length ? `${average}%` : '0%';
    fill.style.background = `hsl(${Math.round(average * 1.2)} 70% 45%)`;
  }
}

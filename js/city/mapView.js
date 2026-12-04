// Rysowanie mapy: drogi, zieleń, budynki, punkty
import { MAP, LEGEND, PASSABLE } from '../data/map.js';
import { el, asset } from '../core/assets.js';
import { charAt, COLS, ROWS, find } from './grid.js';

export const TILE = 64;
const ROOFS = ['roof-red', 'roof-blue', 'roof-sand', 'roof-slate'];
const DETAILS = ['chimney', 'aircon', 'solar', 'ridge'];
const PLACES = {
  P: { id: 'pszok', emoji: '♻️', label: 'PSZOK' },
  S: { id: 'school', emoji: '🏫', label: 'Szkoła' },
  K: { id: 'shop', emoji: '🏪', label: 'Sklep RTV' },
  G: { id: 'garage', emoji: '🅿️', label: 'Rozładunek' },
};

const road = (x, y) => { const c = charAt(x, y); return c !== undefined && PASSABLE.includes(c); };
const seed = (x, y) => (x * 7 + y * 13 + x * y) % 97;

function roadTile(tile, x, y) {
  const open = { n: road(x, y - 1), s: road(x, y + 1), w: road(x - 1, y), e: road(x + 1, y) };
  for (const [side, isOpen] of Object.entries(open)) if (!isOpen) tile.append(el('i', `walk walk-${side}`));
  const count = Object.values(open).filter(Boolean).length;
  if (count === 2 && open.w && open.e) tile.classList.add('line-h');
  if (count === 2 && open.n && open.s) tile.classList.add('line-v');
  const nearPlace = ['S', 'K'].some((c) => c === charAt(x - 1, y) || c === charAt(x + 1, y));
  if (nearPlace && open.w && open.e) tile.classList.add('zebra');
  if (seed(x, y) % 6 === 0 && count === 2) tile.append(el('i', 'lamp'));
  if (seed(x, y) % 8 === 3 && count === 2 && charAt(x, y) === '.') tile.append(el('i', `parked ${open.w ? 'parked-h' : 'parked-v'} car-${seed(x, y) % 3}`));
}

function buildingTile(tile, x, y) {
  const roof = el('i', `roof ${ROOFS[seed(x, y) % ROOFS.length]}`);
  roof.append(el('i', DETAILS[seed(y, x) % DETAILS.length]));
  tile.append(roof);
}

function grassTile(tile, x, y) {
  if (seed(x, y) % 3 === 0) tile.append(el('i', 'bench'));
  tile.append(el('i', 'tree tree-a'));
  if (seed(x, y) % 2) tile.append(el('i', 'tree tree-b'));
}

function placeTile(tile, c) {
  const place = PLACES[c];
  tile.classList.add('place', `place-${place.id}`);
  const box = el('div', 'place-box');
  box.append(asset('city', place.id, place.emoji, place.label, 'place-img'));
  if (place.id === 'pszok') {
    const containers = el('div', 'containers');
    ['yellow', 'blue', 'green', 'grey'].forEach((n) => containers.append(el('i', `c-${n}`)));
    box.append(containers);
  }
  if (place.id === 'shop') box.append(el('i', 'awning'));
  if (place.id === 'school') box.append(el('i', 'pitch'));
  box.append(el('span', 'place-label', place.label), el('span', 'lock', '🔒'), el('span', 'collect-box'));
  tile.append(box);
}

export function renderMap() {
  const map = el('div', 'map');
  map.style.setProperty('--tile', `${TILE}px`);
  map.style.width = `${COLS * TILE}px`;
  map.style.height = `${ROWS * TILE}px`;
  MAP.forEach((row, y) => [...row].forEach((c, x) => {
    const kind = LEGEND[c];
    const tile = el('div', `tile tile-${PASSABLE.includes(c) ? 'road' : kind}`);
    if (PASSABLE.includes(c)) roadTile(tile, x, y);
    if (kind === 'building') buildingTile(tile, x, y);
    if (kind === 'grass') grassTile(tile, x, y);
    if (PLACES[c]) placeTile(tile, c);
    tile.style.gridColumn = x + 1;
    tile.style.gridRow = y + 1;
    map.append(tile);
  }));
  const base = find('G');
  map.dataset.base = `${base.x},${base.y}`;
  return map;
}

export function setPointBuilt(map, id, built) {
  map.querySelector(`.place-${id}`)?.classList.toggle('built', built);
  map.querySelector(`.place-${id}`)?.classList.toggle('locked', !built);
}

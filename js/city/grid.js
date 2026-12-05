// Siatka mapy: przejezdność, sąsiedzi i BFS
import { MAP, PASSABLE } from '../data/map.js';

export const COLS = MAP[0].length;
export const ROWS = MAP.length;
export const DIRS = { right: [1, 0], down: [0, 1], left: [-1, 0], up: [0, -1] };

export const charAt = (x, y) => MAP[y]?.[x];
export const key = (p) => `${p.x},${p.y}`;
export const same = (a, b) => a.x === b.x && a.y === b.y;

export const passable = (x, y, blocked) => {
  const c = charAt(x, y);
  return c !== undefined && PASSABLE.includes(c) && !blocked?.has(`${x},${y}`);
};

export const neighbors = (p, blocked) =>
  Object.values(DIRS).map(([dx, dy]) => ({ x: p.x + dx, y: p.y + dy })).filter((n) => passable(n.x, n.y, blocked));

export function findAll(chars) {
  const out = [];
  MAP.forEach((row, y) => [...row].forEach((c, x) => { if (chars.includes(c)) out.push({ x, y, c }); }));
  return out;
}

export const find = (c) => findAll(c)[0];

// Najkrótsza trasa (bez pola startowego); null, gdy brak drogi
export function bfs(from, to, blocked) {
  const prev = new Map([[key(from), null]]);
  const queue = [from];
  for (let i = 0; i < queue.length; i += 1) {
    const p = queue[i];
    if (same(p, to)) {
      const path = [];
      for (let n = p; prev.get(key(n)); n = prev.get(key(n))) path.unshift({ x: n.x, y: n.y });
      return path;
    }
    for (const n of neighbors(p, blocked)) {
      if (!prev.has(key(n))) { prev.set(key(n), p); queue.push(n); }
    }
  }
  return null;
}

export const isIntersection = (p, blocked) => neighbors(p, blocked).length >= 3;
export const intersections = (blocked) => findAll(PASSABLE).filter((p) => passable(p.x, p.y, blocked) && isIntersection(p, blocked));
export const roadTiles = (blocked) => findAll('.').filter((p) => passable(p.x, p.y, blocked));

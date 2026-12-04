// Efekty wizualne: ślady, "+1", mieszkańcy, pora dnia
import { CONFIG } from '../data/config.js';
import { ITEMS } from '../data/items.js';
import { state, hasBuilt } from '../core/state.js';
import { el, rand, pick } from '../core/assets.js';
import { bfs, find, findAll, neighbors } from './grid.js';
import { TILE } from './mapView.js';

const place = (node, x, y) => { node.style.transform = `translate(${x * TILE}px, ${y * TILE}px)`; };

export function trail(map, pos, kind, timer) {
  const dot = el('div', `trail trail-${kind}`);
  place(dot, pos.x, pos.y);
  map.append(dot);
  timer.later(900, () => dot.remove());
}

export function floatText(map, pos, text, timer) {
  const wrap = el('div', 'float-wrap');
  wrap.append(el('span', 'float-text', text));
  place(wrap, pos.x, pos.y);
  map.append(wrap);
  timer.later(1100, () => wrap.remove());
}

export function routeDots(layer, path) {
  layer.replaceChildren(...path.map((p) => {
    const dot = el('div', 'route-dot');
    place(dot, p.x, p.y);
    return dot;
  }));
}

export function nightfall(shade, map) {
  const left = state.timeLeft / CONFIG.DAY_SECONDS;
  const dusk = Math.min(1, Math.max(0, (0.3 - left) / 0.3));
  shade.style.opacity = dusk * 0.75 * (hasBuilt('lamp') ? CONFIG.LAMP_NIGHT_FACTOR : 1);
  map.classList.toggle('evening', dusk > 0.15);
}

// Ludziki niosące sprzęt do zbudowanych punktów – czysto wizualne
export function createResidents(map, blocked, timer) {
  const people = new Set();
  let wait = rand(...CONFIG.RESIDENT_EVERY_SECONDS) / 2;
  const homes = findAll('#').filter((h) => neighbors(h, blocked).length);

  function spawn() {
    const points = [['school', 'S'], ['shop', 'K']].filter(([id]) => state.network[id]).map(([, c]) => find(c));
    if (!points.length || people.size >= CONFIG.RESIDENT_MAX) return;
    const start = pick(neighbors(pick(homes), blocked));
    const routes = points.map((p) => bfs(start, p, blocked)).filter(Boolean).sort((a, b) => a.length - b.length);
    if (!routes.length) return;
    const node = el('div', 'resident');
    node.append(el('span', 'resident-item', pick(ITEMS.filter((i) => i.ewaste)).emoji), el('span', 'resident-body'));
    place(node, start.x, start.y);
    map.append(node);
    people.add({ node, path: routes[0], pos: start, elapsed: 0 });
  }

  return (dt) => {
    wait -= dt;
    if (wait <= 0) { wait = rand(...CONFIG.RESIDENT_EVERY_SECONDS); spawn(); }
    for (const person of people) {
      person.elapsed += dt;
      if (person.elapsed < 0.5) continue;
      person.elapsed = 0;
      const next = person.path.shift();
      if (next) { person.pos = next; place(person.node, next.x, next.y); continue; }
      floatText(map, person.pos, '+1 ♻️', timer);
      person.node.remove();
      people.delete(person);
    }
  };
}

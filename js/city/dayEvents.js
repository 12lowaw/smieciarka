// Wydarzenie dnia: karta i skutki na mapie
import { CONFIG } from '../data/config.js';
import { state } from '../core/state.js';
import { el, button, pick, shuffle } from '../core/assets.js';
import { emit } from '../core/events.js';
import { bfs, find, findAll, key, roadTiles } from './grid.js';
import { TILE } from './mapView.js';
import { fillBin } from './bins.js';

// Zamyka kilka sąsiednich pól tak, żeby wszystkie cele dało się nadal objechać
export function pickRoadworks(count) {
  const start = find('E');
  const goals = findAll('BAPSKG');
  const ok = (set) => goals.every((g) => bfs(start, g, set) !== null);
  for (const first of shuffle(roadTiles())) {
    const chosen = [first];
    while (chosen.length < count) {
      const next = shuffle(roadTiles()).find((t) =>
        !chosen.some((c) => c.x === t.x && c.y === t.y) &&
        chosen.some((c) => Math.abs(c.x - t.x) + Math.abs(c.y - t.y) === 1));
      if (!next) break;
      chosen.push(next);
    }
    const set = new Set(chosen.map(key));
    if (chosen.length >= 2 && ok(set)) return chosen;
  }
  return [];
}

export function applyEvent({ map, bins, blocked, now }) {
  if (state.event === 'wystawka') {
    const bin = pick(bins.filter((b) => b.type === 'ebin'));
    fillBin(bin, now, CONFIG.WYSTAWKA_ITEMS);
    bin.star = true;
  }
  if (state.event === 'remont') {
    for (const tile of pickRoadworks(CONFIG.REMONT_TILES)) {
      blocked.add(key(tile));
      const cone = el('div', 'roadwork', '🚧');
      cone.style.transform = `translate(${tile.x * TILE}px, ${tile.y * TILE}px)`;
      map.append(cone);
    }
  }
  if (state.event === 'deszcz') map.append(el('div', 'rain'));
}

export const eventDef = () => CONFIG.EVENTS.find((e) => e.id === state.event);

export function showEventCard(host, timer, onDone) {
  const def = eventDef();
  const card = el('div', 'card event-card pop');
  const desc = state.event === 'zbiorka' && !state.network.school
    ? 'W szkole trwa zbiórka, ale brakuje punktu. Zbuduj go wieczorem!' : def.desc;
  let done = false;
  const close = () => { if (done) return; done = true; card.remove(); onDone(); };
  card.append(el('div', 'event-emoji', def.emoji), el('h2', '', def.title), el('p', '', desc), button('Jedziemy!', 'btn-primary', close));
  card.addEventListener('click', close);
  host.append(card);
  timer.later(CONFIG.EVENT_CARD_SECONDS * 1000, close);
  emit('say', { text: `${def.title}! ${desc}`, mood: state.event === 'zbiorka' ? 'happy' : 'neutral' });
}

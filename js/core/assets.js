// Obrazki z fallbackiem emoji + drobne helpery
import { CONFIG } from '../data/config.js';

const missing = new Set();   // ścieżki, których nie ma – nie pytamy drugi raz

export function el(tag, className = '', text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

export function button(label, className, onClick) {
  const b = el('button', `btn ${className}`, label);
  b.type = 'button';
  b.addEventListener('click', onClick);
  return b;
}

const otherExt = (path) => path.replace(/\.(svg|png)$/, (_, e) => (e === 'svg' ? '.png' : '.svg'));

// Rozwijana sekcja (instrukcje, przepisy)
export function fold(title, ...nodes) {
  const box = el('details', 'fold');
  box.append(el('summary', '', title), ...nodes);
  return box;
}

// Zwraca <span class="sprite"> z obrazkiem; próbuje kolejne ścieżki, na końcu pokazuje emoji
function sprite(paths, emoji, alt = '', className = '') {
  const box = el('span', `sprite ${className}`.trim());
  const queue = [...new Set(paths)].filter((p) => !missing.has(p));
  const fallback = () => {
    const span = el('span', 'emoji-fallback', emoji);
    span.setAttribute('role', 'img');
    span.setAttribute('aria-label', alt);
    box.replaceChildren(span);
    box.classList.add('is-emoji');
    box.dispatchEvent(new Event('sprite:fallback'));
  };
  if (!queue.length) { fallback(); return box; }
  const image = new Image();
  image.alt = alt;
  image.draggable = false;
  let current = 0;
  image.addEventListener('error', () => {
    missing.add(queue[current]);
    current += 1;
    if (current < queue.length) image.src = queue[current]; else fallback();
  });
  image.src = queue[0];
  box.append(image);
  return box;
}

export const img = (path, emoji, alt, className) => sprite([path, otherExt(path)], emoji, alt, className);

const base = (folder, name) => `assets/img/${folder}/${name}.${CONFIG.IMG_EXT}`;
export const asset = (folder, name, emoji, alt, className) => img(base(folder, name), emoji, alt, className);

export function itemImg(def, className) {
  const own = base('items', def.id);
  return sprite([...(def.img ? [def.img] : []), own, otherExt(own)], def.emoji, def.name, className);
}

export const materialImg = (id, def, className) => asset('materials', id, def.emoji, def.name, className);
export const productImg = (id, def, className) => asset('products', id, def.emoji, def.name, className);

export const rand = (min, max) => min + Math.random() * (max - min);
export const randInt = (min, max) => Math.floor(rand(min, max + 1));
export const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

export function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function pickWeighted(arr, weightOf) {
  let r = Math.random() * arr.reduce((sum, x) => sum + weightOf(x), 0);
  for (const x of arr) { r -= weightOf(x); if (r <= 0) return x; }
  return arr[arr.length - 1];
}

// Timeouty, które da się posprzątać w unmount()
export function timers() {
  const ids = new Set();
  return {
    later(ms, fn) { const id = setTimeout(() => { ids.delete(id); fn(); }, ms); ids.add(id); return id; },
    clear() { ids.forEach(clearTimeout); ids.clear(); },
  };
}

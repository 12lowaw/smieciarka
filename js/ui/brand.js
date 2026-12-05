// Identyfikacja organizatora i ciekawostki ze strony Centrum ElektroEkologii
import { TEXTS } from '../data/texts.js';
import { el } from '../core/assets.js';

export function brandHeader() {
  const box = el('div', 'brand-header');
  box.append(el('small', '', TEXTS.brand.note));
  return box;
}

export function factsCard() {
  const box = el('div', 'card facts');
  const list = el('ul', '');
  TEXTS.facts.list.forEach((fact) => list.append(el('li', '', fact)));
  box.append(el('h3', '', TEXTS.facts.title), list, el('p', '', TEXTS.facts.next), el('small', '', TEXTS.facts.source));
  return box;
}

function picture(src, alt, className) {
  const node = el('img', className);
  node.src = src;
  node.alt = alt;
  return node;
}

export const gameSign = (className) => picture('assets/img/ui/znak.svg', TEXTS.start.fullName, className);
export const binSign = (className) => picture('assets/img/ui/przekreslony-kosz.svg', TEXTS.start.binSign, className);

// znak gry z pełną nazwą
export function gameLogo() {
  const box = el('div', 'game-logo');
  const name = el('h1', '');
  name.append(el('span', '', `${TEXTS.start.title}:`), el('small', '', TEXTS.start.tagline));
  box.append(gameSign('game-sign'), name);
  return box;
}

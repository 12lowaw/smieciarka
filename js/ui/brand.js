// Identyfikacja organizatora i ciekawostki ze strony Centrum ElektroEkologii
import { TEXTS } from '../data/texts.js';
import { el } from '../core/assets.js';

function logo(file, alt, className) {
  const node = el('img', className);
  node.src = `assets/img/brand/${file}`;
  node.alt = alt;
  return node;
}

export function brandHeader() {
  const box = el('div', 'brand-header');
  box.append(logo('cee.png', 'Centrum ElektroEkologii', 'brand-cee'), el('small', '', TEXTS.brand.note));
  return box;
}

export function organizer() {
  const box = el('div', 'brand-organizer');
  box.append(el('small', '', TEXTS.brand.organizer), logo('elektroeko.png', 'ElektroEko Organizacja Odzysku Sprzętu Elektrycznego i Elektronicznego', 'brand-ee'));
  return box;
}

export function factsCard() {
  const box = el('div', 'card facts');
  const list = el('ul', '');
  TEXTS.facts.list.forEach((fact) => list.append(el('li', '', fact)));
  box.append(el('h3', '', TEXTS.facts.title), list, el('p', '', TEXTS.facts.next), el('small', '', TEXTS.facts.source));
  return box;
}

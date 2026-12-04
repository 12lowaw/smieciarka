// Wiedza: katalog sprzętu, słownik pojęć i hierarchia postępowania z odpadami
import { TEXTS } from '../data/texts.js';
import { ITEMS } from '../data/items.js';
import { state } from '../core/state.js';
import { el, button, itemImg } from '../core/assets.js';

function popup(host, title, body) {
  const veil = el('div', 'veil');
  const card = el('div', 'card knowledge pop');
  card.append(el('h2', '', title), body, button(TEXTS.knowledge.close, 'btn-primary', () => veil.remove()));
  veil.append(card);
  host.append(veil);
}

function entry(def) {
  const known = Boolean(state.discovered[def.id]);
  const box = el('article', `entry ${known ? '' : 'unknown'}`);
  box.append(itemImg(def, 'entry-img'), el('strong', '', known ? def.name : '???'),
    el('small', '', known ? def.fact : TEXTS.knowledge.unknown));
  return box;
}

function catalog(host) {
  const list = ITEMS.filter((i) => i.ewaste);
  const found = list.filter((i) => state.discovered[i.id]).length;
  const grid = el('div', 'entries');
  grid.append(...list.map(entry));
  popup(host, `${TEXTS.knowledge.catalog} – ${TEXTS.knowledge.found}: ${found}/${list.length}`, grid);
}

function glossary(host) {
  const list = el('dl', 'terms');
  TEXTS.knowledge.terms.forEach(([term, text]) => list.append(el('dt', '', term), el('dd', '', text)));
  popup(host, TEXTS.knowledge.glossary, list);
}

export function knowledgeButtons(host) {
  const row = el('div', 'knowledge-buttons');
  row.append(
    button(TEXTS.knowledge.catalog, 'btn-ghost btn-small', () => catalog(host)),
    button(TEXTS.knowledge.glossary, 'btn-ghost btn-small', () => glossary(host)),
  );
  return row;
}

export function hierarchyCard() {
  const box = el('div', 'card');
  const list = el('ol', 'hierarchy');
  TEXTS.knowledge.hierarchy.forEach((step) => list.append(el('li', '', step)));
  box.append(el('h3', '', TEXTS.knowledge.hierarchyTitle), list);
  return box;
}

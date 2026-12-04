// Fabryka: nocna zmiana, budowanie z odzyskanych surowców
import { CONFIG } from '../data/config.js';
import { TEXTS } from '../data/texts.js';
import { MATERIALS } from '../data/items.js';
import { RECIPES } from '../data/recipes.js';
import { state, buildRecipe, canAfford, isBuildDone } from '../core/state.js';
import { showScreen } from '../core/scenes.js';
import { emit } from '../core/events.js';
import { el, button, fold, asset, materialImg, productImg } from '../core/assets.js';
import { play } from '../core/sfx.js';

let view = null;

function stock() {
  const row = el('div', 'stock');
  Object.entries(MATERIALS).forEach(([id, m]) => {
    const chip = el('span', `badge mat-${id}`);
    chip.append(materialImg(id, m, 'badge-img'), el('span', '', `${m.name} ×${state.materials[id]}`));
    row.append(chip);
  });
  return row;
}

function costList(id) {
  const list = el('ul', 'cost');
  Object.entries(CONFIG.RECIPES[id]).forEach(([m, need]) => {
    const enough = state.materials[m] >= need;
    const line = el('li', enough ? 'enough' : 'short');
    line.append(materialImg(m, MATERIALS[m], 'badge-img'),
      el('span', '', `${MATERIALS[m].name} ${Math.min(state.materials[m], need)}/${need}`));
    list.append(line);
  });
  return list;
}

function recipeCard(id) {
  const recipe = RECIPES[id];
  const done = isBuildDone(id);
  const card = el('article', `card recipe ${done ? 'built' : ''} ${view.active === id ? 'active' : ''}`);
  const label = done ? TEXTS.factory.done : canAfford(id) ? TEXTS.factory.build : TEXTS.factory.missing;
  const choose = button(label, 'btn-primary btn-small', () => { view.active = id; view.placed = []; render(); });
  choose.disabled = done || !canAfford(id);
  card.append(productImg(recipe.file, recipe, 'recipe-img'), el('h4', '', recipe.name),
    el('p', '', recipe.effect), costList(id), choose);
  return card;
}

const needed = (id) => Object.entries(CONFIG.RECIPES[id]).flatMap(([m, n]) => Array(n).fill(m));
const count = (list, m) => list.filter((x) => x === m).length;

function place(m) {
  const id = view.active;
  if (count(view.placed, m) >= (CONFIG.RECIPES[id][m] || 0)) {
    play('bad');
    emit('say', { text: TEXTS.factory.wrong, mood: 'worried' });
    return;
  }
  view.placed.push(m);
  play('pick');
  if (view.placed.length === needed(id).length && buildRecipe(id)) {
    view.active = null;
    play('build');
    emit('say', { text: `${RECIPES[id].name}: ${TEXTS.factory.built}`, mood: 'happy' });
  }
  render();
}

function workbench() {
  const id = view.active;
  const box = el('div', 'card workbench pop');
  const slots = el('div', 'slots');
  const left = [...view.placed];
  needed(id).forEach((m) => {
    const i = left.indexOf(m);
    if (i >= 0) left.splice(i, 1);
    const slot = el('span', `bench-slot ${i >= 0 ? 'filled' : ''}`);
    slot.append(materialImg(m, MATERIALS[m], 'badge-img'), el('small', '', MATERIALS[m].name));
    slots.append(slot);
  });
  const picks = el('div', 'stock');
  Object.entries(MATERIALS).forEach(([m, def]) => {
    const have = state.materials[m] - count(view.placed, m);
    const b = button(`${def.emoji} ${def.name} ×${have}`, 'btn-ghost btn-small', () => place(m));
    b.disabled = have <= 0;
    picks.append(b);
  });
  box.append(el('h3', '', `${TEXTS.factory.bench} ${RECIPES[id].name}`), slots, picks,
    button(TEXTS.factory.cancel, 'btn-ghost btn-small', () => { view.active = null; render(); }));
  return box;
}

function render() {
  const grid = el('div', 'recipes');
  grid.append(...Object.keys(CONFIG.RECIPES).map(recipeCard));
  view.body.replaceChildren(view.active ? workbench() : stock(), grid);
}

export default {
  id: 'fabryka',
  type: 'screen',
  mount(root) {
    const side = el('div', 'factory-side');
    side.append(asset('characters', 'worker', '👷', 'Pracownik fabryki', 'worker-img'),
      el('h2', '', TEXTS.factory.title), fold(TEXTS.factory.helpTitle, el('p', '', TEXTS.factory.desc)),
      button(TEXTS.factory.next, 'btn-primary btn-big', () => showScreen('koniecDnia')));
    view = { body: el('div', 'factory-main'), active: null, placed: [] };
    root.append(side, view.body);
    render();
  },
  unmount() { view = null; },
};

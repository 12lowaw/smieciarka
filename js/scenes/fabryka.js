// Fabryka: nocna zmiana, budowanie z odzyskanych surowców
import { CONFIG } from '../data/config.js';
import { TEXTS } from '../data/texts.js';
import { MATERIALS } from '../data/items.js';
import { RECIPES } from '../data/recipes.js';
import { state, buildRecipe, canAfford, isBuildDone } from '../core/state.js';
import { showScreen } from '../core/scenes.js';
import { emit } from '../core/events.js';
import { el, button, asset, materialImg, productImg } from '../core/assets.js';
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
  const card = el('article', `card recipe ${done ? 'built' : ''}`);
  const label = done ? TEXTS.factory.done : canAfford(id) ? TEXTS.factory.build : TEXTS.factory.missing;
  const make = button(label, 'btn-primary btn-small', () => {
    if (!buildRecipe(id)) return;
    play('build');
    emit('say', { text: TEXTS.factory.built, mood: 'happy' });
    render();
  });
  make.disabled = done || !canAfford(id);
  card.append(productImg(recipe.file, recipe, 'recipe-img'), el('h4', '', recipe.name),
    el('p', '', recipe.effect), costList(id), make);
  return card;
}

function render() {
  const grid = el('div', 'recipes');
  grid.append(...Object.keys(CONFIG.RECIPES).map(recipeCard));
  view.body.replaceChildren(stock(), grid);
}

export default {
  id: 'fabryka',
  type: 'screen',
  mount(root) {
    const side = el('div', 'factory-side');
    side.append(asset('characters', 'worker', '👷', 'Pracownik fabryki', 'worker-img'),
      el('h2', '', TEXTS.factory.title), el('p', '', TEXTS.factory.desc),
      button(TEXTS.factory.next, 'btn-primary btn-big', () => showScreen('koniecDnia')));
    view = { body: el('div', 'factory-main') };
    root.append(side, view.body);
    render();
  },
  unmount() { view = null; },
};

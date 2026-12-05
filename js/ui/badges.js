// Odznaki na finale
import { CONFIG } from '../data/config.js';
import { TEXTS } from '../data/texts.js';
import { state } from '../core/state.js';
import { el } from '../core/assets.js';

const count = (obj) => Object.values(obj).filter(Boolean).length;

const RULES = {
  noLoss: () => state.lost === 0 && state.returned > 0,
  metals: () => state.recovered.steel + state.recovered.aluminium + state.recovered.copper >= CONFIG.BADGES.metals,
  battery: () => state.batteriesDone >= CONFIG.BADGES.batteries,
  maker: () => Object.keys(state.built).length >= CONFIG.BADGES.builds,
  goals: () => count(state.goals) >= CONFIG.DAYS,
  catalog: () => count(state.discovered) >= CONFIG.BADGES.catalog,
};

export function badgesCard() {
  const box = el('div', 'card');
  const grid = el('div', 'badges');
  Object.entries(TEXTS.badges.list).forEach(([id, [name, how]]) => {
    const won = RULES[id]();
    const medal = el('div', `medal ${won ? 'won' : ''}`);
    medal.append(el('strong', '', `${won ? '🏅' : '🔒'} ${name}`), el('span', '', how));
    grid.append(medal);
  });
  box.append(el('h3', '', TEXTS.badges.title), grid);
  return box;
}

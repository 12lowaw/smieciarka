// Dwa rodzaje zadań na linii: „co dokąd” oraz „ustaw etapy w kolejności”
import { CONFIG } from '../data/config.js';
import { TEXTS } from '../data/texts.js';
import { scoreDecision } from '../core/state.js';
import { emit } from '../core/events.js';
import { el, button, pick, shuffle } from '../core/assets.js';
import { play } from '../core/sfx.js';

export const say = (text, mood) => emit('say', { text, mood });

function shake(node) {
  node.classList.remove('shake');
  void node.offsetWidth;
  node.classList.add('shake');
}

function mistake(node, hint) {
  scoreDecision(false, CONFIG.POINTS.materialWrong, 'materialWrong');
  shake(node);
  play('bad');
  say(hint, 'worried');
}

// chips: [{ to, label, icon }], targets: [{ id, label, icon }]
export function matchPhase({ chips, targets, onGood, onDone }) {
  const box = el('div', 'phase pop');
  const tray = el('div', 'tray');
  const row = el('div', 'dests');
  let selected = null;
  let left = chips.length;

  const select = (node) => {
    selected?.node.classList.remove('selected');
    selected = node;
    node?.node.classList.add('selected');
  };

  shuffle(chips).forEach((chip) => {
    const node = el('button', 'chip');
    node.type = 'button';
    node.dataset.to = chip.to;
    node.append(chip.icon(), el('span', '', chip.label));
    const entry = { ...chip, node };
    node.addEventListener('click', () => select(entry));
    tray.append(node);
  });

  targets.forEach((target) => {
    const node = el('button', 'dest');
    node.type = 'button';
    node.dataset.target = target.id;
    node.append(el('span', 'dest-icon', target.icon), el('strong', '', target.label));
    node.addEventListener('click', () => {
      if (!selected) { say(TEXTS.process.pickFirst, 'neutral'); return; }
      if (selected.to !== target.id) { mistake(node, pick(TEXTS.reactions.materialWrong)); return; }
      const chip = selected;
      select(null);
      chip.node.remove();
      onGood(chip);
      say(target.why, 'happy');
      left -= 1;
      if (!left) onDone();
    });
    row.append(node);
  });

  box.append(tray, row);
  return box;
}

// steps: etykiety we właściwej kolejności
export function stepPhase({ steps, onDone }) {
  const box = el('div', 'phase pop');
  const done = el('ol', 'steps-done');
  const tiles = el('div', 'step-tiles');
  let next = 0;
  shuffle(steps.map((label, order) => ({ label, order }))).forEach(({ label, order }) => {
    const tile = button(label, 'btn-ghost btn-small step-tile', () => {
      if (order !== next) { mistake(tile, TEXTS.process.wrongOrder); return; }
      next += 1;
      tile.remove();
      done.append(el('li', 'pop', label));
      scoreDecision(true, CONFIG.POINTS.stepOk, 'step');
      play('clink');
      if (next === steps.length) onDone();
    });
    tile.dataset.order = order;
    tiles.append(tile);
  });
  box.append(el('p', 'tray-hint', TEXTS.process.order), done, tiles);
  return box;
}

// jeden poprawny ruch (autopilot i przycisk „Zrób to za mnie” w demo)
export function solveOne(root) {
  const chip = root.querySelector('.chip');
  if (chip) { chip.click(); root.querySelector(`.dest[data-target="${chip.dataset.to}"]`).click(); return true; }
  const count = root.querySelectorAll('.steps-done li').length;
  const tile = root.querySelector(`.step-tile[data-order="${count}"]`) || root.querySelector('.shred-button:not(:disabled)');
  if (!tile) return false;
  tile.click();
  return true;
}

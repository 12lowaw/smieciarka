// Zadanie „co dokąd”: klikasz element, potem miejsce, do którego ma trafić
import { CONFIG } from '../data/config.js';
import { TEXTS } from '../data/texts.js';
import { scoreDecision } from '../core/state.js';
import { emit } from '../core/events.js';
import { el, pick, shuffle } from '../core/assets.js';
import { play } from '../core/sfx.js';

export const say = (text, mood) => emit('say', { text, mood });

function shake(node) {
  node.classList.remove('shake');
  void node.offsetWidth;
  node.classList.add('shake');
}

// chips: [{ to, label, icon }], targets: [{ id, label, icon, why }]
export function matchPhase({ chips, targets, onGood, onDone }) {
  const box = el('div', 'phase pop');
  const tray = el('div', 'tray');
  const row = el('div', 'dests');
  let selected = null;
  let left = chips.length;

  const select = (entry) => {
    selected?.node.classList.remove('selected');
    selected = entry;
    entry?.node.classList.add('selected');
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
      if (selected.to !== target.id) {
        scoreDecision(false, CONFIG.POINTS.materialWrong, 'materialWrong');
        shake(node);
        play('bad');
        say(pick(TEXTS.reactions.materialWrong), 'worried');
        return;
      }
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

  box.append(tray, el('p', 'tray-hint', TEXTS.process.howTo), row);
  return box;
}

// jeden poprawny ruch – używa go autopilot w demo
export function solveOne(root) {
  const chip = root.querySelector('.chip');
  if (chip) { chip.click(); root.querySelector(`.dest[data-target="${chip.dataset.to}"]`).click(); return true; }
  const button = root.querySelector('.shred-button:not(:disabled)');
  button?.click();
  return Boolean(button);
}

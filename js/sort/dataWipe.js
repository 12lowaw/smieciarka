// Mini-gra "Kasowanie danych": ułóż kroki we właściwej kolejności
import { CONFIG } from '../data/config.js';
import { TEXTS } from '../data/texts.js';
import { scoreDecision } from '../core/state.js';
import { emit } from '../core/events.js';
import { el, button, pick, shuffle } from '../core/assets.js';
import { play } from '../core/sfx.js';

const PROGRESS_MS = 1500;
const say = (text, mood) => emit('say', { text, mood });

export function dataWipePanel({ def, timer, onRelease }) {
  const steps = TEXTS.dataWipe[def.dataKind] || TEXTS.dataWipe.phone;
  const panel = el('div', 'wipe pop');
  const done = el('ol', 'wipe-done');
  const tiles = el('div', 'wipe-tiles');
  const bar = el('div', 'bar wipe-bar');
  const fill = el('span', 'bar-fill');
  const status = el('p', 'wipe-status', 'Ułóż kroki we właściwej kolejności.');
  bar.append(fill);
  let next = 0;
  let mistakes = 0;
  let wiped = false;

  const release = button('📦 Wydaj do ponownego użycia', 'btn-ghost', () => {
    if (wiped) { release.disabled = true; onRelease(); return; }
    scoreDecision(false, CONFIG.POINTS.dataNotWiped, 'dataNotWiped');
    play('bad');
    say(pick(TEXTS.reactions.dataNotWiped), 'worried');
  });

  function finish() {
    wiped = true;
    release.classList.replace('btn-ghost', 'btn-primary');
    if (!mistakes) { scoreDecision(true, CONFIG.POINTS.wipeBonus, 'wipeBonus'); say(TEXTS.reactions.dataSafe[0], 'happy'); }
    else say(pick(TEXTS.reactions.dataWiped), 'happy');
    status.textContent = '✅ Dane skasowane – można wydać.';
  }

  function runProgress() {
    release.disabled = true;
    const lines = TEXTS.dataWipe.progress;
    lines.forEach((line, i) => timer.later((i * PROGRESS_MS) / lines.length, () => {
      status.textContent = line;
      fill.style.width = `${((i + 1) / lines.length) * 100}%`;
    }));
    timer.later(PROGRESS_MS, () => { release.disabled = false; finish(); });
  }

  shuffle(steps).forEach((step) => {
    const tile = button(step.label, 'btn-ghost wipe-tile', () => {
      if (step !== steps[next]) {
        mistakes += 1;
        scoreDecision(false, CONFIG.POINTS.wipeWrong, 'wipeWrong');
        play('bad');
        tile.classList.remove('shake');
        void tile.offsetWidth;
        tile.classList.add('shake');
        say(steps[next].hint, 'worried');
        return;
      }
      next += 1;
      tile.remove();
      done.append(el('li', 'pop', step.label));
      play('pick');
      if (next === steps.length) runProgress();
    });
    tiles.append(tile);
  });

  panel.append(el('h3', '', '🧹 Kasowanie danych'), tiles, done, bar, status, release);
  return panel;
}

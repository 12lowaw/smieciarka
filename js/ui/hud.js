// Pasek na górze: dzień, czas, punkty, ładunek, seria, obieg
import { CONFIG } from '../data/config.js';
import { TEXTS } from '../data/texts.js';
import { getItem } from '../data/items.js';
import { state, cityLoop, cargoCapacity, streakMultiplier } from '../core/state.js';
import { on, emit } from '../core/events.js';
import { el, itemImg } from '../core/assets.js';
import { toggleMute } from '../core/sfx.js';

const LOW_TIME = 20;
const VISIBLE = ['miasto', 'transport', 'fabryka', 'koniecDnia'];

export function initHud() {
  const hud = document.getElementById('hud');
  const day = el('div', 'hud-box hud-day');
  const time = el('div', 'hud-box hud-time');
  const points = el('div', 'hud-box hud-points');
  const streak = el('div', 'hud-streak');
  const slots = el('div', 'hud-box hud-cargo');
  const loop = el('div', 'hud-loop');
  const loopValue = el('span', 'hud-loop-value');
  const mute = el('button', 'hud-mute', '🔊');
  mute.type = 'button';
  mute.title = 'Dźwięk';
  mute.addEventListener('click', () => { mute.textContent = toggleMute() ? '🔇' : '🔊'; mute.blur(); });
  loop.append(loopValue);
  const loopBox = el('div', 'hud-box hud-loop-box');
  loopBox.append(loop, el('span', '', 'Miasto w obiegu'));
  const logo = el('img', 'hud-logo');
  logo.src = 'assets/img/brand/cee-ikona.png';
  logo.alt = 'Centrum ElektroEkologii';
  hud.append(logo, day, time, points, streak, slots, loopBox, mute);

  let pointer = null;
  addEventListener('pointerdown', (e) => { pointer = { x: e.clientX, y: e.clientY }; }, true);

  const drawTime = () => {
    const s = Math.max(0, Math.ceil(state.timeLeft - 0.001));
    time.textContent = `⏱ ${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
    time.classList.toggle('low', state.timeLeft < LOW_TIME);
  };

  const drawCargo = () => {
    slots.replaceChildren(el('span', '', `🔋${state.batteries.length} · ${state.cargo.length}/${cargoCapacity()}`),
      ...Array.from({ length: cargoCapacity() }, (_, i) => {
        const slot = el('span', 'slot');
        if (state.cargo[i]) slot.append(itemImg(getItem(state.cargo[i].id), 'slot-img'));
        return slot;
      }));
  };

  const drawStreak = () => {
    const mult = streakMultiplier();
    streak.textContent = state.streak >= 2 ? `Seria ${state.streak}${mult > 1 ? ` · x${mult}` : ''}` : '';
    streak.classList.toggle('hot', mult > 1);
  };

  const draw = () => {
    day.textContent = `Dzień ${state.day}/${CONFIG.DAYS}`;
    points.textContent = `⭐ ${state.points}`;
    loop.style.setProperty('--value', cityLoop());
    loopValue.textContent = `${cityLoop()}%`;
    drawTime();
    drawCargo();
    drawStreak();
  };

  // "+10" leci od miejsca kliknięcia do licznika punktów
  const flyPoints = (delta) => {
    const note = el('div', `points-fly ${delta > 0 ? 'plus' : 'minus'}`, delta > 0 ? `+${delta}` : `${delta}`);
    const to = points.getBoundingClientRect();
    const from = pointer ?? { x: to.x + to.width / 2, y: to.bottom + 40 };
    note.style.left = `${from.x}px`;
    note.style.top = `${from.y}px`;
    note.style.setProperty('--dx', `${to.x + to.width / 2 - from.x}px`);
    note.style.setProperty('--dy', `${to.y + to.height / 2 - from.y}px`);
    document.body.append(note);
    setTimeout(() => note.remove(), 900);
  };

  on('tick', drawTime);
  on('day:start', draw);
  on('screen:changed', ({ id }) => {
    hud.classList.toggle('hidden', !VISIBLE.includes(id));
    time.classList.toggle('hidden', id !== 'miasto');
    draw();
  });
  on('state:changed', ({ key, delta, levelUp }) => {
    draw();
    if (key === 'points' && delta) flyPoints(delta);
    if (levelUp) emit('say', { text: `${TEXTS.reactions.streak[0]} x${levelUp}`, mood: 'happy' });
  });
  hud.classList.add('hidden');
  draw();
}

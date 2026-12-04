// Dźwięk w całej grze: muzyka według etapu, efekty na zdarzenia, przyciski wyciszania
import { TEXTS } from '../data/texts.js';
import { on } from '../core/events.js';
import { state } from '../core/state.js';
import { unlockOnGesture } from '../core/audio.js';
import { play, engine, toggleMute, isMuted } from '../core/sfx.js';
import { startMusic, setMood, toggleMusic, isMusicMuted } from '../core/music.js';
import { el } from '../core/assets.js';

const MOODS = { start: 'menu', miasto: 'city', transport: 'work', fabryka: 'night', koniecDnia: 'night', final: 'final' };
const COUNTDOWN_FROM = 10;

const refreshers = [];

function toggle(label, offLabel, title, isOff, flip) {
  const node = el('button', 'hud-mute');
  node.type = 'button';
  node.title = title;
  const draw = () => { node.textContent = isOff() ? offLabel : label; node.classList.toggle('off', isOff()); };
  node.addEventListener('click', () => { flip(); refreshers.forEach((fn) => fn()); node.blur(); });
  refreshers.push(draw);
  draw();
  return node;
}

export const soundButtons = () => [
  toggle('🎵', '🎵', TEXTS.sound.music, isMusicMuted, toggleMusic),
  toggle('🔊', '🔇', TEXTS.sound.effects, isMuted, toggleMute),
];

function bindEvents() {
  let lastSecond = null;
  let lost = 0;
  on('screen:changed', ({ id }) => {
    engine(false);
    setMood(MOODS[id] || 'menu');
    if (id === 'final') play('fanfare');
    if (id === 'koniecDnia') play('dayEnd');
  });
  on('day:start', () => play('dayStart'));
  on('day:end', () => { engine(false); play('dayEnd'); });
  on('game:pause', () => engine(false));
  on('overlay:closed', () => setMood('city'));
  on('state:changed', () => {
    if (state.lost > lost) play('warn');
    lost = state.lost;
  });
  on('tick', () => {
    const second = Math.ceil(state.timeLeft);
    if (second !== lastSecond && second > 0 && second <= COUNTDOWN_FROM) play('countdown');
    lastSecond = second;
  });
  on('say', () => play('talk'));
}

const SPOT_SOUNDS = { pszok: 'gate', ebin: 'lid', battery: 'batteryLid', school: 'bell', shop: 'bell' };

function windowSound(host) {
  if (host.querySelector('.sort-window.mode-recycle')) return 'machine';
  if (host.querySelector('.sort-window')) return 'open';
  const title = host.querySelector('.bin-window h2')?.textContent;
  return SPOT_SOUNDS[Object.keys(TEXTS.spots).find((k) => TEXTS.spots[k] === title)] || 'open';
}

const hasVeil = (nodes) => [...nodes].some((n) => n.classList?.contains('veil'));

// nowe okno rozpoznajemy po zawartości #overlay, karty (katalog, słownik, pauza) po klasie .veil
function watchWindows() {
  const host = document.getElementById('overlay');
  if (!globalThis.MutationObserver || !host) return;
  new MutationObserver(() => {
    if (!host.firstElementChild) return;
    play(windowSound(host));
    setMood(host.querySelector('.sort-window') ? 'work' : 'city');
  }).observe(host, { childList: true });
  new MutationObserver((changes) => {
    if (changes.some((c) => hasVeil(c.addedNodes))) play('popup');
    else if (changes.some((c) => hasVeil(c.removedNodes) && c.target.isConnected)) play('close');
  }).observe(document.getElementById('screen'), { childList: true, subtree: true });
  addEventListener('toggle', (e) => play(e.target.open ? 'fold' : 'close'), true);
}

export function initSound() {
  unlockOnGesture();
  bindEvents();
  watchWindows();
  addEventListener('click', (e) => { if (e.target.closest?.('button:not(.sticker):not(.chip), summary, .demo-bar a')) play('click'); }, true);
  const corner = el('div', 'sound-corner');
  corner.append(...soundButtons());
  document.getElementById('stage').append(corner);
  startMusic();
}

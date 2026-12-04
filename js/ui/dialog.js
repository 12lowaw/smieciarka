// Dymek Volty z kolejką komunikatów
import { on } from '../core/events.js';
import { el, asset } from '../core/assets.js';

const BASE_MS = 3500;
const PER_CHAR_MS = 60;
const FREE_CHARS = 45;
const MAX_QUEUE = 3;
const FACES = { happy: ['volta-happy', '😄'], worried: ['volta-worried', '😟'], neutral: ['volta', '🤖'] };

export function initDialog() {
  const box = el('div', 'volta hidden');
  const face = el('div', 'volta-face');
  const bubble = el('div', 'volta-bubble');
  box.append(bubble, face);
  box.setAttribute('role', 'status');
  document.getElementById('stage').append(box);
  const queue = [];
  let current = null;
  let timeout = null;

  const next = () => {
    clearTimeout(timeout);
    current = queue.shift() || null;
    box.classList.toggle('hidden', !current);
    if (!current) return;
    const [file, emoji] = FACES[current.mood] || FACES.neutral;
    face.replaceChildren(asset('characters', file, emoji, 'Volta', 'volta-img'));
    bubble.textContent = current.text;
    box.dataset.mood = current.mood;
    timeout = setTimeout(next, BASE_MS + Math.max(0, current.text.length - FREE_CHARS) * PER_CHAR_MS);
  };

  const reset = () => { queue.length = 0; next(); };

  on('say', ({ text, mood = 'neutral' }) => {
    if (!text || current?.text === text || queue.some((m) => m.text === text)) return;
    queue.push({ text, mood });
    while (queue.length > MAX_QUEUE) queue.shift();
    if (!current) next();
  });
  on('screen:changed', reset);
  box.addEventListener('click', next);
}

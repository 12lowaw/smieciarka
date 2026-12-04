// Duży wskaźnik "miasto w obiegu" z animacją
import { el } from '../core/assets.js';

const DURATION = 1200;

export function loopMeter(from, to, timer) {
  const ring = el('div', 'meter');
  const value = el('strong', 'meter-value');
  const inner = el('div', 'meter-inner');
  inner.append(el('span', '', '♻️'), value, el('small', '', 'miasto w obiegu'));
  ring.append(inner);
  const set = (v) => { ring.style.setProperty('--value', v); value.textContent = `${Math.round(v)}%`; };
  set(from);
  const steps = 30;
  for (let i = 1; i <= steps; i += 1) timer.later(300 + (DURATION / steps) * i, () => set(from + ((to - from) * i) / steps));
  return ring;
}

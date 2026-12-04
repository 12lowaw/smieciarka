// Sterowanie: strzałki / WSAD / przyciski na ekranie
import { el } from '../core/assets.js';

const KEYS = {
  ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right',
  KeyW: 'up', KeyS: 'down', KeyA: 'left', KeyD: 'right',
};

export function createInput() {
  const held = [];           // ostatnio wciśnięty na końcu
  let tapped = null;         // krótkie stuknięcie też ma dać jeden krok

  const press = (dir) => { release(dir); held.push(dir); tapped = dir; };
  const release = (dir) => { const i = held.indexOf(dir); if (i >= 0) held.splice(i, 1); };

  const down = (e) => { const dir = KEYS[e.code]; if (!dir) return; e.preventDefault(); if (!e.repeat) press(dir); };
  const up = (e) => { const dir = KEYS[e.code]; if (dir) release(dir); };
  const clear = () => { held.length = 0; tapped = null; };
  addEventListener('keydown', down);
  addEventListener('keyup', up);
  addEventListener('blur', clear);

  const pad = el('div', 'dpad');
  [['up', '▲'], ['left', '◀'], ['down', '▼'], ['right', '▶']].forEach(([dir, label]) => {
    const b = el('button', `dpad-${dir}`, label);
    b.type = 'button';
    b.addEventListener('pointerdown', (e) => { e.preventDefault(); press(dir); });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach((n) => b.addEventListener(n, () => release(dir)));
    pad.append(b);
  });

  return {
    pad,
    clear,
    // kierunki do wypróbowania, od najważniejszego
    wanted: () => [...(tapped ? [tapped] : []), ...[...held].reverse()],
    consume: () => { tapped = null; },
    destroy() {
      removeEventListener('keydown', down);
      removeEventListener('keyup', up);
      removeEventListener('blur', clear);
    },
  };
}

// Efekty dźwiękowe. Domyślnie z syntezatora; pliki mp3 z assets/sfx włącza CONFIG.SFX_FILES
import { CONFIG } from '../data/config.js';
import { audioContext, tone, noise, saved, save } from './audio.js';

const VOLUME = 0.4;
const KEY = 'elektrobus-sfx-off';
const cache = new Map();
let muted = saved(KEY);
let engineNodes = null;

export const isMuted = () => muted;
export function toggleMute() {
  muted = !muted;
  save(KEY, muted);
  if (muted) engine(false);
  return muted;
}

// seria nut: [częstotliwość, opóźnienie, długość]
const run = (out, t, notes, type, vol) => notes.forEach(([freq, d, dur]) => tone(out, { freq, at: t + d, dur, type, vol }));

const SOUNDS = {
  click: (o, t) => tone(o, { freq: 520, to: 380, at: t, dur: 0.05, type: 'triangle', vol: 0.07 }),
  pick: (o, t) => tone(o, { freq: 520, to: 1040, at: t, dur: 0.11, type: 'triangle', vol: 0.18 }),
  good: (o, t) => run(o, t, [[523, 0, 0.12], [659, 0.08, 0.12], [784, 0.16, 0.22]], 'triangle', 0.16),
  bad: (o, t) => run(o, t, [[220, 0, 0.16], [165, 0.13, 0.28]], 'sawtooth', 0.09),
  build: (o, t) => {
    [0, 0.14, 0.28].forEach((d) => noise(o, { at: t + d, dur: 0.07, vol: 0.25, freq: 2200 }));
    run(o, t + 0.4, [[392, 0, 0.14], [523, 0.1, 0.14], [659, 0.2, 0.14], [784, 0.3, 0.35]], 'square', 0.07);
  },
  truck: (o, t) => {
    noise(o, { at: t, dur: 0.9, vol: 0.18, freq: 220, filter: 'lowpass' });
    tone(o, { freq: 55, to: 120, at: t, dur: 0.9, type: 'sawtooth', vol: 0.09 });
    run(o, t + 0.15, [[330, 0, 0.12], [330, 0.2, 0.2]], 'square', 0.06);
  },
  unload: (o, t) => {
    noise(o, { at: t, dur: 0.5, vol: 0.2, freq: 600 });
    [0.05, 0.16, 0.24, 0.37].forEach((d, i) => tone(o, { freq: 150 - i * 15, at: t + d, dur: 0.09, type: 'square', vol: 0.08 }));
    run(o, t + 0.5, [[659, 0, 0.1], [988, 0.09, 0.25]], 'triangle', 0.14);
  },
  open: (o, t) => {
    noise(o, { at: t, dur: 0.22, vol: 0.09, freq: 1500 });
    tone(o, { freq: 260, to: 520, at: t, dur: 0.2, vol: 0.1 });
  },
  gate: (o, t) => {                       // brama PSZOK-u
    noise(o, { at: t, dur: 0.45, vol: 0.14, freq: 420 });
    tone(o, { freq: 90, to: 180, at: t, dur: 0.45, type: 'sawtooth', vol: 0.06 });
    run(o, t + 0.45, [[523, 0, 0.1], [784, 0.1, 0.22]], 'triangle', 0.13);
  },
  lid: (o, t) => {                        // klapa pojemnika
    tone(o, { freq: 190, to: 95, at: t, dur: 0.14, type: 'square', vol: 0.09 });
    noise(o, { at: t + 0.02, dur: 0.18, vol: 0.13, freq: 900 });
    tone(o, { freq: 330, to: 660, at: t + 0.14, dur: 0.14, vol: 0.12 });
  },
  batteryLid: (o, t) => run(o, t, [[1400, 0, 0.05], [900, 0.07, 0.05], [1760, 0.15, 0.18]], 'square', 0.06),
  bell: (o, t) => run(o, t, [[1319, 0, 0.35], [1047, 0.18, 0.5]], 'sine', 0.15),
  machine: (o, t) => {                    // zakład rusza
    noise(o, { at: t, dur: 0.6, vol: 0.12, freq: 300, filter: 'lowpass' });
    [0, 0.15, 0.3, 0.45].forEach((d) => tone(o, { freq: 110, at: t + d, dur: 0.08, type: 'square', vol: 0.08 }));
  },
  popup: (o, t) => tone(o, { freq: 330, to: 880, at: t, dur: 0.16, vol: 0.13 }),
  close: (o, t) => tone(o, { freq: 700, to: 260, at: t, dur: 0.14, vol: 0.11 }),
  fold: (o, t) => run(o, t, [[600, 0, 0.05], [800, 0.05, 0.07]], 'triangle', 0.09),
  hazard: (o, t) => run(o, t, [[740, 0, 0.12], [988, 0.13, 0.12], [740, 0.26, 0.12], [988, 0.39, 0.22]], 'square', 0.06),
  repair: (o, t) => {
    noise(o, { at: t, dur: 0.06, vol: 0.2, freq: 3000 });
    run(o, t + 0.08, [[659, 0, 0.1], [831, 0.08, 0.1], [988, 0.16, 0.1], [1319, 0.24, 0.35]], 'triangle', 0.14);
  },
  clink: (o, t) => { run(o, t, [[1568, 0, 0.09], [2093, 0.05, 0.16]], 'sine', 0.12); noise(o, { at: t, dur: 0.03, vol: 0.1, freq: 5000 }); },
  dayStart: (o, t) => run(o, t, [[392, 0, 0.14], [523, 0.13, 0.14], [659, 0.26, 0.14], [1047, 0.39, 0.4]], 'triangle', 0.15),
  dayEnd: (o, t) => run(o, t, [[784, 0, 0.18], [659, 0.17, 0.18], [523, 0.34, 0.18], [392, 0.51, 0.5]], 'triangle', 0.15),
  warn: (o, t) => run(o, t, [[880, 0, 0.09], [660, 0.12, 0.14]], 'square', 0.06),
  countdown: (o, t) => tone(o, { freq: 1200, at: t, dur: 0.06, type: 'square', vol: 0.05 }),
  talk: (o, t) => run(o, t, [[700, 0, 0.05], [940, 0.06, 0.05], [820, 0.12, 0.06]], 'sine', 0.06),
  fanfare: (o, t) => {
    run(o, t, [[523, 0, 0.16], [523, 0.17, 0.12], [523, 0.3, 0.12], [659, 0.44, 0.3], [587, 0.76, 0.16], [784, 0.94, 0.7]], 'square', 0.07);
    run(o, t, [[262, 0, 0.4], [330, 0.44, 0.4], [392, 0.94, 0.7]], 'triangle', 0.12);
  },
};

function synth(name) {
  const ctx = audioContext();
  if (!ctx || ctx.state === 'suspended') return;
  (SOUNDS[name] || SOUNDS.click)(ctx.destination, ctx.currentTime);
}

export function play(name) {
  if (muted) return;
  if (!CONFIG.SFX_FILES.includes(name)) { synth(name); return; }
  if (!cache.has(name)) {
    const audio = new Audio(`assets/sfx/${name}.mp3`);
    audio.volume = VOLUME;
    audio.addEventListener('error', () => cache.set(name, null));
    cache.set(name, audio);
  }
  const audio = cache.get(name);
  if (!audio) { synth(name); return; }
  audio.currentTime = 0;
  audio.play().catch(() => {});
}

// cichy pomruk elektrycznego pojazdu w czasie jazdy
export function engine(on) {
  const ctx = audioContext();
  if (!ctx || ctx.state === 'suspended') return;
  const want = on && !muted;
  if (!engineNodes) {
    if (!want) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.value = 96;
    gain.gain.value = 0;
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    engineNodes = { osc, gain, on: false };
  }
  if (engineNodes.on === want) return;
  engineNodes.on = want;
  engineNodes.gain.gain.setTargetAtTime(want ? 0.045 : 0, ctx.currentTime, 0.08);
  engineNodes.osc.frequency.setTargetAtTime(want ? 150 : 96, ctx.currentTime, 0.25);
}

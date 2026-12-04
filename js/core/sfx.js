// Dźwięki z assets/sfx/<nazwa>.mp3 – brak pliku = cisza
import { CONFIG } from '../data/config.js';

const VOLUME = 0.4;
const cache = new Map();
let muted = false;

export const isMuted = () => muted;
export function toggleMute() { muted = !muted; return muted; }

// brak pliku mp3: krótki sygnał z przeglądarki
const TONES = { pick: [660], good: [520, 780], bad: [220, 160], truck: [110, 110], build: [392, 523, 659] };
let context = null;

function beep(name) {
  const Ctx = globalThis.AudioContext;
  if (!Ctx) return;
  context ||= new Ctx();
  (TONES[name] || TONES.pick).forEach((freq, i) => {
    const osc = context.createOscillator();
    const gain = context.createGain();
    const start = context.currentTime + i * 0.09;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(VOLUME / 4, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.12);
    osc.connect(gain).connect(context.destination);
    osc.start(start);
    osc.stop(start + 0.13);
  });
}

export function play(name) {
  if (muted) return;
  if (!CONFIG.SFX_FILES.includes(name)) { beep(name); return; }
  if (!cache.has(name)) {
    const audio = new Audio(`assets/sfx/${name}.mp3`);
    audio.volume = VOLUME;
    audio.addEventListener('error', () => cache.set(name, null));
    cache.set(name, audio);
  }
  const audio = cache.get(name);
  if (!audio) { beep(name); return; }
  audio.currentTime = 0;
  audio.play().catch(() => {});
}

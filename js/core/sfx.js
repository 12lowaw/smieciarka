// Dźwięki z assets/sfx/<nazwa>.mp3 – brak pliku = cisza
const VOLUME = 0.4;
const cache = new Map();
let muted = false;

export const isMuted = () => muted;
export function toggleMute() { muted = !muted; return muted; }

export function play(name) {
  if (muted) return;
  if (!cache.has(name)) {
    const audio = new Audio(`assets/sfx/${name}.mp3`);
    audio.volume = VOLUME;
    audio.addEventListener('error', () => cache.set(name, null));
    cache.set(name, audio);
  }
  const audio = cache.get(name);
  if (!audio) return;
  audio.currentTime = 0;
  audio.play().catch(() => {});
}

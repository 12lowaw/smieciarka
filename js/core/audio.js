// Wspólny kontekst WebAudio: wszystkie dźwięki i muzyka powstają w przeglądarce (bez plików)
let context = null;

export function audioContext() {
  const Ctx = globalThis.AudioContext;
  if (!Ctx) return null;
  context ||= new Ctx();
  return context;
}

// przeglądarka pozwala grać dopiero po pierwszym kliknięciu albo klawiszu
export function unlockOnGesture() {
  const unlock = () => { const ctx = audioContext(); if (ctx?.state === 'suspended') ctx.resume(); };
  addEventListener('pointerdown', unlock, true);
  addEventListener('keydown', unlock, true);
}

export const saved = (key) => { try { return localStorage.getItem(key) === '1'; } catch { return false; } };
export const save = (key, on) => { try { localStorage.setItem(key, on ? '1' : '0'); } catch { /* tryb prywatny */ } };

// jedna nuta z krótkim wybrzmieniem
export function tone(out, { freq, at, dur = 0.12, type = 'sine', vol = 0.1, to }) {
  const ctx = out.context;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, at);
  if (to) osc.frequency.exponentialRampToValueAtTime(to, at + dur);
  gain.gain.setValueAtTime(0.0001, at);
  gain.gain.exponentialRampToValueAtTime(vol, at + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  osc.connect(gain).connect(out);
  osc.start(at);
  osc.stop(at + dur + 0.02);
}

let noiseBuffer = null;

// szum przez filtr: perkusja, zsyp, silnik
export function noise(out, { at, dur = 0.1, vol = 0.08, freq = 1000, filter = 'bandpass' }) {
  const ctx = out.context;
  if (!noiseBuffer) {
    noiseBuffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1;
  }
  const source = ctx.createBufferSource();
  const band = ctx.createBiquadFilter();
  const gain = ctx.createGain();
  source.buffer = noiseBuffer;
  band.type = filter;
  band.frequency.value = freq;
  gain.gain.setValueAtTime(vol, at);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  source.connect(band).connect(gain).connect(out);
  source.start(at);
  source.stop(Math.min(at + dur + 0.02, at + 0.99));
}

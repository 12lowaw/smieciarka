// Muzyka w tle układana na żywo: akordy, bas, melodia i perkusja. Każdy etap ma swój nastrój
import { audioContext, tone, noise, saved, save } from './audio.js';

const KEY = 'elektrobus-music-off';
const LOOKAHEAD = 0.35;     // s – o tyle do przodu planujemy nuty
const POLL_MS = 100;
const VOLUME = 1;

// chords: nuty w półtonach od A3; melody: który dźwięk akordu w kolejnych ósemkach (null = pauza)
const TRACKS = {
  menu: { bpm: 100, chords: [[3, 7, 10], [-2, 2, 5], [0, 3, 7], [-4, 0, 3]], melody: [0, null, 1, 2, null, 1, 2, null], drums: false },
  city: { bpm: 118, chords: [[3, 7, 10], [10, 14, 17], [0, 3, 7], [8, 12, 15]], melody: [0, 1, 2, 1, 3, null, 2, 1], drums: true },
  work: { bpm: 94, chords: [[0, 3, 7], [-4, 0, 3], [3, 7, 10], [-2, 2, 5]], melody: [0, null, 2, null, 1, null, 3, null], drums: true },
  night: { bpm: 74, chords: [[-4, 0, 3, 7], [3, 7, 10, 14], [-7, -4, 0, 3], [-2, 2, 5, 9]], melody: [0, null, null, 2, null, 3, null, null], drums: false },
  final: { bpm: 112, chords: [[3, 7, 10], [8, 12, 15], [10, 14, 17], [3, 7, 10]], melody: [0, 1, 2, 3, 2, 3, 1, 2], drums: true },
};

let muted = saved(KEY);
let mood = 'menu';
let step = 0;
let nextAt = 0;
let out = null;

export const isMusicMuted = () => muted;
export function toggleMusic() { muted = !muted; save(KEY, muted); return muted; }
export const currentMood = () => mood;

export function setMood(name) {
  if (name === mood || !TRACKS[name]) return;
  mood = name;
  step = 0;
}

const hz = (semi) => 220 * 2 ** (semi / 12);

function schedule(track, i, at, beat) {
  const chord = track.chords[Math.floor(i / 8) % track.chords.length];
  const eighth = i % 8;
  if (eighth === 0) chord.forEach((n) => tone(out, { freq: hz(n), at, dur: beat * 3.8, type: 'sine', vol: 0.028 }));
  if (eighth % 4 === 0 || (track.drums && eighth === 3)) tone(out, { freq: hz(chord[0] - 12), at, dur: beat * 0.8, type: 'triangle', vol: 0.09 });
  // druga zwrotka: melodia od tyłu i oktawę wyżej, żeby pętla tak nie nużyła
  const second = Math.floor(i / 32) % 2 === 1;
  const note = track.melody[second ? 7 - eighth : eighth];
  if (note !== null) {
    const semi = note < chord.length ? chord[note] : chord[0] + 12;
    tone(out, { freq: hz(semi + (second ? 24 : 12)), at, dur: beat * 0.45, type: 'triangle', vol: 0.045 });
  }
  if (!track.drums) return;
  if (eighth % 4 === 0) tone(out, { freq: 130, to: 45, at, dur: 0.14, vol: 0.11 });
  if (eighth % 4 === 2) noise(out, { at, dur: 0.1, vol: 0.035, freq: 1800 });
  if (eighth % 2 === 1) noise(out, { at, dur: 0.035, vol: 0.022, freq: 7000, filter: 'highpass' });
}

function pump() {
  const ctx = audioContext();
  if (!ctx || ctx.state !== 'running') return;
  if (!out) { out = ctx.createGain(); out.connect(ctx.destination); }
  out.gain.setTargetAtTime(muted || document.hidden ? 0 : VOLUME, ctx.currentTime, 0.15);
  if (muted || document.hidden) return;
  const track = TRACKS[mood];
  const beat = 60 / track.bpm;
  if (nextAt < ctx.currentTime) nextAt = ctx.currentTime + 0.05;
  while (nextAt < ctx.currentTime + LOOKAHEAD) {
    schedule(track, step, nextAt, beat);
    nextAt += beat / 2;
    step += 1;
  }
}

export function startMusic() {
  if (globalThis.AudioContext) setInterval(pump, POLL_MS);
}

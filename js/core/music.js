// Muzyka w tle: utwory z js/data/songs.js grane na żywo przez WebAudio (bez plików)
import { SONGS } from '../data/songs.js';
import { audioContext, noise, saved, save } from './audio.js';

const KEY = 'elektrobus-music-off';
const LOOKAHEAD = 0.35;     // s – o tyle do przodu planujemy nuty
const POLL_MS = 100;
const VOLUME = 0.8;
const ECHO_LEVEL = 0.22;

const STEPS = { C: 0, 'C#': 1, D: 2, 'D#': 3, E: 4, F: 5, 'F#': 6, G: 7, 'G#': 8, A: 9, 'A#': 10, B: 11 };
const SHAPES = { '': [0, 4, 7], m: [0, 3, 7], maj7: [0, 4, 7, 11], m7: [0, 3, 7, 10] };

// bas: ósemka taktu → o ile półtonów nad prymą (brak = cisza), len w ósemkach
const BASS = {
  bounce: { len: 1.4, notes: { 0: 0, 2: 12, 4: 7, 6: 12 } },
  drive: { len: 0.8, notes: { 0: 0, 1: 0, 2: 12, 3: 0, 4: 0, 5: 0, 6: 12, 7: 7 } },
  groove: { len: 0.9, notes: { 0: 0, 3: 0, 4: 12, 6: 7 } },
  long: { len: 7.5, notes: { 0: 0 } },
};
// perkusja: ósemki, w których grają stopa, werbel i talerz
const DRUMS = {
  none: { kick: [], snare: [], hat: [] },
  light: { kick: [0, 4], snare: [2, 6], hat: [1, 3, 5, 7] },
  beat: { kick: [0, 3, 4], snare: [2, 6], hat: [0, 1, 2, 3, 4, 5, 6, 7] },
  machine: { kick: [0, 4, 5], snare: [2, 6], hat: [1, 3, 5, 7], clank: [3, 7] },
};

const hz = (midi) => 440 * 2 ** ((midi - 69) / 12);

function pitch(name) {
  const [, note, octave] = name.match(/^([A-G]#?)(\d)$/);
  return STEPS[note] + (Number(octave) + 1) * 12;
}

function chordOf(name) {
  const [, note, shape] = name.match(/^([A-G]#?)(.*)$/);
  const root = 48 + STEPS[note];
  return { root, notes: SHAPES[shape].map((n) => root + 12 + n) };
}

// takt zapisany tekstem → w każdej ósemce nuta z długością albo nic
function parseBar(text) {
  const cells = text.split(' ');
  return cells.map((cell, i) => {
    if (cell === '.' || cell === '-') return null;
    let len = 1;
    while (cells[i + len] === '-') len += 1;
    return { midi: pitch(cell), len };
  });
}

const parsed = new Map();

function prepare(name) {
  if (!parsed.has(name)) {
    const song = SONGS[name];
    parsed.set(name, { ...song, bars: song.melody.map(parseBar), harmony: song.chords.map(chordOf) });
  }
  return parsed.get(name);
}

// wspólne wyjście: kompresor pilnuje głośności, echo daje przestrzeń melodii
export function createBus(ctx) {
  const master = ctx.createGain();
  const limiter = ctx.createDynamicsCompressor();
  limiter.threshold.value = -16;
  limiter.ratio.value = 6;
  master.connect(limiter).connect(ctx.destination);
  const echo = ctx.createDelay(1);
  const feedback = ctx.createGain();
  const wet = ctx.createGain();
  echo.delayTime.value = 0.28;
  feedback.gain.value = 0.3;
  wet.gain.value = ECHO_LEVEL;
  echo.connect(feedback).connect(echo);
  echo.connect(wet).connect(master);
  return { master, echo };
}

// jeden głos: łagodny atak, podtrzymanie i wybrzmienie; filtr zdejmuje ostrość
function voice(bus, { midi, at, dur, type, vol, cutoff = 2400, detune = 0, attack = 0.015, send = false }) {
  const ctx = bus.master.context;
  const osc = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.value = hz(midi);
  osc.detune.value = detune;
  filter.type = 'lowpass';
  filter.frequency.value = cutoff;
  gain.gain.setValueAtTime(0, at);
  gain.gain.linearRampToValueAtTime(vol, at + attack);
  gain.gain.setTargetAtTime(vol * 0.6, at + attack, dur * 0.4);
  gain.gain.setTargetAtTime(0, at + dur, 0.05);
  osc.connect(filter).connect(gain).connect(bus.master);
  if (send) gain.connect(bus.echo);
  osc.start(at);
  osc.stop(at + dur + 0.4);
}

function kick(bus, at) {
  const ctx = bus.master.context;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.frequency.setValueAtTime(140, at);
  osc.frequency.exponentialRampToValueAtTime(42, at + 0.13);
  gain.gain.setValueAtTime(0.22, at);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.16);
  osc.connect(gain).connect(bus.master);
  osc.start(at);
  osc.stop(at + 0.18);
}

function drums(bus, style, eighth, at) {
  const set = DRUMS[style];
  if (set.kick.includes(eighth)) kick(bus, at);
  if (set.snare.includes(eighth)) noise(bus.master, { at, dur: 0.12, vol: 0.09, freq: 1900 });
  if (set.hat.includes(eighth)) noise(bus.master, { at, dur: 0.04, vol: eighth % 2 ? 0.04 : 0.022, freq: 7500, filter: 'highpass' });
  if (set.clank?.includes(eighth)) voice(bus, { midi: 91, at, dur: 0.03, type: 'square', vol: 0.012, cutoff: 6000, send: true });
}

// jedna ósemka utworu; eksport pozwala też nagrać utwór poza grą
export function playStep(bus, name, step, at) {
  const song = prepare(name);
  const eighthDur = 30 / song.bpm;
  const bar = Math.floor(step / 8) % song.bars.length;
  const eighth = step % 8;
  const chord = song.harmony[bar];
  if (eighth === 0) {
    chord.notes.forEach((midi) => [-7, 7].forEach((detune) => voice(bus, {
      midi, at, dur: eighthDur * 7.6, type: 'sawtooth', vol: 0.011, cutoff: 900, detune, attack: 0.2,
    })));
  }
  const bass = BASS[song.bass];
  if (eighth in bass.notes) voice(bus, { midi: chord.root - 12 + bass.notes[eighth], at, dur: eighthDur * bass.len, type: 'triangle', vol: 0.15, cutoff: 700 });
  const note = song.bars[bar][eighth];
  if (note) {
    voice(bus, { midi: note.midi, at, dur: eighthDur * note.len * 0.9, type: song.lead, vol: song.lead === 'square' ? 0.05 : 0.1, cutoff: 2600, send: true });
  }
  if (song.arp) {
    const midi = chord.notes[[0, 1, 2, 1][eighth % 4]] + 12;
    voice(bus, { midi, at: at + eighthDur / 2, dur: eighthDur * 0.35, type: 'triangle', vol: 0.025, send: true });
  }
  drums(bus, song.drums, eighth, at);
}

let muted = saved(KEY);
let mood = 'menu';
let step = 0;
let nextAt = 0;
let bus = null;

export const isMusicMuted = () => muted;
export function toggleMusic() { muted = !muted; save(KEY, muted); return muted; }
export const currentMood = () => mood;

export function setMood(name) {
  if (name === mood || !SONGS[name]) return;
  mood = name;
  step = 0;
}

function pump() {
  const ctx = audioContext();
  if (!ctx || ctx.state !== 'running') return;
  bus ||= createBus(ctx);
  const silent = muted || document.hidden;
  bus.master.gain.setTargetAtTime(silent ? 0 : VOLUME, ctx.currentTime, 0.15);
  if (silent) return;
  if (nextAt < ctx.currentTime) nextAt = ctx.currentTime + 0.05;
  while (nextAt < ctx.currentTime + LOOKAHEAD) {
    playStep(bus, mood, step, nextAt);
    nextAt += 30 / SONGS[mood].bpm;
    step += 1;
  }
}

export function startMusic() {
  if (globalThis.AudioContext) setInterval(pump, POLL_MS);
}

// Przebieg gry: start → dni → koniec dnia → finał
import { CONFIG } from '../data/config.js';
import { emit, on } from './events.js';
import { state, resetDay, resetGame, takeCargo, takeDepot, addMaterial, addPoints, recordBattery, batteryPoints } from './state.js';
import { batteryYield } from '../data/processing.js';
import { showScreen, openOverlay, closeOverlay, isOverlayOpen } from './scenes.js';
import { pick } from './assets.js';

export const clock = { running: false, paused: false };

function chooseEvent() {
  if (state.day < 2) return null;
  const free = CONFIG.EVENTS.filter((e) => !state.usedEvents.includes(e.id));
  const event = pick(free.length ? free : CONFIG.EVENTS);
  state.usedEvents.push(event.id);
  return event.id;
}

export function beginDay(forcedEvent) {
  resetDay();
  state.event = forcedEvent || chooseEvent();
  clock.paused = false;
  showScreen('miasto');
  clock.running = true;
  emit('day:start', { day: state.day });
}

export function startGame() {
  closeOverlay();
  resetGame();
  beginDay();
}

export function nextDay() {
  if (state.day >= CONFIG.DAYS) { showScreen('final'); return; }
  state.day += 1;
  beginDay();
}

export function backToStart() {
  clock.running = false;
  resetGame();
  showScreen('start');
}

function afterOverlay(fn) {
  if (!isOverlayOpen()) { fn(); return; }
  const off = on('overlay:closed', () => { off(); afterOverlay(fn); });
}

// Noc: zakład przetwarzania → specjalny zakład baterii → fabryka → podsumowanie
const drive = (leg, params) => showScreen('transport', { leg, ...params });

function whenClosed(fn) {
  const off = on('overlay:closed', ({ id }) => {
    if (id !== 'sortownia') return;
    off();
    fn();
  });
}

export function goFactory() { drive('factory', { onDone: () => showScreen('fabryka') }); }

// specjalny zakład sam zajmuje się bateriami i oddaje surowce
function deliverBatteries(list) {
  batteryYield(list).forEach(addMaterial);
  list.forEach((instance) => {
    addPoints(batteryPoints(), 'battery');
    recordBattery(instance);
  });
}

export function goBatteries() {
  const list = state.batteries.splice(0);
  if (!list.length) { goFactory(); return; }
  drive('battery', { count: list.length, recovered: batteryYield(list), onDone: () => { deliverBatteries(list); goFactory(); } });
}

export function openPlant(items) {
  whenClosed(goBatteries);
  openOverlay('sortownia', { items });
}

export function goPlant() {
  const items = takeDepot();
  if (!items.length) { goBatteries(); return; }
  drive('plant', { count: items.length, onDone: () => openPlant(items) });
}

export function finishDay() {
  if (!clock.running) return;
  clock.running = false;
  state.timeLeft = 0;
  emit('day:end', { day: state.day });
  afterOverlay(() => {
    state.depot.push(...takeCargo());
    goPlant();
  });
}

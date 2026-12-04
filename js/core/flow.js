// Przebieg gry: start → dni → koniec dnia → finał
import { CONFIG } from '../data/config.js';
import { emit, on } from './events.js';
import { state, resetDay, resetGame, takeCargo, takeDepot, recordReturned, addHazardous, addPoints, hazardPoints } from './state.js';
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

// Noc: baterie → sortownia → zakład recyklingu → fabryka → podsumowanie
const drive = (leg, count, onDone) => showScreen('transport', { leg, count, onDone });

function whenClosed(fn) {
  const off = on('overlay:closed', ({ id }) => {
    if (id !== 'sortownia') return;
    off();
    fn();
  });
}

export function goFactory() { drive('factory', 0, () => showScreen('fabryka')); }

export function openPlant(items) {
  whenClosed(goFactory);
  openOverlay('sortownia', { items, mode: 'recycle' });
}

export function goPlant() {
  const items = state.toRecycle.splice(0);
  if (!items.length) { showScreen('fabryka'); return; }
  drive('plant', items.length, () => openPlant(items));
}

export function openSorting(items) {
  whenClosed(goPlant);
  openOverlay('sortownia', { items, mode: 'sort' });
}

export function goSorting() {
  const items = takeDepot();
  if (!items.length) { goPlant(); return; }
  drive('sorting', items.length, () => openSorting(items));
}

function handOverBatteries(list) {
  list.forEach((instance) => {
    addHazardous();
    addPoints(hazardPoints(), 'battery');
    recordReturned(instance, 'hazard');
  });
}

export function goBatteries() {
  const list = state.batteries.splice(0);
  if (!list.length) { goSorting(); return; }
  drive('battery', list.length, () => { handOverBatteries(list); goSorting(); });
}

export function finishDay() {
  if (!clock.running) return;
  clock.running = false;
  state.timeLeft = 0;
  emit('day:end', { day: state.day });
  afterOverlay(() => {
    state.depot.push(...takeCargo());
    goBatteries();
  });
}

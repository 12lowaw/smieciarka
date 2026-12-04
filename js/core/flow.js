// Przebieg gry: start → dni → koniec dnia → finał
import { CONFIG } from '../data/config.js';
import { ITEMS } from '../data/items.js';
import { emit, on } from './events.js';
import { state, resetDay, resetGame, takeCargo, takeDepot, hasBuilt, newInstance } from './state.js';
import { showScreen, openOverlay, closeOverlay, isOverlayOpen } from './scenes.js';
import { pick, randInt } from './assets.js';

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

// Sprzęt oddany przez mieszkańców do zbudowanych punktów
export function networkDeliveries() {
  const ewaste = ITEMS.filter((i) => i.ewaste);
  return Object.entries(CONFIG.NETWORK)
    .filter(([id]) => state.network[id])
    .flatMap(([id, point]) => {
      const double = id === 'school' && state.event === 'zbiorka';
      const bench = id === 'pszok' && hasBuilt('bench') ? CONFIG.BENCH_EXTRA_ITEMS : 0;
      const count = point.itemsPerDay * (double ? CONFIG.ZBIORKA_FACTOR : 1) + bench;
      return Array.from({ length: count }, () => newInstance(pick(ewaste).id, randInt(...CONFIG.NETWORK_CONDITION)));
    });
}

function afterOverlay(fn) {
  if (!isOverlayOpen()) { fn(); return; }
  const off = on('overlay:closed', () => { off(); afterOverlay(fn); });
}

// Noc: PSZOK → ciężarówka → zakład przetwarzania → ciężarówka → fabryka → podsumowanie
const toFactory = () => showScreen('transport', { leg: 'factory', onDone: () => showScreen('fabryka') });

function toPlant(items, fromNetwork) {
  showScreen('transport', {
    leg: 'plant',
    count: items.length,
    onDone: () => {
      const off = on('overlay:closed', ({ id }) => {
        if (id !== 'sortownia') return;
        off();
        toFactory();
      });
      openOverlay('sortownia', { items, source: 'endOfDay', fromNetwork });
    },
  });
}

export function finishDay() {
  clock.running = false;
  state.timeLeft = 0;
  emit('day:end', { day: state.day });
  afterOverlay(() => {
    const delivered = networkDeliveries();
    const items = [...takeDepot(), ...takeCargo(), ...delivered];
    if (items.length) toPlant(items, delivered.length);
    else showScreen('fabryka');
  });
}

// Tryb testowy: ?scena=smietnik|sortownia (&tryb=baterie)|transport|fabryka|koniecDnia|final|miasto (&dzien=2, &event=remont)
import { state, newInstance } from './state.js';
import { showScreen, openOverlay } from './scenes.js';
import { beginDay } from './flow.js';

const make = (list) => list.map(([id, c]) => newInstance(id, c));

export function fillState(day) {
  Object.assign(state, {
    day, points: 400, earned: 520, discovered: { smartfon: true, laptop: true, bateria: true, router: true }, returned: 7, lost: 4, recoveredKg: 3.2, batteriesDone: 2, timeLeft: 90,
    cargo: make([['smartfon', 80], ['ladowarka', 70], ['tablet', 40]]),
    missionsAccepted: ['m1'],
    depot: make([['smartfon', 85], ['toster', 30], ['router', 90]]),
    batteries: make([['bateria', 90], ['powerbank', 80]]),
  });
  Object.assign(state.materials, { copper: 4, gold: 2, silver: 1, steel: 4, aluminium: 2, plastic: 5, glass: 2, lithium: 2, cobalt: 1, nickel: 1, zinc: 1, manganese: 1 });
  Object.assign(state.recovered, state.materials);
  Object.assign(state.dayStats, { returned: 5, lost: 3, dismantled: 4, batteries: 2, kg: 2.4, products: { electronics: 2, wiring: 2, casings: 1 } });
}

export function runMockIfRequested() {
  const params = new URLSearchParams(location.search);
  const scene = params.get('scena');
  if (!scene) return false;
  const day = Math.max(1, Number(params.get('dzien')) || 1);
  fillState(day);

  if (scene === 'miasto') {
    beginDay(params.get('event'));
  } else if (scene === 'smietnik') {
    openOverlay('smietnik', {
      binId: 1,
      items: make([['smartfon', 95], ['bateria', 90], ['laptop', 70], ['router', 55], ['pendrive', 92]]),
    });
  } else if (scene === 'sortownia') {
    openOverlay('sortownia', {
      mode: params.get('tryb') === 'baterie' ? 'battery' : 'recycle',
      items: params.get('tryb') === 'baterie'
        ? make([['bateria', 90], ['powerbank', 80], ['bateria_guzikowa', 90]])
        : make([['smartfon', 85], ['laptop', 90], ['swietlowka', 75], ['radio', 40], ['kable', 90]]),
    });
  } else if (scene === 'transport') {
    showScreen('transport', { leg: { baterie: 'battery', fabryka: 'factory' }[params.get('etap')] || 'plant', count: 6, onDone: () => showScreen('fabryka') });
  } else {
    showScreen(['final', 'fabryka'].includes(scene) ? scene : 'koniecDnia');
  }
  return true;
}

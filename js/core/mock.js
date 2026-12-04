// Tryb testowy: ?scena=smietnik|sortownia|koniecDnia|final|miasto (&dzien=2, &event=remont)
import { state, newInstance } from './state.js';
import { showScreen, openOverlay } from './scenes.js';
import { beginDay } from './flow.js';

const make = (list) => list.map(([id, c]) => newInstance(id, c));

function fillState(day) {
  Object.assign(state, {
    day, points: 400, returned: 7, lost: 4, recoveredKg: 3.2, hazardous: 2, timeLeft: 90,
    cargo: make([['smartfon', 80], ['bateria', 95], ['ladowarka', 70], ['tablet', 40]]),
    missionsAccepted: ['m1'],
  });
  Object.assign(state.materials, { copper: 4, gold: 2, plastic: 5 });
  Object.assign(state.dayStats, { returned: 5, lost: 3, repaired: 2, dismantled: 2, kg: 2.4, products: { reuse: 2, wiring: 2, casings: 1 } });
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
      items: make([['smartfon', 95], ['bateria', 90], ['butelka', 100], ['zarowka_tradycyjna', 100], ['router', 55], ['skorka_banana', 100], ['pendrive', 92]]),
    });
  } else if (scene === 'sortownia') {
    openOverlay('sortownia', {
      source: 'bus',
      items: make([['smartfon', 85], ['bateria', 90], ['ladowarka', 75], ['tablet', 40], ['router', 90], ['pendrive', 88]]),
    });
  } else {
    showScreen(scene === 'final' ? 'final' : 'koniecDnia');
  }
  return true;
}

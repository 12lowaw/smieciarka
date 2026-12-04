// Autopilot demo: patrzy, co jest na ekranie, i robi jeden ruch tak jak gracz (klika prawdziwe przyciski)
import { CONFIG } from '../data/config.js';
import { TEXTS } from '../data/texts.js';
import { ITEMS } from '../data/items.js';
import { state, cargoCapacity } from './state.js';
import { showScreen } from './scenes.js';
import { find, COLS, ROWS } from '../city/grid.js';
import { TILE } from '../city/mapView.js';

const FAST = 450;
const CALM = 1300;
const DRIVE = 700;
const RIDE = 2800;
const WAIT = 300;
const BUILDS = 2;           // tyle rzeczy autopilot buduje w fabryce
const REPAIRS = 2;          // po tylu naprawach reszta jedzie do zakładu, żeby pokazać demontaż
// trasa pokazowa: PSZOK, pojemnik na baterie, drugi PSZOK, baza
const ROUTE = [{ x: 0, y: 7 }, { x: 3, y: 7 }, { x: 12, y: 3 }, null];

let leg = 0;
export const resetRoute = () => { leg = 0; };

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => [...document.querySelectorAll(sel)];
const tap = (node, delay = CALM) => { if (!node || node.disabled) return WAIT; node.click(); return delay; };
const byText = (sel, text) => $$(sel).find((n) => n.textContent.includes(text));

// na którym etapie pokazu jesteśmy
export function currentStage() {
  if ($('.bin-window')) return 'zbieranie';
  if ($('.sort-window')) return $('.sort-window.mode-recycle') ? 'zaklad' : 'sortownia';
  const screen = $('#stage').dataset.screen;
  if (screen === 'transport') {
    const title = $('.transport-card h2')?.textContent;
    const found = Object.keys(TEXTS.transport).find((k) => TEXTS.transport[k]?.title === title);
    return { battery: 'baterie', sorting: 'sortownia', plant: 'zaklad', factory: 'fabryka' }[found] || 'sortownia';
  }
  return { start: 'start', miasto: 'miasto', fabryka: 'fabryka', koniecDnia: 'dzien', final: 'final' }[screen] || 'start';
}

function collect() {
  const next = $$('.bin-window .sticker').find((n) => !n.disabled);
  if (next && state.cargo.length < cargoCapacity()) return tap(next, FAST);
  return tap(byText('.window-foot button', 'Odjeżdżam'));
}

function busTile() {
  const [, x, y] = $('.vehicle-bus')?.style.transform.match(/translate\(\s*([\d.]+)px,\s*([\d.]+)px/) || [];
  return { x: Math.round(x / TILE), y: Math.round(y / TILE) };
}

function drive() {
  if ($('.briefing')) return tap($('.briefing button'));
  if ($('.scene-miasto .veil')) return WAIT;
  if ($('.vehicle-bus.driving')) return WAIT;
  if (leg >= ROUTE.length) return tap($('.city-end .btn-primary'));
  const goal = ROUTE[leg] || find('G');
  const at = busTile();
  if (at.x === goal.x && at.y === goal.y) { leg += 1; return CALM; }
  const box = $('.map').getBoundingClientRect();
  $('.map').dispatchEvent(new MouseEvent('click', {
    bubbles: true,
    clientX: box.left + ((goal.x + 0.5) / COLS) * box.width,
    clientY: box.top + ((goal.y + 0.5) / ROWS) * box.height,
  }));
  return DRIVE;
}

function wipe() {
  const def = ITEMS.find((i) => i.name === $('.item-info h3')?.textContent);
  const steps = TEXTS.dataWipe[def?.dataKind] || TEXTS.dataWipe.phone;
  const step = steps[$$('.wipe-done li').length];
  if (step) return tap(byText('.wipe-tile', step.label), FAST * 2);
  const release = $('.wipe > .btn-primary');
  return release ? tap(release) : WAIT;
}

function sort() {
  if ($('.sort-window .summary')) return tap($('.summary button'));
  if ($('.wipe')) return wipe();
  if ($('.sort-window .banner, .item-card.to-hazard')) return WAIT;
  const def = ITEMS.find((i) => i.name === $('.item-info h3')?.textContent);
  if (!def) return WAIT;
  const condition = Number($('.condition-label')?.textContent.replace(/\D/g, ''));
  const label = def.hazardous ? TEXTS.sorting.hazard
    : def.repairable && condition >= CONFIG.REPAIR_MIN_CONDITION && state.dayStats.repaired < REPAIRS
      ? TEXTS.sorting.repair : TEXTS.sorting.toRecycle;
  return tap(byText('.actions button', label), CALM * 1.4);
}

function dismantle() {
  if ($('.sort-window .summary')) return tap($('.summary button'));
  const chip = $$('.sort-window .chip').find((n) => !n.disabled);
  if (!chip) return WAIT;
  const id = chip.dataset.material;
  chip.click();
  $(`.container[data-target="${id === 'battery' ? 'hazard' : id}"]`)?.click();
  return FAST * 2;
}

function factory() {
  const slot = $('.workbench .bench-slot:not(.filled) small');
  if (slot) return tap(byText('.workbench .stock button', slot.textContent), FAST);
  const recipe = Object.keys(state.built).length < BUILDS && $('.recipe .btn:not(:disabled)');
  return recipe ? tap(recipe) : tap(byText('.factory-side button', TEXTS.factory.next), CALM * 2);
}

function dayEnd() {
  const school = byText('.shop-card', TEXTS.network.school.title)?.querySelector('button');
  if (!state.network.school && school && !school.disabled) return tap(school, CALM * 2);
  showScreen('final');
  return CALM;
}

// jeden ruch; zwraca, ile poczekać przed następnym
export function act(start) {
  if ($('.bin-window')) return collect();
  if ($('.sort-window.mode-recycle')) return dismantle();
  if ($('.sort-window')) return sort();
  const screen = $('#stage').dataset.screen;
  if (screen === 'start') { start(); return CALM; }
  if (screen === 'miasto') return drive();
  if (screen === 'transport') return $('.transport-skip') ? tap($('.transport-skip'), CALM) : WAIT;
  if (screen === 'fabryka') return factory();
  if (screen === 'koniecDnia') return dayEnd();
  return WAIT;
}

// przejazd ma chwilę potrwać, zanim autopilot go pominie
export const pause = () => ($('#stage').dataset.screen === 'transport' && !$('.sort-window') ? RIDE : 0);

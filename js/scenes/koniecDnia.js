// Koniec dnia: stracone vs. w obiegu, sieć punktów, warsztat, misja
import { CONFIG } from '../data/config.js';
import { TEXTS } from '../data/texts.js';
import { PRODUCTS } from '../data/items.js';
import { state, cityLoop, buildPoint, buyUpgrade } from '../core/state.js';
import { nextDay } from '../core/flow.js';
import { emit } from '../core/events.js';
import { el, button, asset, productImg, pick, timers } from '../core/assets.js';
import { play } from '../core/sfx.js';
import { loopMeter } from '../ui/meter.js';

const ICONS = { pszok: '🏭', school: '🏫', shop: '🏪' };
let view = null;

const verdict = (v) => TEXTS.dayEnd[v >= 70 ? 'good' : v >= 40 ? 'ok' : 'bad'];

function countUp(node, target) {
  const steps = 20;
  for (let i = 0; i <= steps; i += 1) view.timer.later(i * 40, () => { node.textContent = Math.round((target * i) / steps); });
}

function column(className, title, count, extra) {
  const box = el('section', `card column ${className}`);
  const big = el('strong', 'column-count', '0');
  countUp(big, count);
  const row = el('div', 'column-row');
  row.append(big, el('span', '', 'szt.'));
  box.append(el('h3', '', title), row, ...extra);
  return box;
}

function outcome() {
  const day = state.dayStats;
  const products = el('div', 'products');
  Object.entries(day.products).forEach(([id, n]) => {
    const chip = el('span', 'badge');
    chip.append(productImg(id, PRODUCTS[id], 'badge-img'), el('span', '', `${PRODUCTS[id].name} ×${n}`));
    products.append(chip);
  });
  const wrap = el('div', 'columns');
  wrap.append(
    column('column-lost', '🗑️ Stracone w śmietniku', day.lost, [
      asset('city', 'bin', '🗑️', 'Śmietnik', 'column-img'),
      el('p', '', day.lost ? 'Surowce przepadły.' : 'Dziś nic nie przepadło!'),
    ]),
    column('column-loop', '♻️ Wróciło do obiegu', day.returned, [
      el('p', '', `${day.kg.toFixed(1)} kg · naprawione: ${day.repaired} · rozłożone: ${day.dismantled}`),
      products,
    ]),
  );
  return wrap;
}

function shopCard({ icon, title, desc, effect, owned, cost, label, onBuy }) {
  const card = el('article', `card shop-card ${owned ? 'owned' : ''}`);
  const buy = button(owned ? '✔ Gotowe' : `${label} · ${cost} ⭐`, 'btn-primary btn-small', () => {
    if (!onBuy()) return;
    play('build');
    render();
  });
  buy.disabled = owned || state.points < cost;
  card.append(el('h4', '', `${icon} ${title}`), el('p', '', desc), el('small', '', effect), buy);
  return card;
}

function network() {
  const row = el('div', 'shop-row');
  Object.entries(CONFIG.NETWORK).forEach(([id, point]) => {
    const less = point.binReduce ? ', mniej elektrośmieci w koszach' : '';
    row.append(shopCard({
      icon: ICONS[id], ...TEXTS.network[id], effect: `+${point.itemsPerDay} sprzęty dziennie${less}`,
      owned: state.network[id], cost: point.cost, label: 'Zbuduj', onBuy: () => buildPoint(id),
    }));
  });
  return row;
}

function workshop() {
  const row = el('div', 'shop-row workshop');
  Object.entries(CONFIG.UPGRADES).forEach(([id, up]) => {
    const level = state.upgrades[id];
    row.append(shopCard({
      icon: '🛠️', title: up.title, desc: up.desc, effect: up.max > 1 ? `Poziom ${level}/${up.max}` : '',
      owned: level >= up.max, cost: up.cost, label: 'Kup', onBuy: () => buyUpgrade(id),
    }));
  });
  return row;
}

function todaysMission() {
  if (!state.missionsOffered[state.day]) {
    const used = Object.values(state.missionsOffered);
    const free = TEXTS.missions.filter((m) => !used.includes(m.id) && !state.missionsAccepted.includes(m.id));
    state.missionsOffered[state.day] = pick(free.length ? free : TEXTS.missions).id;
  }
  return TEXTS.missions.find((m) => m.id === state.missionsOffered[state.day]);
}

function mission() {
  const m = todaysMission();
  const taken = state.missionsAccepted.includes(m.id);
  const box = el('div', 'card mission');
  const text = el('div', '');
  text.append(el('h4', '', `🎯 Misja dnia: ${m.title}`), el('p', '', m.desc));
  const take = button(taken ? '✔ Podjęta' : 'Podejmuję misję', 'btn-ghost btn-small', () => {
    state.missionsAccepted.push(m.id);
    render();
  });
  take.disabled = taken;
  box.append(text, take);
  return box;
}

// przerysowuje tylko sklep i misję, bez powtarzania animacji
function render() {
  view.shop.replaceChildren(
    el('h3', '', 'Sieć punktów zbierania'), network(),
    el('h3', '', 'Warsztat Elektrobusa'), workshop(),
    mission(),
  );
}

export default {
  id: 'koniecDnia',
  type: 'screen',
  mount(root) {
    view = { timer: timers() };
    const value = cityLoop();
    const last = state.day >= CONFIG.DAYS;
    const side = el('div', 'end-side');
    side.append(
      el('h2', '', `Koniec dnia ${state.day}`),
      el('p', 'verdict', pick(verdict(value))),
      loopMeter(state.prevLoop, value, view.timer),
      button(last ? 'Wynik końcowy ➜' : 'Następny dzień ➜', 'btn-primary btn-big', () => { state.prevLoop = value; nextDay(); }),
    );
    const main = el('div', 'end-main');
    view.shop = el('div', 'end-shop');
    main.append(outcome(), view.shop);
    root.append(side, main);
    render();
    if (!state.seen.network) { state.seen.network = true; emit('say', { text: TEXTS.hints.network, mood: 'neutral' }); }
  },
  unmount() {
    view?.timer.clear();
    view = null;
  },
};

// Koniec dnia: stracone vs. w obiegu, sieć punktów, warsztat, misja
import { CONFIG } from '../data/config.js';
import { TEXTS } from '../data/texts.js';
import { PRODUCTS } from '../data/items.js';
import { state, cityLoop, buildPoint, buyUpgrade, settleScenario } from '../core/state.js';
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
    column('column-lost', TEXTS.dayEnd.lostTitle, day.lost, [
      asset('city', 'ewaste_bin', '♻️', 'Pojemnik na zużyty sprzęt', 'column-img'),
      el('p', '', day.lost ? TEXTS.dayEnd.lostSome : TEXTS.dayEnd.lostNone),
    ]),
    column('column-loop', '♻️ Wróciło do obiegu', day.returned, [
      el('p', '', `${day.kg.toFixed(1)} kg · zdemontowane: ${day.dismantled} · baterie przetworzone: ${day.batteries}`),
      products,
    ]),
  );
  return wrap;
}

function scenarioResult(result) {
  const day = TEXTS.scenario.days[result.index];
  const status = result.done ? `${TEXTS.scenario.done} +${CONFIG.SCENARIO_BONUS} ⭐` : TEXTS.scenario.missed;
  const box = el('div', `card scenario-result ${result.done ? 'done' : ''}`);
  box.append(el('strong', '', `${day.title} – ${status}`), el('span', '', `${Math.min(result.value, result.target)}/${result.target}`));
  return box;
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
    row.append(shopCard({
      icon: ICONS[id], ...TEXTS.network[id], effect: 'Punkt zbiórki na mapie',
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
    el('h3', '', 'Warsztat pojazdu zbiórki'), workshop(),
    mission(),
  );
}

export default {
  id: 'koniecDnia',
  type: 'screen',
  mount(root) {
    view = { timer: timers() };
    const result = settleScenario();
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
    main.append(scenarioResult(result), outcome(), view.shop);
    root.append(side, main);
    render();
    if (!state.seen.network) { state.seen.network = true; emit('say', { text: TEXTS.hints.network, mood: 'neutral' }); }
  },
  unmount() {
    view?.timer.clear();
    view = null;
  },
};

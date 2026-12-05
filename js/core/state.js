// Stan gry i funkcje pomocnicze – każda zmiana emituje 'state:changed'
import { emit } from './events.js';
import { CONFIG } from '../data/config.js';
import { getItem, MATERIALS } from '../data/items.js';

const emptyDayStats = () => ({ returned: 0, lost: 0, dismantled: 0, batteries: 0, kg: 0, products: {} });
const noMaterials = () => Object.fromEntries(Object.keys(MATERIALS).map((id) => [id, 0]));

const initialState = () => ({
  day: 1,
  timeLeft: 0,
  points: 0,
  earned: 0,                // punkty zdobyte łącznie (do rankingu)
  goals: {},                // dzień -> czy cel scenariusza osiągnięty
  discovered: {},           // id sprzętu -> odkryty w katalogu
  cargo: [],
  depot: [],                // sprzęt rozładowany na zakładzie, czeka na demontaż
  batteries: [],            // baterie – osobny pojemnik i osobny transport
  recovered: noMaterials(), // łącznie, bez wydawania
  built: {},                // id budowli -> dzień zbudowania
  materials: noMaterials(),
  batteriesDone: 0,         // baterie przetworzone w specjalnym zakładzie
  returned: 0,
  lost: 0,
  recoveredKg: 0,
  network: { pszok: true, school: false, shop: false },
  missionsAccepted: [],
  dayStats: emptyDayStats(),
  // runda 2
  upgrades: { capacity: 0, engine: 0, scanner: 0 },
  streak: 0,
  event: null,              // id wydarzenia dnia
  usedEvents: [],
  missionsOffered: {},      // dzień -> id misji
  prevLoop: 0,
  seen: {},                 // jednorazowe podpowiedzi
  classCode: '',
});

export const state = initialState();

const changed = (key, extra = {}) => emit('state:changed', { key, ...extra });

export function addPoints(n, reason) {
  const before = state.points;
  state.points = Math.max(0, state.points + n);
  if (n > 0) state.earned += n;
  changed('points', { delta: state.points - before, reason });
}

export const streakMultiplier = (streak = state.streak) =>
  CONFIG.STREAK.find((s) => streak >= s.min)?.mult ?? 1;

// Dobra decyzja przedłuża serię i dostaje mnożnik, pomyłka zeruje serię
export function scoreDecision(good, points, reason) {
  const before = streakMultiplier();
  state.streak = good ? state.streak + 1 : 0;
  const mult = streakMultiplier();
  changed('streak', { levelUp: mult > before ? mult : null });
  addPoints(good ? Math.round(points * mult) : points, reason);
}

export const cargoCapacity = () =>
  CONFIG.CARGO_CAPACITY + CONFIG.UPGRADES.capacity.bonus * state.upgrades.capacity
  + ('trailer' in state.built ? CONFIG.TRAILER_EXTRA : 0);

export const isBattery = (instance) => CONFIG.BATTERY_IDS.includes(instance.id);

export function addCargo(instance) {
  if (isBattery(instance) || state.cargo.length < cargoCapacity()) state.discovered[instance.id] = true;
  if (isBattery(instance)) { state.batteries.push(instance); changed('cargo'); return true; }
  if (state.cargo.length >= cargoCapacity()) return false;
  state.cargo.push(instance);
  changed('cargo');
  return true;
}

export function takeCargo() {
  const items = state.cargo.splice(0);
  changed('cargo');
  return items;
}

export function depositCargo() {
  const items = takeCargo();
  state.depot.push(...items);
  return items.length;
}

export const takeDepot = () => state.depot.splice(0);

export const hasBuilt = (id) => id in state.built;
// bateria do busa działa tylko następnego dnia, resztę budujemy raz
export const busBoosted = () => state.built.busBattery === state.day - 1;
export const isBuildDone = (id) => (CONFIG.DAILY_RECIPES.includes(id) ? state.built[id] === state.day : hasBuilt(id));
export const canAfford = (id) => Object.entries(CONFIG.RECIPES[id]).every(([m, n]) => state.materials[m] >= n);

export function buildRecipe(id) {
  if (isBuildDone(id) || !canAfford(id)) return false;
  for (const [m, n] of Object.entries(CONFIG.RECIPES[id])) state.materials[m] -= n;
  state.built[id] = state.day;
  changed('materials');
  if (CONFIG.RECIPE_POINTS[id]) addPoints(CONFIG.RECIPE_POINTS[id], 'recipe');
  return true;
}

export const batteryPoints = () => CONFIG.POINTS.batteryOk + (hasBuilt('batteryBox') ? CONFIG.BATTERY_BOX_BONUS : 0);

export function recordLost(count) {
  state.lost += count;
  state.dayStats.lost += count;
  changed('loop');
}

export function recordReturned(instance, how, products = []) {
  const kg = getItem(instance.id)?.weightKg ?? 0;
  state.returned += 1;
  state.recoveredKg += kg;
  const day = state.dayStats;
  day.returned += 1;
  day.kg += kg;
  if (how === 'dismantle') day.dismantled += 1;
  for (const p of products) day.products[p] = (day.products[p] || 0) + 1;
  changed('loop');
}

export function addMaterial(id) {
  state.materials[id] += 1;
  state.recovered[id] += 1;
  changed('materials');
}

// bateria wyjęta w demontażu czeka na transport do zakładu recyklingu baterii
export function addBattery(itemId, chem) {
  state.batteries.push({ ...newInstance(itemId, 0), chem, part: true });
  changed('cargo');
}

export function recordBattery(instance) {
  state.batteriesDone += 1;
  state.dayStats.batteries += 1;
  if (!instance.part) recordReturned(instance, 'battery');   // wyjęte ze sprzętu policzyliśmy razem z nim
  changed('batteries');
}

export function buildPoint(id) {
  const cost = CONFIG.NETWORK[id].cost;
  if (state.network[id] || state.points < cost) return false;
  addPoints(-cost, 'build');
  state.network[id] = true;
  changed('network');
  emit('network:built', { id });
  return true;
}

export function buyUpgrade(id) {
  const up = CONFIG.UPGRADES[id];
  if (state.upgrades[id] >= up.max || state.points < up.cost) return false;
  addPoints(-up.cost, 'upgrade');
  state.upgrades[id] += 1;
  changed('upgrades');
  return true;
}

// cel scenariusza: liczony raz, na koniec dnia
export function settleScenario() {
  const index = Math.min(state.day, CONFIG.SCENARIO_GOALS.length) - 1;
  const built = Object.values(state.built).filter((day) => day === state.day).length;
  const value = [state.dayStats.returned, state.dayStats.dismantled, built][index];
  const target = CONFIG.SCENARIO_GOALS[index];
  if (!(state.day in state.goals)) {
    state.goals[state.day] = value >= target;
    if (state.goals[state.day]) addPoints(CONFIG.SCENARIO_BONUS, 'scenario');
  }
  return { index, value, target, done: state.goals[state.day] };
}

export const cityLoop = () => Math.round((100 * state.returned) / Math.max(1, state.returned + state.lost));

let uid = 0;
export const newInstance = (itemId, condition) => ({ uid: ++uid, id: itemId, condition });

export function resetDay() {
  state.dayStats = emptyDayStats();
  state.timeLeft = CONFIG.DAY_SECONDS;
  state.cargo = [];
  state.depot = [];
  state.batteries = [];
  state.event = null;
  changed('day');
}

export function resetGame() {
  const { classCode } = state;
  Object.assign(state, initialState(), { classCode });
  changed('reset');
}

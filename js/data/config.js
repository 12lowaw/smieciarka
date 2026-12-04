// Balans gry – wszystkie liczby w jednym miejscu
const params = typeof location !== 'undefined' ? new URLSearchParams(location.search) : new URLSearchParams();

export const CONFIG = {
  DAYS: 3,
  DAY_SECONDS: params.get('szybko') === '1' ? 30 : 150,
  CARGO_CAPACITY: 6,
  BIN_PICK_SECONDS: 10,
  DECAY_PER_SEC: 0.8,              // spadek stanu sprzętu w koszu na sekundę
  REPAIR_MIN_CONDITION: 60,
  HINT_DAYS: 1,                    // do którego dnia znak kosza widać od razu
  IMG_EXT: 'svg',                  // 'svg' albo 'png' – drugie rozszerzenie i tak jest próbowane

  BUS_TILE_SECONDS: 0.16,
  TRUCK_TILE_SECONDS_BY_DAY: [0.85, 0.75, 0.65],
  TRUCK_EMPTY_SECONDS: [1.5, 2.5],
  TRUCK_DETOUR_CHANCE: 0.3,
  TRUCK_CROSSING_CHANCE: 0.1,
  TRUCK_CROSSING_SECONDS: 0.6,
  TRUCK_IGNORE_FRESH_SECONDS: 12,
  TRUCK_BIG_LOAD: 3,               // od tylu elektroodpadów Volta ostrzega
  TRUCK_WARN_COOLDOWN: 20,

  BIN_REFILL_SECONDS: [18, 35],
  BIN_EWASTE_BASE: 2,
  BIN_EWASTE_PER_DAY: 1,
  BIN_TRASH: 4,
  BIN_START_CONDITION: [90, 100],
  RARITY_WEIGHT: { common: 3, rare: 1 },

  POINTS: {
    pickEwaste: 10, pickTrash: -5, repair: 30, dataNotWiped: -15, materialOk: 5, materialWrong: -3,
    hazardOk: 15, hazardWrong: -10, wipeWrong: -5, wipeBonus: 20,
  },
  STREAK: [ { min: 10, mult: 2 }, { min: 5, mult: 1.5 } ],   // od najwyższego progu

  NETWORK: {
    pszok:  { cost: 0,   itemsPerDay: 2, binReduce: 0 },
    school: { cost: 150, itemsPerDay: 3, binReduce: 1 },
    shop:   { cost: 250, itemsPerDay: 4, binReduce: 1 },
  },
  NETWORK_CONDITION: [85, 100],

  UPGRADES: {
    capacity: { title: 'Większa paka', desc: '+2 miejsca w busie', cost: 100, max: 2, bonus: 2 },
    engine:   { title: 'Mocniejszy silnik', desc: 'Bus jedzie 15% szybciej', cost: 120, max: 1, factor: 0.85 },
    scanner:  { title: 'Skaner tabliczek', desc: 'Znak kosza widoczny bez najeżdżania', cost: 80, max: 1 },
  },

  EVENTS: [
    { id: 'wystawka', emoji: '⭐', title: 'Wystawka na osiedlu', desc: 'Jeden kosz jest pełen sprzętu – kto pierwszy, ten lepszy!' },
    { id: 'remont',   emoji: '🚧', title: 'Remont drogi', desc: 'Jeden odcinek jest zamknięty – szukaj objazdu.' },
    { id: 'deszcz',   emoji: '🌧️', title: 'Ulewa', desc: 'Sprzęt w koszach niszczy się dwa razy szybciej.' },
    { id: 'zbiorka',  emoji: '🏫', title: 'Zbiórka w szkole', desc: 'Uczniowie przynoszą sprzęt – szkoła daje dziś podwójnie.' },
  ],
  EVENT_CARD_SECONDS: 3,
  WYSTAWKA_ITEMS: 6,
  REMONT_TILES: 3,
  RAIN_DECAY_FACTOR: 2,
  ZBIORKA_FACTOR: 2,

  // koszty budowli w fabryce
  RECIPES: {
    lamp:       { glass: 2, copper: 1 },
    busBattery: { lithium: 2, cobalt: 1 },
    bench:      { plastic: 4 },
    batteryBox: { plastic: 2, copper: 1 },
    sensor:     { copper: 2, gold: 1 },
    blocks:     { plastic: 3 },
  },
  BUS_BATTERY_FACTOR: 0.85,        // bus szybszy przez dzień po zbudowaniu
  LAMP_NIGHT_FACTOR: 0.45,         // latarnia rozjaśnia wieczór
  BENCH_EXTRA_ITEMS: 1,
  BATTERY_BOX_BONUS: 5,
  BLOCKS_POINTS: 40,
  TRANSPORT_SECONDS: 5,

  RESIDENT_EVERY_SECONDS: [8, 12],
  RESIDENT_MAX: 4,
  RECORDS_KEY: 'elektrobus-wyniki',
  RECORDS_TOP: 10,
};

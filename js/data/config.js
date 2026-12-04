// Balans gry – wszystkie liczby w jednym miejscu
const params = typeof location !== 'undefined' ? new URLSearchParams(location.search) : new URLSearchParams();

export const CONFIG = {
  DAYS: 3,
  DEMO: params.has('demo'),          // tryb pokazowy: przeklikiwanie etapów
  DAY_SECONDS: params.get('szybko') === '1' ? 30 : 150,
  CARGO_CAPACITY: 8,
  // punkty zbiórki na mapie: ile sprzętu na start i maksimum przed przepełnieniem
  SPOTS: {
    ebin:    { start: 3, max: 6 },
    battery: { start: 3, max: 6 },
    pszok:   { start: 5, max: 8 },
    school:  { start: 3, max: 6 },
    shop:    { start: 4, max: 7 },
  },
  SPOT_ADD_SECONDS: [18, 30],
  SENSOR_SLOW_FACTOR: 1.5,         // czujnik: punkty przepełniają się wolniej
  BATTERY_IDS: ['bateria', 'powerbank', 'bateria_guzikowa', 'spuchnieta_bateria'],
  BIN_PICK_SECONDS: 10,
  DECAY_PER_SEC: 0.8,              // spadek stanu sprzętu w koszu na sekundę
  REPAIR_MIN_CONDITION: 60,
  HINT_DAYS: 1,                    // do którego dnia znak kosza widać od razu
  SFX_FILES: [],                   // nazwy dźwięków, które są w assets/sfx jako mp3 (np. 'pick')
  START_BG: false,                 // true, gdy dodacie assets/img/start-bg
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
    hazardOk: 15, hazardWrong: -10, toRecycle: 5, wipeWrong: -5, wipeBonus: 20,
  },
  STREAK: [ { min: 10, mult: 2 }, { min: 5, mult: 1.5 } ],   // od najwyższego progu

  NETWORK: {
    pszok:  { cost: 0 },
    school: { cost: 150 },
    shop:   { cost: 250 },
  },
  NETWORK_CONDITION: [85, 100],

  UPGRADES: {
    capacity: { title: 'Większa paka', desc: '+2 miejsca w pojeździe', cost: 100, max: 2, bonus: 2 },
    engine:   { title: 'Mocniejszy silnik', desc: 'Pojazd jedzie 15% szybciej', cost: 120, max: 1, factor: 0.85 },
  },

  EVENTS: [
    { id: 'wystawka', emoji: '⭐', title: 'Wystawka na osiedlu', desc: 'Jeden pojemnik jest wypchany sprzętem. Zabierz go, zanim się przepełni!' },
    { id: 'remont',   emoji: '🚧', title: 'Remont drogi', desc: 'Jeden odcinek jest zamknięty – szukaj objazdu.' },
    { id: 'deszcz',   emoji: '🌧️', title: 'Ulewa', desc: 'Sprzęt w punktach niszczy się dwa razy szybciej.' },
    { id: 'zbiorka',  emoji: '🏫', title: 'Zbiórka w szkole', desc: 'Uczniowie przynoszą dziś do szkoły dwa razy więcej sprzętu.' },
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
  QUIZ_POINTS: 20,
  SCENARIO_BONUS: 60,
  SCENARIO_GOALS: [8, 3, 1],       // dzień 1: oddane sztuki, 2: demontaże, 3: budowle

  RESIDENT_EVERY_SECONDS: [8, 12],
  RESIDENT_MAX: 4,
  RECORDS_KEY: 'elektrobus-wyniki',
  RECORDS_TOP: 10,
};

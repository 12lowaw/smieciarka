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
  BIN_PICK_SECONDS: params.has('demo') ? 60 : 10,   // w demo jest czas na czytanie
  DECAY_PER_SEC: 0.8,              // spadek stanu sprzętu w koszu na sekundę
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

  POINTS: { pickEwaste: 10, pickTrash: -5, materialOk: 5, materialWrong: -3, stepOk: 5, batteryOk: 15 },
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
    { id: 'zbiorka',  emoji: '🏫', title: 'Zbiórka w szkole', desc: 'Uczniowie przynoszą dziś do szkoły dwa razy więcej sprzętu.' },
  ],
  EVENT_CARD_SECONDS: 3,
  WYSTAWKA_ITEMS: 6,
  REMONT_TILES: 3,
  RAIN_DECAY_FACTOR: 2,
  ZBIORKA_FACTOR: 2,

  // koszty budowli w fabryce
  RECIPES: {
    lamp:       { steel: 2, glass: 1, copper: 1 },
    busBattery: { lithium: 1, cobalt: 1, nickel: 1 },
    bench:      { steel: 1, plastic: 3 },
    batteryBox: { steel: 1, plastic: 2 },
    sensor:     { copper: 1, gold: 1, silver: 1 },
    blocks:     { plastic: 3 },
    wires:      { copper: 3, plastic: 1 },
    pots:       { plastic: 2 },
    mosaic:     { glass: 3 },
    bigBin:     { steel: 3, plastic: 1 },
    trailer:    { steel: 2, aluminium: 2 },
    schoolPc:   { gold: 1, silver: 1, copper: 2, aluminium: 1, plastic: 2, lithium: 1 },
    bikeRack:   { steel: 3, zinc: 1 },
    bikeFrame:  { aluminium: 4 },
    tools:      { steel: 2, manganese: 1 },
  },
  // te receptury można powtarzać co noc; punkty za zbudowanie
  DAILY_RECIPES: ['busBattery', 'blocks', 'wires', 'pots', 'mosaic', 'bikeRack', 'bikeFrame', 'tools'],
  RECIPE_POINTS: { blocks: 40, wires: 50, pots: 25, mosaic: 40, schoolPc: 150, bikeRack: 55, bikeFrame: 60, tools: 45 },
  BIG_BIN_EXTRA: 2,                // większe pojemniki: tyle sztuk więcej przed przepełnieniem
  TRAILER_EXTRA: 2,                // przyczepka: tyle miejsc więcej
  BADGES: { metals: 15, batteries: 10, builds: 4, catalog: 20 },
  BUS_BATTERY_FACTOR: 0.85,        // bus szybszy przez dzień po zbudowaniu
  LAMP_NIGHT_FACTOR: 0.45,         // latarnia rozjaśnia wieczór
  BENCH_EXTRA_ITEMS: 1,
  BATTERY_BOX_BONUS: 5,
  TRANSPORT_SECONDS: 5,
  QUIZ_POINTS: 20,
  SCENARIO_BONUS: 60,
  SCENARIO_GOALS: [8, 3, 1],       // dzień 1: oddane sztuki, 2: demontaże, 3: budowle

  RESIDENT_EVERY_SECONDS: [8, 12],
  RESIDENT_MAX: 4,
  RECORDS_KEY: 'elektrobus-wyniki',
  RECORDS_TOP: 10,
};

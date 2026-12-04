// Jak zakład przetwarza sprzęt (uproszczony model procesu).
// Najpierw demontaż: elementy, które trzeba usunąć przed rozdrabnianiem (zał. VII dyrektywy 2012/19/UE),
// potem rozdrabnianie i separacja frakcji. Nazwy i opisy są w texts.js (TEXTS.process).

// dokąd trafia wyjęty element
export const PART_TARGET = { battery: 'batteryPlant', pcb: 'smelter', lcd: 'screenLine', cable: 'cableLine', capacitor: 'capacitorPlant' };

// co odzyskuje wyspecjalizowana instalacja (płytki: zależnie od urządzenia, pole pcb niżej)
export const PART_YIELD = { battery: [], lcd: ['glass'], cable: ['copper', 'plastic'], capacitor: [] };

// który separator wyciąga którą frakcję
export const FRACTION_TARGET = { steel: 'magnet', aluminium: 'eddy', copper: 'eddy', plastic: 'density', glass: 'optical' };

const PRECIOUS = ['copper', 'gold', 'silver'];     // płytki telefonów i komputerów
const SIMPLE = ['copper', 'silver'];               // proste płytki

const d = (parts, fractions, pcb) => ({ parts, fractions, pcb });

export const DEVICES = {
  smartfon: d(['battery', 'pcb'], ['aluminium', 'glass', 'plastic'], PRECIOUS),
  laptop: d(['battery', 'pcb', 'lcd'], ['aluminium', 'steel', 'copper', 'plastic'], PRECIOUS),
  tablet: d(['battery', 'pcb', 'lcd'], ['aluminium', 'plastic'], PRECIOUS),
  smartwatch: d(['battery'], ['steel', 'glass', 'plastic']),
  konsola: d(['battery', 'pcb'], ['copper', 'plastic'], PRECIOUS),
  sluchawki: d(['battery'], ['copper', 'plastic']),
  pilot: d(['battery', 'pcb'], ['plastic'], SIMPLE),
  zabawka: d(['battery'], ['steel', 'copper', 'plastic']),
  myszka: d(['cable'], ['copper', 'plastic']),
  suszarka: d(['cable'], ['steel', 'copper', 'plastic']),
  czajnik: d(['cable'], ['steel', 'copper', 'plastic']),
  toster: d(['cable'], ['steel', 'copper', 'plastic']),
  ladowarka: d(['cable'], ['steel', 'copper', 'plastic']),
  kable: d(['cable'], []),
  zarowka_led: d([], ['aluminium', 'copper', 'glass', 'plastic']),
  pendrive: d([], ['steel', 'copper', 'plastic']),
  dysk_zewnetrzny: d(['pcb'], ['steel', 'aluminium', 'plastic'], PRECIOUS),
  aparat_cyfrowy: d(['battery', 'pcb'], ['aluminium', 'glass', 'plastic'], PRECIOUS),
  czytnik_ebookow: d(['battery', 'pcb'], ['aluminium', 'plastic'], PRECIOUS),
  router: d(['cable', 'pcb'], ['plastic'], PRECIOUS),
  pad_do_gier: d(['battery', 'pcb'], ['plastic'], SIMPLE),
  klawiatura: d(['cable', 'pcb'], ['steel', 'plastic'], SIMPLE),
  glosnik_bluetooth: d(['battery', 'pcb'], ['steel', 'copper', 'plastic'], SIMPLE),
  lampka_biurkowa: d(['cable'], ['steel', 'copper', 'plastic']),
  lampki_choinkowe: d(['cable'], ['copper', 'glass', 'plastic']),
  golarka: d(['battery'], ['steel', 'copper', 'plastic']),
  szczoteczka_elektryczna: d(['battery'], ['steel', 'copper', 'plastic']),
  budzik: d(['battery'], ['steel', 'glass', 'plastic']),
  kalkulator: d(['battery', 'pcb'], ['plastic'], SIMPLE),
  latarka: d(['battery'], ['aluminium', 'glass', 'plastic']),
  kabel_hdmi: d(['cable'], []),
  mikser: d(['cable', 'capacitor'], ['steel', 'aluminium', 'copper', 'plastic']),
  radio: d(['cable', 'pcb', 'capacitor'], ['steel', 'aluminium', 'plastic'], SIMPLE),
};

// lampy wyładowcze zawierają rtęć: osobna instalacja, kroki w stałej kolejności
export const LAMP_IDS = ['swietlowka', 'swietlowka_liniowa'];
export const LAMP_YIELD = ['aluminium', 'glass'];

// rodzaj chemiczny ogniwa: dla baterii ze zbiórki i dla wyjętych ze sprzętu
export const CHEMISTRY = {
  bateria: 'alkaline', powerbank: 'liion', spuchnieta_bateria: 'liion', bateria_guzikowa: 'button',
  pilot: 'alkaline', zabawka: 'alkaline', budzik: 'alkaline', latarka: 'alkaline', kalkulator: 'button',
};
export const chemistryOf = (id) => CHEMISTRY[id] || 'liion';

export const CHEMISTRY_YIELD = {
  liion: ['lithium', 'cobalt', 'nickel', 'copper', 'aluminium'],
  alkaline: ['steel', 'zinc', 'manganese'],
  button: ['steel', 'manganese', 'lithium'],
};

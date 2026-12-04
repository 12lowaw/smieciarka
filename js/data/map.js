// Układ mapy 14 × 9
export const MAP = [
  '###T###T###T##',
  '#....B...S..G#',
  '#.###.TT#.##.#',
  'TB###.WT#.##BT',
  '#............#',
  '#.T##.###B##.#',
  '#.###.#T#.##.#',
  'PE.B...K..B..#',
  '##T######T###T',
];

export const LEGEND = {
  '.': 'road', '#': 'building', T: 'grass', W: 'pond',
  B: 'bin', P: 'pszok', S: 'school', K: 'shop', E: 'busStart', G: 'garage',
};

export const PASSABLE = '.BPSKEG';

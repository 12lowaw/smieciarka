// Układ mapy 14 × 9
export const MAP = [
  '###T###T###T##',
  '#....B...S..G#',
  '#.###.TT#.##.#',
  'TB###.WT#.##PT',
  '#......B.....#',
  '#.T##.###A##.#',
  '#.###.#T#.##.#',
  'PE.A...K..B..#',
  '##T######T###T',
];

export const LEGEND = {
  '.': 'road', '#': 'building', T: 'grass', W: 'pond',
  B: 'bin', A: 'batteryBin', P: 'pszok', S: 'school', K: 'shop', E: 'busStart', G: 'garage',
};

export const PASSABLE = '.BAPSKEG';

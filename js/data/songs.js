// Własne utwory do gry. Takt = 8 ósemek: nazwa nuty, „-” przedłuża poprzednią, „.” to pauza.
// style: bass i drums wybierają wzór z js/core/music.js

export const SONGS = {
  menu: {
    bpm: 108, bass: 'bounce', drums: 'light', arp: false, lead: 'square',
    chords: ['C', 'G', 'Am', 'F', 'C', 'G', 'F', 'G', 'Am', 'Em', 'F', 'C', 'Dm', 'F', 'G', 'G'],
    melody: [
      'E5 - G5 E5 C5 - D5 E5', 'D5 - - B4 G4 - . .', 'C5 - E5 C5 A4 - B4 C5', 'A4 - - C5 F5 - E5 D5',
      'E5 - G5 E5 C6 - B5 G5', 'D5 - G5 - B5 - A5 G5', 'A5 - F5 A5 C6 - A5 F5', 'G5 - - - . G4 A4 B4',
      'C5 C5 . E5 A5 - G5 E5', 'G5 - E5 - B4 - . .', 'A4 A4 . C5 F5 - E5 C5', 'E5 - - - G5 - . .',
      'F5 - D5 F5 A5 - F5 D5', 'F5 - A5 - C6 - A5 -', 'G5 - F5 E5 D5 - E5 F5', 'D5 - - - . . . .',
    ],
  },
  city: {
    bpm: 124, bass: 'drive', drums: 'beat', arp: true, lead: 'square',
    chords: ['G', 'D', 'Em', 'C', 'G', 'D', 'C', 'D', 'Em', 'C', 'G', 'D', 'Em', 'C', 'D', 'D'],
    melody: [
      'B4 D5 . G5 - D5 B4 .', 'A4 D5 . F#5 - E5 D5 .', 'G4 B4 . E5 - D5 B4 G4', 'C5 - E5 - G5 E5 D5 C5',
      'B4 D5 . G5 - A5 B5 .', 'A5 - F#5 D5 - . F#5 A5', 'G5 - E5 C5 - E5 G5 E5', 'F#5 - - - D5 - . .',
      'E5 . E5 G5 B5 - G5 E5', 'E5 . E5 G5 C6 - B5 G5', 'D5 . D5 G5 B5 - A5 G5', 'F#5 - A5 - D5 - . .',
      'B5 - A5 G5 E5 - G5 -', 'A5 - G5 E5 C5 - E5 -', 'D5 E5 F#5 G5 A5 - F#5 -', 'D6 - - - . . . .',
    ],
  },
  work: {
    bpm: 100, bass: 'groove', drums: 'machine', arp: false, lead: 'triangle',
    chords: ['Am', 'Am', 'F', 'G', 'Am', 'Am', 'F', 'E', 'C', 'G', 'Dm', 'Am', 'C', 'G', 'F', 'E'],
    melody: [
      'A4 . C5 . E5 - . D5', 'C5 . A4 . . . . .', 'F4 . A4 . C5 - . A4', 'B4 - D5 - G4 . . .',
      'A4 . C5 . E5 - G5 E5', 'A5 - E5 - . . C5 D5', 'C5 - A4 - F4 - A4 C5', 'B4 - - - G#4 - . .',
      'E5 - - G5 - E5 C5 -', 'D5 - - G5 - D5 B4 -', 'F5 - - A5 - F5 D5 -', 'E5 - C5 - A4 - . .',
      'G5 . E5 . C5 . E5 .', 'D5 . B4 . G4 . B4 .', 'A4 - C5 - F5 - E5 D5', 'E5 - - - . . . .',
    ],
  },
  night: {
    bpm: 76, bass: 'long', drums: 'none', arp: true, lead: 'triangle',
    chords: ['Fmaj7', 'Em7', 'Dm7', 'Cmaj7', 'Fmaj7', 'Em7', 'Dm7', 'G'],
    melody: [
      'A5 - - - E5 - C5 -', 'G5 - - - D5 - B4 -', 'F5 - - - C5 - A4 -', 'E5 - - - - - . .',
      'C6 - - - A5 - E5 -', 'B5 - - - G5 - D5 -', 'A5 - - F5 - - D5 -', 'G5 - - - - - . .',
    ],
  },
  final: {
    bpm: 116, bass: 'bounce', drums: 'beat', arp: true, lead: 'square',
    chords: ['D', 'A', 'Bm', 'G', 'D', 'A', 'G', 'A'],
    melody: [
      'D5 - F#5 - A5 - - D6', 'C#6 - A5 - E5 - . .', 'B5 - F#5 - D5 - F#5 B5', 'B5 - A5 G5 D5 - . .',
      'F#5 F#5 . F#5 A5 - D6 -', 'E6 - C#6 - A5 - . .', 'G5 A5 B5 D6 B5 - G5 -', 'A5 - - - C#6 - E6 -',
    ],
  },
};

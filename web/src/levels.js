/**
 * The five intensity levels. Every scene and the music read from this table.
 *  count   how many animals share the screen
 *  speed   general speed multiplier
 *  bold    0..1 how often animals do something sudden (dart, take off, hide)
 *  bpm     tempo of the background music
 */
export const LEVELS = [
  { id: 1, count: 0.3, speed: 0.42, bold: 0.06, bpm: 50 },
  { id: 2, count: 0.5, speed: 0.68, bold: 0.2, bpm: 66 },
  { id: 3, count: 0.7, speed: 1.0, bold: 0.42, bpm: 84 },
  { id: 4, count: 0.85, speed: 1.4, bold: 0.7, bpm: 108 },
  { id: 5, count: 1.0, speed: 1.95, bold: 1.0, bpm: 132 },
];
export const level = (n) => LEVELS[Math.min(5, Math.max(1, n | 0)) - 1];

import { Garden } from './garden.js';
import { Reef } from './reef.js';
import { Laser } from './laser.js';
import { Mice } from './mice.js';
import { Pond } from './pond.js';
import { Meadow } from './meadow.js';
import { Crawlers } from './crawlers.js';
import { Toys } from './toys.js';
import { Fireflies } from './fireflies.js';
import { Cinema } from './cinema.js';

/** Order on the home screen. `music` selects the arrangement in audio.js. */
export const SCENES = [
  { id: 'garden', cls: Garden }, { id: 'reef', cls: Reef }, { id: 'laser', cls: Laser }, { id: 'mice', cls: Mice }, { id: 'pond', cls: Pond },
  { id: 'meadow', cls: Meadow }, { id: 'crawlers', cls: Crawlers }, { id: 'toys', cls: Toys }, { id: 'fireflies', cls: Fireflies }, { id: 'cinema', cls: Cinema },
];

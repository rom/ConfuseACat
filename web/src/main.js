import { Stage } from './stage.js';
import { Garden } from './scenes/garden.js';
import { Reef } from './scenes/reef.js';
const a = { sfx() {}, call() {} };
const st = new Stage(document.getElementById('stage'), a); st.manual = true; window.st = st; window.S = { Garden, Reef };

import { Stage } from './stage.js';
import { SCENES } from './scenes/index.js';
const a = { sfx() {}, call() {} };
const st = new Stage(document.getElementById('stage'), a); st.manual = true; window.st = st; window.S = Object.fromEntries(SCENES.map((s) => [s.id, s.cls]));

// Exposes the stage to the screenshot script. Not part of the shipped app.
import { Stage } from '../../web/src/stage.js';
import { SCENES } from '../../web/src/scenes/index.js';
const st = new Stage(document.getElementById('stage'), { sfx() {}, call() {} }); st.manual = true; window.st = st; window.S = Object.fromEntries(SCENES.map((s) => [s.id, s.cls]));

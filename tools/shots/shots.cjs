// Renders scenes to PNG without a GPU: node shots.cjs scene:level:seconds:WxH:out.png[:x,y,t] ...
const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path');
const web = path.join(__dirname, '../../web'), root = path.join(web, 'static'), esbuild = require(path.join(web, 'node_modules/esbuild'));
const T = { '.js': 'text/javascript', '.json': 'application/json', '.webp': 'image/webp', '.glb': 'model/gltf-binary', '.mp4': 'video/mp4', '.webm': 'video/webm', '.jpg': 'image/jpeg' };
const js = esbuild.buildSync({ entryPoints: [path.join(__dirname, 'harness.js')], bundle: true, format: 'esm', write: false, nodePaths: [path.join(web, 'node_modules')] }).outputFiles[0].text;
const page0 = '<!doctype html><style>body{margin:0}canvas{position:fixed;inset:0;width:100%;height:100%}</style><canvas id=stage></canvas><script type=module src=/h.js></script>';
(async () => {
  const s = http.createServer((q, r) => { const u = decodeURI(q.url.split('?')[0]); if (u === '/') return r.writeHead(200, { 'content-type': 'text/html' }).end(page0); if (u === '/h.js') return r.writeHead(200, { 'content-type': T['.js'] }).end(js); const f = path.join(root, u); fs.readFile(f, (e, b) => { r.writeHead(e ? 404 : 200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); r.end(b); }); }).listen(0, '127.0.0.1');
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  await Promise.all(process.argv.slice(2).map(async (j) => {
    const [sc, lv, secs, wh, out, pk] = j.split(':'), [w, h] = wh.split('x').map(Number), p = await b.newPage({ viewport: { width: w, height: h } });
    p.on('console', (m) => { const x = m.text(); if (!/GPU stall|GL Driver|404/.test(x)) console.log(sc, m.type(), x.slice(0, 800)); }); p.on('pageerror', (e) => console.log(sc, 'ERR', e.stack.slice(0, 800)));
    await p.goto(`http://127.0.0.1:${s.address().port}/`);
    await p.evaluate(async ([sc, lv, secs, pk]) => {
      const st = window.st; st.quality = 'ultra'; st.levelN = +lv; await st.load(S[sc]); const s = st.current, n = Math.round(secs * 30);
      for (let i = 0; i < n; i++) { s.time += 1 / 30; st.time += 1 / 30; s.update(1 / 30, s.time); s.sim?.(st.renderer); if (pk) { const [x, y, t] = pk.split(',').map(Number); if (Math.abs(s.time - t) < 0.017) st.paw(x, y, true); } }
      if (sc === 'cinema') { await new Promise((r) => setTimeout(r, 1500)); } st.step(1 / 30);
    }, [sc, lv, secs, pk]);
    for (let i = 0; i < (process.env.CLIP_FRAMES | 0); i++) { await p.evaluate((k) => { const st = window.st; if (k % 24 === 12) { const s = st.current, c = (s.fish || s.flock || s.mice || [])[k % 4], o = c && (c.root || c.m); if (o) { const v = s.ndc(o.position); st.paw((v.x + 1) / 2, (1 - v.y) / 2, true); } } st.step(1 / 30); st.step(1 / 30); }, i); await p.screenshot({ path: path.join(process.env.CLIP_DIR, `${String(i).padStart(3, '0')}.png`) }); }
    await p.screenshot({ path: out }); console.log(sc, 'ok'); await p.close();
  })); await b.close(); s.close();
})();

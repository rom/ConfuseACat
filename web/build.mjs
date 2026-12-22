// Bundles the client into web/static/. The output is committed so that the Go
// server can be built without Node.
import { build, context } from 'esbuild';
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';

const opts = {
  entryPoints: { app: 'src/main.js', style: 'src/style.css' },
  outdir: 'static', bundle: true, minify: true, format: 'esm', target: ['es2021', 'safari15'],
  legalComments: 'linked', logLevel: 'info', external: ['/flags/*', '/assets/*', '/fonts/*', '/img/*'],
};

const flags = ['gb', 'se', 'no', 'dk', 'fi', 'de', 'fr', 'es', 'it', 'jp'];
mkdirSync('static/flags', { recursive: true });
for (const f of flags) copyFileSync(`node_modules/flag-icons/flags/4x3/${f}.svg`, `static/flags/${f}.svg`);
JSON.parse(readFileSync('static/assets/creatures/creatures.json', 'utf8'));

if (process.argv.includes('--watch')) await (await context(opts)).watch();
else await build(opts);

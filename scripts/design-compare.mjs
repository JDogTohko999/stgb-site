#!/usr/bin/env node
// Build every design variant of one round side by side, screenshot them, and
// write a gallery you can open in a browser.
//
//   npm run design:compare -- <round>            build, screenshot, write gallery
//   npm run design:compare -- <round> --serve    same, then keep every variant live
//
// A round's variants are the remote branches named design/<round>/<variant>.
// Each one is checked out into its own git worktree under .design-review/, so
// your working copy is never touched. Output: .design-review/<round>/index.html
import { execFileSync, spawnSync, spawn } from 'node:child_process';
import { existsSync, mkdirSync, writeFileSync, readFileSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { join, extname, resolve } from 'node:path';

const args = process.argv.slice(2);
const round = args.find((a) => !a.startsWith('--'));
const serve = args.includes('--serve');
if (!round) {
  console.error('Usage: npm run design:compare -- <round> [--serve]');
  process.exit(1);
}

const root = resolve('.');
const out = join(root, '.design-review', round);
mkdirSync(out, { recursive: true });
const git = (...a) => execFileSync('git', a, { cwd: root, encoding: 'utf8' }).trim();

git('fetch', '--prune', 'origin', `+refs/heads/design/${round}/*:refs/remotes/origin/design/${round}/*`);
const branches = git('for-each-ref', '--format=%(refname:short)', `refs/remotes/origin/design/${round}/`)
  .split('\n').filter(Boolean);
if (!branches.length) {
  console.error(`No branches found named design/${round}/<variant> on origin.`);
  process.exit(1);
}

const chrome = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser',
].find((p) => p && existsSync(p));

const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ico': 'image/x-icon' };
function staticServer(dir, port) {
  return new Promise((ok) => {
    const s = createServer((req, res) => {
      let p = join(dir, decodeURIComponent(req.url.split('?')[0]));
      if (existsSync(p) && statSync(p).isDirectory()) p = join(p, 'index.html');
      if (!existsSync(p)) { res.writeHead(404); return res.end('not found'); }
      res.writeHead(200, { 'content-type': types[extname(p)] || 'application/octet-stream' });
      res.end(readFileSync(p));
    }).listen(port, () => ok(s));
  });
}
// Async on purpose: the static server runs in this same process, so a blocking
// spawn would stop it from answering Chrome.
function shoot(url, file, width, height) {
  if (!chrome) return Promise.resolve(false);
  return new Promise((ok) => {
    const p = spawn(chrome, ['--headless=new', '--no-sandbox', '--disable-gpu', '--hide-scrollbars',
      '--virtual-time-budget=5000', `--window-size=${width},${height}`, `--screenshot=${file}`, url], { stdio: 'ignore' });
    const timer = setTimeout(() => p.kill('SIGKILL'), 60000);
    p.on('exit', (code) => { clearTimeout(timer); ok(code === 0 && existsSync(file)); });
  });
}

const results = [];
let port = 4400;
for (const ref of branches) {
  const variant = ref.split('/').pop();
  const dir = join(out, 'src', variant);
  console.log(`\n== ${ref}`);
  if (existsSync(dir)) {
    git('-C', dir, 'checkout', '--detach', '--force', ref);
  } else {
    git('worktree', 'add', '--force', '--detach', dir, ref);
  }
  const sha = git('-C', dir, 'rev-parse', '--short', 'HEAD');
  const subject = git('-C', dir, 'log', '-1', '--format=%s');
  const install = spawnSync('npm', ['ci', '--no-audit', '--no-fund'], { cwd: dir, stdio: 'inherit' });
  const build = install.status === 0 && spawnSync('npm', ['run', 'build'], { cwd: dir, stdio: 'inherit' }).status === 0;
  const entry = { variant, ref, sha, subject, build, port: port++ };
  if (build) {
    entry.server = await staticServer(join(dir, 'dist'), entry.port);
    const url = `http://localhost:${entry.port}/`;
    entry.desktop = (await shoot(url, join(out, `${variant}-desktop.png`), 1280, 4200)) && `${variant}-desktop.png`;
    entry.mobile = (await shoot(url, join(out, `${variant}-mobile.png`), 390, 2400)) && `${variant}-mobile.png`;
  }
  results.push(entry);
}

const card = (r) => `
  <section>
    <h2>${r.variant}</h2>
    <p class="meta"><code>${r.ref}</code> at <code>${r.sha}</code>: ${r.subject.replace(/</g, '&lt;')}</p>
    ${!r.build ? '<p class="err">Build failed. See the terminal output.</p>' : `
    <p><a href="http://localhost:${r.port}/" target="_blank">Open live</a> (only while <code>--serve</code> is running)</p>
    ${r.desktop ? `<a href="${r.desktop}" target="_blank"><img src="${r.desktop}" alt="${r.variant}, desktop"></a>` : '<p class="err">No screenshot (Chrome not found). Use --serve and open live.</p>'}
    ${r.mobile ? `<a href="${r.mobile}" target="_blank"><img class="m" src="${r.mobile}" alt="${r.variant}, mobile"></a>` : ''}`}
  </section>`;
writeFileSync(join(out, 'index.html'), `<!doctype html><meta charset="utf-8">
<title>Design round: ${round}</title>
<style>
  body { font: 15px/1.5 system-ui, sans-serif; margin: 2rem; background: #f4f4f4; color: #222; }
  .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(340px, 1fr)); gap: 2rem; align-items: start; }
  section { background: #fff; padding: 1rem; border: 1px solid #ddd; }
  h2 { margin: 0 0 .3rem; } .meta { color: #666; font-size: 13px; margin: 0 0 .6rem; }
  img { width: 100%; border: 1px solid #ddd; display: block; margin-top: .5rem; }
  img.m { width: 45%; } .err { color: #b00; }
</style>
<h1>Design round: ${round}</h1>
<p>${results.length} variants. Generated ${new Date().toLocaleString()}. Pick one by its name.</p>
<div class="grid">${results.map(card).join('')}</div>`);

console.log(`\nGallery: ${join(out, 'index.html')}`);
for (const r of results) console.log(`  ${r.variant.padEnd(16)} ${r.build ? `http://localhost:${r.port}/` : 'BUILD FAILED'}`);
if (serve) {
  console.log('\nServing every variant. Press Ctrl-C to stop.');
} else {
  for (const r of results) r.server?.close();
}

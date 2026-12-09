// Builds index.html: the whole product as a page and its code beside it (app.js), that runs anywhere a browser runs.
// GitHub Pages, a school's own web server, a USB stick, or double-clicked from a folder (the two files side by side).
// Until the load-speed change of 2026-12-09 (Mikey: "The two files sound good as long as everything can still work offline
// appropriately.") the code sat inside the page. Measured then: the browser spent longer reading 14 MB of code as page text than
// running it, and kept no ready-compiled copy of code inside a page, so every visit paid both. As a file of its own the code is
// compiled while it downloads and, once the offline helper has saved it, kept compiled between visits. dist/index.html stays one
// file, the code inside it, for the claude.ai preview, which publishes one page.
//
// What goes in:
// - React, bundled in, so nothing is fetched from anywhere and locked-down devices work.
// - The app, compiled from dist/edusphere-prototype.jsx to plain JavaScript.
// - A storage layer with the same contract the artifact host uses, so the app code is identical in both places: since pass OA
//   (Mikey's answer to Q135 (a)) on the browser's IndexedDB, with each record moved there from localStorage once
//   (tools/store-shim.mjs, STORE_SCRIPT), and only where the host has not brought its own.
//
// Nothing here talks to a server. The file is the product.
import { readFileSync, writeFileSync, readdirSync, existsSync, realpathSync } from 'node:fs';
import { dirname } from 'node:path';
import { execSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { newestNews, recentNews } from './whats-new.mjs';
import { TOO_OLD_SCRIPT, START_SCRIPT } from './too-old.mjs';
import { STORE_SCRIPT } from './store-shim.mjs';

const G = execSync('npm root -g').toString().trim();
const read = (rel) => readFileSync(`${G}/${rel}`, 'utf8');
// React DOM needs its scheduler package. One build machine keeps it inside react-dom, another keeps every package side by
// side in one shared folder (pass LU, when the build moved), so it is looked for in both places, the way Node itself would
// find it, and the build stops with a plain message if it is in neither.
const SCHEDULER = [G + '/react-dom/node_modules/scheduler', dirname(realpathSync(G + '/react-dom')) + '/scheduler', G + '/scheduler'].find((d) => existsSync(d + '/cjs/scheduler.production.js'));
if (!SCHEDULER) throw new Error('React DOM needs its scheduler package, and it was found neither inside react-dom nor beside it.');
const mods = {
  react: read('react/cjs/react.production.js'),
  'react-dom': read('react-dom/cjs/react-dom.production.js'),
  'react-dom/client': read('react-dom/cjs/react-dom-client.production.js'),
  scheduler: readFileSync(SCHEDULER + '/cjs/scheduler.production.js', 'utf8'),
};
// The app's code is compiled without its comments (2026-12-09, load speed): they stay in src/, where people read them, and the
// download a family waits for is about a sixth smaller (3.5 MB to 2.9 MB compressed when this line was written).
execSync('tsc --allowJs --jsx react --target es2020 --module commonjs --removeComments --outDir tests/e2e/out dist/edusphere-prototype.jsx', { stdio: 'ignore' });
mods.app = readFileSync('tests/e2e/out/edusphere-prototype.js', 'utf8');

// The logo as the browser-tab icon. Built from the same drawing the app uses, squeezed
// into a data address so the page still needs no other file.
// The Wise Human's tab icon (2026-09-25): a gold ring with its gold planet around a bold ivory W on the night green,
// filling the whole square so it reads at 16 pixels. The full logo's fine words would vanish that small. This bold version
// keeps the idea (a green sphere with a gold arc) at a size a tab can show.
const iconSvg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#14231E"/><circle cx="32" cy="32" r="23" fill="none" stroke="#D9A441" stroke-width="4.5"/><path d="M17.5 23 L24.5 42.5 L32 28.5 L39.5 42.5 L46.5 23" fill="none" stroke="#F1EDE3" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="51" cy="44" r="5" fill="#D9A441" stroke="#14231E" stroke-width="2"/></svg>';
const favicon = 'data:image/svg+xml,' + encodeURIComponent(iconSvg);
// The story pictures that exist, so the page shows a placeholder for the rest without asking the server.
// The newest block of docs/WHATS-NEW.md becomes the one-time pop-up educators see after an update. tools/whats-new.mjs
// picks it (the latest date, the higher block on a tie) and tests/site.test.mjs checks the page shows that very block.
const newsDoc = existsSync('docs/WHATS-NEW.md') ? readFileSync('docs/WHATS-NEW.md', 'utf8') : '';
const news = newestNews(newsDoc);
if (news) news.history = recentNews(newsDoc, 6); // the last six updates in full, for the More Details page (pass HL)
const artList = existsSync('art/stories') ? readdirSync('art/stories').filter((f) => f.endsWith('.webp')).map((f) => f.slice(0, -5)) : [];
const audioList = existsSync('audio') ? readdirSync('audio').filter((f) => f.endsWith('.mp3')).map((f) => f.slice(0, -4)) : [];
const coloringList = existsSync('art/coloring') ? readdirSync('art/coloring').filter((f) => f.endsWith('.webp')).map((f) => f.slice(0, -5)) : [];
const mapList = existsSync('art/maps') ? readdirSync('art/maps').filter((f) => f.endsWith('.webp')).map((f) => f.slice(0, -5)) : [];

const wrap = (name, code) => `__def(${JSON.stringify(name)}, function(module, exports, require){${code}\n});`;
// The code file (React and the app, each wrapped as before), with the notice line first. Its address carries a fingerprint of its
// words, so a new build is a new address: a browser never pairs a new page with an old copy of the code, and an unchanged copy
// stays saved. If the file cannot load (offline before it was ever saved, say), the note that the app could not start takes the
// Loading word's place (tools/too-old.mjs), rather than the note that the browser is too old, which is not the cause.
const appCode = '// The Wise Human. Copyright (c) 2026 iECHO, LLC. All rights reserved. Generated by tools/build-site.mjs; never edit by hand.\n'
  + Object.entries(mods).map(([n, c]) => wrap(n, c)).join('\n') + '\n';
const appName = 'app.js?v=' + createHash('sha256').update(appCode, 'utf8').digest('hex').slice(0, 12);
const appTag = `<script src="${appName}" onerror="if (window.__eduCannotStart) window.__eduCannotStart('stopped')"></script>`;
// The note for a browser too old for the app and the guarded start (Q92, pass NG) live in tools/too-old.mjs, read by this build and
// by tests/e2e/too-old.mjs alike, so the page and its test read the same words.
const html = `<!doctype html>
<!-- The Wise Human. Copyright (c) 2026 iECHO, LLC. All rights reserved. Source-available, not open source: reading is allowed, reuse is not. See LICENSE.md. -->
<html lang="en">
<head>
<meta charset="utf-8">
<!-- Content Security Policy (security pass, 2026-09-25): the page may load and talk only to its own site, so nothing
     a student types can leave the device from inside the app, and no outside script, plugin or form can be slipped in.
     The Claude preview copy drops this line, since the preview host frames the page with rules of its own. script-src names file:
     so the page's code file loads where the page is opened from a folder, which some browsers do not count as 'self'; a page
     served from the web can never load a file: address, so it opens nothing there. -->
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'unsafe-inline' file:; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; media-src 'self' data: blob:; connect-src 'self'; worker-src 'self'; manifest-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="description" content="The Wise Human: mastery-based learning from pre-K to college, with nothing leaving the device.">
<title>The Wise Human</title>
<link rel="icon" type="image/svg+xml" href="${favicon}">
<link rel="apple-touch-icon" href="icons/icon-180.png">
<link rel="manifest" href="manifest.webmanifest">
<meta name="theme-color" content="#2F5D4F">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="The Wise Human">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<style>html, body { margin: 0; padding: 0; background: #F5F7F1; }
/* Until the app has loaded, the logo draws itself forward and back. It sits after #root and shows only while #root is empty. */
#edu-boot { display: none; }
#root:empty + #edu-boot { display: flex; justify-content: center; padding: 90px 24px; }
.edu-boot-word { display: flex; gap: 2px; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; font-size: 34px; font-weight: 800; color: #2F5D4F; letter-spacing: 1px; }
.edu-boot-word span { display: inline-block; animation: edu-bob 1.2s ease-in-out infinite; }
.edu-boot-word .edu-boot-dots { color: #C9A227; }
@keyframes edu-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
@media (prefers-reduced-motion: reduce) { .edu-boot-word span { animation: none; } }
/* The note for a browser too old for the app (Q92, pass NG): plain words where the Loading word was, in the same green. */
.edu-too-old { max-width: 34em; margin: 0 auto; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; font-size: 18px; line-height: 1.5; color: #1F3B31; text-align: center; }
.edu-too-old p { margin: 0 0 14px; }
.edu-too-old .edu-too-old-head { font-size: 22px; font-weight: 800; color: #2F5D4F; }
</style>
</head>
<body>
<div id="root"></div>
<div id="edu-boot" aria-hidden="true"><div class="edu-boot-word">${'Loading'.split('').map((ch, i) => `<span style="animation-delay:${(i * 0.12).toFixed(2)}s">${ch}</span>`).join('')}<span class="edu-boot-dots" style="animation-delay:0.9s">...</span></div></div>
<script>${TOO_OLD_SCRIPT}</script>
<script>
window.__eduArt = ${JSON.stringify(artList)};
window.__eduColoringArt = ${JSON.stringify(coloringList)};
window.__eduMapArt = ${JSON.stringify(mapList)};
window.__eduAudio = ${JSON.stringify(audioList)};
window.__eduNews = ${JSON.stringify(news)};
// Installable app: the worker keeps a copy of the page and its code for offline use and asks the network first, so a fresh build
// always wins (sw.js says how). It starts after the page has loaded, so its own downloads never slow the first visit.
if ('serviceWorker' in navigator && /^https?:/.test(location.protocol)) {
  var eduWorker = function () { navigator.serviceWorker.register('sw.js').catch(function () {}); };
  if (document.readyState === 'complete') eduWorker(); else window.addEventListener('load', eduWorker);
}
var process = { env: { NODE_ENV: 'production' } };
var __mods = {}, __cache = {};
function __def(n, f) { __mods[n] = f; }
function require(n) { if (__cache[n]) return __cache[n].exports; var m = { exports: {} }; __cache[n] = m; __mods[n](m, m.exports, require); return m.exports; }
${STORE_SCRIPT}
</script>
${appTag}
<script>${START_SCRIPT}</script>
</body>
</html>`;
writeFileSync('index.html', html);
writeFileSync('app.js', appCode);
// The service worker, stamped with this build so an old copy is thrown away on the first visit after a deploy.
// The offline helper, in plain terms (2026-12-09, load speed). When the app is installed or visited, it saves the page, the code
// file and the icons. Opening the page later, it asks the network for the page first, so a new build always wins, and it starts
// that request while it is itself still waking (navigation preload), since a helper that has slept costs a moment to wake. When the
// network has not answered in PAGE_WAIT_MS (a school's Wi-Fi that is up but stalled, say) or cannot answer at all, the saved page
// shows instead, and the answer, when it comes, is saved for next time. The code file is taken from what was saved, since a new
// build is a new address (tools/build-site.mjs, appName). Only a page or file that arrived whole and well (an ok answer from this
// site) is saved, so a server's error page never takes the place of the app.
const stamp = String(Date.now()); // one cache per build; the page itself carries the readable stamp
writeFileSync('sw.js', `// Generated by tools/build-site.mjs. Never edit by hand.
const CACHE = 'edusphere-' + ${JSON.stringify(stamp)}.replace(/[^A-Za-z0-9]+/g, '-');
const ASSETS = ['./', './index.html', ${JSON.stringify('./' + appName)}, './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-512-maskable.png', './icons/icon-180.png'];
const PAGE_WAIT_MS = 3000;
const store = (req, res) => (res && res.ok && res.type === 'basic' ? caches.open(CACHE).then((c) => c.put(req, res.clone())) : Promise.resolve());
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(Promise.all([
  caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))),
  self.registration.navigationPreload ? self.registration.navigationPreload.enable().catch(() => {}) : null,
]).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin || e.request.method !== 'GET') return;
  const isPage = e.request.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('/index.html');
  if (isPage) { e.respondWith(page(e)); return; }
  e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request).then((res) => { e.waitUntil(store(e.request, res)); return res; })));
});
// The page: the network's answer, or the saved page once the network has been quiet for PAGE_WAIT_MS or has failed.
function page(e) {
  const net = Promise.resolve(e.preloadResponse).then((r) => r || fetch(e.request));
  e.waitUntil(net.then((r) => store(e.request, r)).catch(() => {}));   // registered first, so its copy is made before the page reads the answer
  const saved = () => caches.match(e.request).then((r) => r || caches.match('./index.html'));
  return new Promise((resolve) => {
    let done = false;
    const give = (r) => { if (!done && r) { done = true; resolve(r); } };
    const timer = setTimeout(() => saved().then(give), PAGE_WAIT_MS);
    net.then((r) => { clearTimeout(timer); if (r.ok) give(r); else saved().then((s) => give(s || r)); },
      () => { clearTimeout(timer); saved().then((s) => give(s || Response.error())); });
  });
}
`);
// The claude.ai preview publishes one page, so dist/index.html is the page with its code inside it, as the page was until
// 2026-12-09 (the code in a script of its own where the code file's tag stands).
const at = html.indexOf(appTag);
if (at < 0 || html.indexOf(appTag, at + 1) >= 0) throw new Error("The page should name its code file once, and it does not.");
writeFileSync('dist/index.html', html.slice(0, at) + '<script>' + appCode + '</script>' + html.slice(at + appTag.length));
console.log('index.html written (' + Math.round(html.length / 1024) + ' KB) with app.js (' + Math.round(appCode.length / 1024) + ' KB)');

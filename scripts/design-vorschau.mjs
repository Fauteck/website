/**
 * scripts/design-vorschau.mjs — Sichtprüfung für DESIGN.md.
 *
 * Erzeugt eine Vorschau beider Schichten (Content-Layer hell, OS-Layer dunkel)
 * nach `.vorschau/` und liefert sie lokal aus. Der Ordner steht in .gitignore:
 * GitHub Pages veröffentlicht nur, was im Repo liegt, also kommt die Vorschau
 * nie auf niklasfauteck.de.
 *
 * Keine Werte kopiert: Die Seiten binden die echte CSS ein (shared.css,
 * blog/blog.css, style.css und den <style>-Block von index.html). Die Token-
 * Namen liest das Skript im Browser aus dem :root der CSS, die Werte per
 * getComputedStyle, die Radius-Skala aus dem YAML-Kopf von DESIGN.md. Die
 * Bausteine sind, wo möglich, aus den echten Seiten ausgeschnitten.
 *
 * Aufruf:  node scripts/design-vorschau.mjs            schreibt und liefert aus
 *          node scripts/design-vorschau.mjs --nur-schreiben
 *          PORT=4400 node scripts/design-vorschau.mjs
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { join, dirname, extname, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, '.vorschau');
const read = (p) => readFileSync(join(ROOT, p), 'utf8');

/* ── Ausschneiden aus den echten Seiten ─────────────────────────────────── */

// Schneidet das Element aus, dessen Start-Tag auf `start` passt — samt aller
// gleichnamigen verschachtelten Elemente. Fehlt es, steht ein Hinweis statt
// eines stillen Lochs in der Vorschau.
function cut(html, start, quelle) {
  const m = html.match(start);
  if (!m) return `<p class="vz-fehlt">Nicht gefunden in ${quelle}: <code>${String(start)}</code></p>`;
  const tag = m[0].match(/^<([a-z0-9]+)/i)[1];
  const re = new RegExp(`<${tag}\\b|</${tag}>`, 'gi');
  re.lastIndex = m.index + 1;
  let tiefe = 1;
  let x;
  while ((x = re.exec(html))) {
    tiefe += x[0].startsWith('</') ? -1 : 1;
    if (tiefe === 0) return html.slice(m.index, re.lastIndex);
  }
  return html.slice(m.index);
}

const firstStyle = (html) => (html.match(/<style>([\s\S]*?)<\/style>/) || [, ''])[1];

const index = read('index.html');
const blogIndex = read('blog/index.html');
const os = read('os/index.html');

const snip = {
  kontakt: cut(index, /<div class="contact-buttons">/, 'index.html'),
  karten: cut(index, /<nav class="card-grid">/, 'index.html'),
  beitrag: cut(blogIndex, /<li class="post-item[^"]*">/, 'blog/index.html')
    .replace(/(src|srcset)="images\//g, '$1="../blog/images/'),
  icon: cut(os, /<div class="desktop-icon"/, 'os/index.html'),
  menue: cut(os, /<div id="context-menu"/, 'os/index.html'),
};

/* ── Gemeinsames Laufzeit-Skript ────────────────────────────────────────── */

// Liest Token-Namen aus dem :root der angegebenen CSS-Dateien, Werte aus dem
// Browser. Kontrast wird gegen die Flächen gerechnet, die die Schicht trägt.
const laufzeit = (cssDateien, flaechen) => `
<script>
(async () => {
  const root = getComputedStyle(document.documentElement);
  const namen = [];
  for (const f of ${JSON.stringify(cssDateien)}) {
    const css = await (await fetch(f)).text();
    const block = (css.match(/:root\\s*\\{([\\s\\S]*?)\\n\\}/) || [, ''])[1];
    for (const m of block.matchAll(/(--[\\w-]+)\\s*:/g)) if (!namen.includes(m[1])) namen.push(m[1]);
  }
  const probe = document.createElement('i');
  document.body.append(probe);
  const rgba = (wert) => { probe.style.color = ''; probe.style.color = wert; return getComputedStyle(probe).color.match(/[\\d.]+/g).map(Number); };
  const istFarbe = (w) => w && CSS.supports('color', w) && !/^-?\\d/.test(w);
  const lum = ([r, g, b]) => [r, g, b].map((c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; })
    .reduce((s, c, i) => s + c * [0.2126, 0.7152, 0.0722][i], 0);
  const ueber = (vorn, hinten) => { const a = vorn[3] ?? 1; return [0, 1, 2].map((i) => vorn[i] * a + hinten[i] * (1 - a)); };
  const kontrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  const flaechen = ${JSON.stringify(flaechen)}.map((n) => [n, rgba(root.getPropertyValue(n).trim())]);

  const farben = document.getElementById('vz-farben');
  const schatten = document.getElementById('vz-schatten');
  const rest = document.getElementById('vz-rest');
  for (const n of namen) {
    const w = root.getPropertyValue(n).trim();
    if (istFarbe(w)) {
      const c = rgba(w);
      const werte = flaechen.map(([fn, f]) => {
        const k = kontrast(ueber(c, f), f);
        const stufe = k >= 4.5 ? 'text' : k >= 3 ? 'grafik' : 'flaeche';
        return '<span class="vz-k vz-k--' + stufe + '" title="gegen ' + fn + '">' + k.toFixed(2) + '</span>';
      }).join('');
      farben.insertAdjacentHTML('beforeend', '<div class="vz-farbe"><span class="vz-fleck" style="background:var(' + n + ')"></span><code>' + n + '</code><small>' + w + '</small><span class="vz-ks">' + werte + '</span></div>');
    } else if (/\\d+px\\s+\\d+px.*rgba?\\(/.test(w)) {
      schatten.insertAdjacentHTML('beforeend', '<div class="vz-schatten" style="box-shadow:var(' + n + ')"><code>' + n + '</code></div>');
    } else {
      rest.insertAdjacentHTML('beforeend', '<li><code>' + n + '</code> <small>' + w.replace(/</g, '&lt;') + '</small></li>');
    }
  }
  document.getElementById('vz-flaechen').textContent = flaechen.map(([n]) => n).join(' · ');

  // Radius-Skala: Heimat ist der YAML-Kopf von DESIGN.md (scripts/guard.mjs liest dieselbe).
  const design = await (await fetch('../DESIGN.md')).text();
  const rounded = (design.match(/^rounded:\\n([\\s\\S]*?)\\n(?=\\S|#)/m) || [, ''])[1];
  const radien = document.getElementById('vz-radien');
  for (const m of rounded.matchAll(/^\\s+"?([\\w-]+)"?:\\s+"([^"]+)"/gm)) {
    radien.insertAdjacentHTML('beforeend', '<div class="vz-radius" style="border-radius:' + m[2] + '"><code>' + m[1] + '</code><small>' + m[2] + '</small></div>');
  }
})();
</script>`;

/* ── Rahmen, der beiden Schichten gemeinsam ist ─────────────────────────── */

// Nur Anordnung der Vorschau selbst, Präfix vz-. Keine Farbe, kein Radius,
// kein Schatten: Was hier zu sehen ist, kommt aus der echten CSS.
const vzCss = `
  .vz { padding: 24px; max-width: 1100px; margin: 0 auto; }
  .vz h2.vz-h { font: 600 13px/1.4 system-ui, sans-serif; letter-spacing: .08em; text-transform: uppercase; margin: 32px 0 12px; opacity: .75; }
  .vz-raster { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 10px; }
  .vz-farbe { display: grid; grid-template-columns: 36px 1fr; grid-template-rows: auto auto auto; column-gap: 10px; align-items: center; font: 12px/1.4 system-ui, sans-serif; }
  .vz-fleck { grid-row: span 3; width: 36px; height: 36px; border: 1px solid rgba(127,127,127,.4); }
  .vz-farbe small { opacity: .7; }
  .vz-ks { display: flex; gap: 4px; }
  .vz-k { font: 11px/1 system-ui, sans-serif; padding: 2px 4px; border: 1px solid currentColor; }
  .vz-k--flaeche { text-decoration: line-through; opacity: .7; }
  .vz-schatten, .vz-radius { min-height: 72px; padding: 12px; background: #fff; color: #222; font: 12px/1.4 system-ui, sans-serif; display: flex; flex-direction: column; justify-content: flex-end; }
  .vz-radius { border: 2px solid currentColor; background: transparent; color: inherit; }
  .vz-rest { columns: 2; font: 12px/1.6 system-ui, sans-serif; }
  .vz-buehne { padding: 16px 0; }
  .vz-fehlt { color: #b00020; font: 13px system-ui; }
  .vz-hinweis { font: 12px/1.5 system-ui, sans-serif; opacity: .75; }
`;

const gerueste = (titel, flaechenText) => `
  <h2 class="vz-h">Farben — Kontrast gegen ${flaechenText}</h2>
  <p class="vz-hinweis">Je Fläche: ≥ 4,5 Text · ≥ 3 nur Grafik · durchgestrichen = nur Fläche/Rand. Flächen: <span id="vz-flaechen"></span></p>
  <div class="vz-raster" id="vz-farben"></div>
  <h2 class="vz-h">Schatten</h2>
  <div class="vz-raster" id="vz-schatten"></div>
  <h2 class="vz-h">Radien (DESIGN.md rounded)</h2>
  <div class="vz-raster" id="vz-radien"></div>
  <h2 class="vz-h">Weitere Tokens aus :root</h2>
  <ul class="vz-rest" id="vz-rest"></ul>`;

/* ── Content-Layer (hell) ───────────────────────────────────────────────── */

const content = `<!DOCTYPE html>
<html lang="de"><head><meta charset="UTF-8">
<meta name="robots" content="noindex">
<title>Vorschau · Content-Layer</title>
<link rel="stylesheet" href="../fonts/fonts.css">
<link rel="stylesheet" href="../shared.css">
<link rel="stylesheet" href="../blog/blog.css">
<style>/* aus index.html */${firstStyle(index)}</style>
<style>${vzCss} body { display: block; padding-top: 0; }</style>
</head><body>
<div id="shared-nav"></div>
<main class="vz" style="padding-top: 96px">
  <h1 style="margin:0">Content-Layer</h1>
  <p class="vz-hinweis">shared.css · blog/blog.css · &lt;style&gt; aus index.html — hell, ohne Dunkelmodus</p>
  ${gerueste('Content', 'den Content-Flächen')}

  <h2 class="vz-h">Schrift</h2>
  <div class="vz-buehne">
    <p style="font-family:var(--font-sans);font-size:2.5rem;font-weight:700;letter-spacing:-.02em;color:var(--primary);margin:0">IBM Plex Sans 700 — Überschrift</p>
    <p style="font-family:var(--font-sans);color:var(--text)">Fließtext in var(--text): Andere planen die Transformation. Ich starte sie.</p>
    <p style="font-family:var(--font-sans);color:var(--text-secondary)">Zweittext in var(--text-secondary) auf dem Seitengrund var(--bg-light).</p>
    <p style="font-family:var(--font-mono);font-size:.85rem" class="tabular">JetBrains Mono · 0123456789 · tabular-nums</p>
  </div>

  <h2 class="vz-h">Knöpfe (index.html)</h2>
  <div class="vz-buehne">${snip.kontakt}</div>

  <h2 class="vz-h">Karten (index.html)</h2>
  <div class="vz-buehne">${snip.karten}</div>

  <h2 class="vz-h">Beitrag in der Liste (blog/index.html)</h2>
  <ul class="post-list vz-buehne">${snip.beitrag}</ul>

  <h2 class="vz-h">Bestätigungsdialog (shared.css, Markup wie components.js)</h2>
  <div class="vz-buehne"><div class="confirm-box">
    <div class="confirm-icon os-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg></div>
    <h3>Mein Desktop wird gestartet …</h3>
    <p>Beispieltext im Dialog, var(--text-secondary) auf var(--bg).</p>
    <div class="confirm-buttons"><button class="confirm-btn confirm-btn-cancel">Abbrechen</button><button class="confirm-btn confirm-btn-ok">Weiter</button></div>
  </div></div>

  <h2 class="vz-h">Fokus-Ring (Tab drücken)</h2>
  <div class="vz-buehne"><a href="#" class="back-link">Ein fokussierbarer Link</a></div>
</main>
<div id="shared-footer"></div>
<script src="../components.js"></script>
${laufzeit(['../shared.css'], ['--bg', '--bg-light'])}
</body></html>`;

/* ── OS-Layer (dunkel) ──────────────────────────────────────────────────── */

const osSeite = `<!DOCTYPE html>
<html lang="de"><head><meta charset="UTF-8">
<meta name="robots" content="noindex">
<title>Vorschau · OS-Layer</title>
<link rel="stylesheet" href="../fonts/fonts.css">
<link rel="stylesheet" href="../style.css">
<style>${vzCss}
  html, body { overflow: auto; height: auto; user-select: text; color: var(--win-tb-text); }
  .vz .window { position: relative; animation: none; min-height: 0; }
  .vz #context-menu { position: relative; display: block; width: 240px; }
  .vz .terminal { padding: 12px; }
</style>
</head><body>
<main class="vz">
  <h1 style="margin:0;font-family:var(--font-ui)">OS-Layer</h1>
  <p class="vz-hinweis">style.css — NiklasOS, durchgehend dunkel; Fensterinhalte hell</p>
  ${gerueste('OS', 'Desktop und Fensterkörper')}

  <h2 class="vz-h">Desktop-Icon (os/index.html) und Kontextmenü (os/index.html)</h2>
  <div class="vz-buehne" style="display:flex;gap:32px;align-items:flex-start">${snip.icon}${snip.menue}</div>

  <h2 class="vz-h">Fenster (Markup wie script.js createWindow)</h2>
  <div class="vz-buehne"><div class="window active" style="width:520px">
    <div class="win-titlebar"><div class="win-btns"><button class="win-btn close-btn" aria-label="Schließen"></button><button class="win-btn min-btn" aria-label="Minimieren"></button><button class="win-btn max-btn" aria-label="Maximieren"></button></div><div class="win-title">about.md</div></div>
    <div class="win-body" style="padding:20px">
      <p style="color:var(--text-primary)">Text in var(--text-primary).</p>
      <p style="color:var(--text-secondary)">Text in var(--text-secondary).</p>
      <p style="color:var(--text-muted);font-size:11px">Kleintext in var(--text-muted).</p>
      <div class="about-cta"><button class="btn-primary">Primär</button><button class="btn-ghost">Ghost</button></div>
    </div>
  </div></div>

  <h2 class="vz-h">Terminal</h2>
  <div class="vz-buehne"><div class="terminal" style="width:520px"><div class="term-output">
    <div class="term-line prompt">niklas@os:~$</div><div class="term-line cmd">ls projekte</div>
    <div class="term-line out">todoteck  handballteck  website</div><div class="term-line err">Fehler: Datei nicht gefunden</div><div class="term-line dim">// Kommentar</div>
  </div></div></div>
</main>
${laufzeit(['../style.css'], ['--desktop-bg', '--win-body'])}
</body></html>`;

/* ── Übersicht: beide Schichten nebeneinander ───────────────────────────── */

const uebersicht = `<!DOCTYPE html>
<html lang="de"><head><meta charset="UTF-8"><meta name="robots" content="noindex">
<title>Design-Vorschau · niklasfauteck.de</title>
<style>
  html, body { margin: 0; height: 100%; font: 13px system-ui, sans-serif; }
  .zwei { display: grid; grid-template-columns: 1fr 1fr; height: 100%; }
  iframe { border: 0; width: 100%; height: 100%; }
</style></head><body>
<div class="zwei">
  <iframe src="content.html" title="Content-Layer (hell)"></iframe>
  <iframe src="os.html" title="OS-Layer (dunkel)"></iframe>
</div>
</body></html>`;

mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, 'content.html'), content);
writeFileSync(join(OUT, 'os.html'), osSeite);
writeFileSync(join(OUT, 'index.html'), uebersicht);
console.log('Vorschau geschrieben: .vorschau/index.html (content.html, os.html)');

if (process.argv.includes('--nur-schreiben')) process.exit(0);

/* ── Lokaler Server (nur 127.0.0.1) ─────────────────────────────────────── */

// fetch() auf die CSS braucht http — file:// sperrt das in Chromium.
const TYPEN = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript',
  '.md': 'text/plain; charset=utf-8', '.woff2': 'font/woff2', '.woff': 'font/woff', '.svg': 'image/svg+xml',
  '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.json': 'application/json' };
const port = Number(process.env.PORT) || 4321;
createServer((req, res) => {
  const pfad = normalize(join(ROOT, decodeURIComponent(new URL(req.url, 'http://x').pathname)));
  if (!pfad.startsWith(ROOT + sep) && pfad !== ROOT) { res.writeHead(403).end(); return; }
  const datei = existsSync(pfad) && statSync(pfad).isDirectory() ? join(pfad, 'index.html') : pfad;
  if (!existsSync(datei)) { res.writeHead(404).end('nicht gefunden'); return; }
  res.writeHead(200, { 'Content-Type': TYPEN[extname(datei)] || 'application/octet-stream' });
  res.end(readFileSync(datei));
}).listen(port, '127.0.0.1', () => {
  console.log(`Vorschau: http://127.0.0.1:${port}/.vorschau/  (Strg+C beendet)`);
});

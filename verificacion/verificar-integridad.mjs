// Prueba de integridad y de regresiones de VGI Digital (desde la 2.13.4).
// Uso, desde la raíz del repositorio:
//   node verificacion/verificar-integridad.mjs > resultado-integridad.json
//
// Las otras tres pruebas (escalas, CDR y fuentes) miran si la aplicación
// calcula bien. Esta mira lo que ninguna de ellas podía ver, y que causó
// incidentes reales en el desarrollo:
//  1) versión: el número de versión coincide en todos los archivos que lo
//     declaran (README y CITATION.cff se quedaron atrás en la 2.10.4);
//  2) archivos: todo lo que la página, el service worker y el manifest
//     piden existe (en la 2.10 el manifest y los iconos daban 404), y las
//     sumas de SHA256SUMS.txt coinciden con los archivos;
//  3) protegidos: LICENSE y NOTICE.md coinciden con su huella aprobada en
//     huellas-protegidas.json (la 2.10.4, "solo visual", los degradó);
//  4) inventario: las fichas de SCALES, las que muestra la lista (ALL_IDS) y
//     las de trazabilidad-instrumentos.csv son exactamente las mismas (en la
//     2.9 el 4AT desapareció de la versión publicada sin que nada fallara);
//  5) referencias: cada escala lleva su referencia bibliográfica;
//  6) regresiones: comprobaciones concretas de incidentes y decisiones ya
//     tomadas (clave de la GDS-15, versión 3.1 del NECPAL, 4AT completo,
//     factores del conversor sin cambios y sin meperidina, historial y,
//     desde la 2.19.1, la copia sin conexión del service worker).
//
// Si un cambio intencional altera LICENSE, NOTICE.md o un factor del
// conversor, la huella se actualiza en el mismo cambio y se explica en el
// CHANGELOG. Así el cambio queda como decisión explícita y no como accidente.
// El proceso termina con código 0 si todo se supera y con 1 si hay fallos.
import { chromium } from 'playwright';
import { createHash } from 'node:crypto';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { resolve, join, extname, sep } from 'node:path';

const raiz = resolve(process.argv[2] || '.');
const leer = f => readFileSync(join(raiz, f), 'utf8');
const sha = f => createHash('sha256').update(readFileSync(join(raiz, f))).digest('hex');
const fallos = { version: [], archivos: [], protegidos: [], inventario: [], referencias: [], regresiones: [] };
const out = { raiz: 'repositorio', fecha: new Date().toISOString(), version: null, versiones: {}, fichas: null, fallos };

// ---------- 1) Versión coherente en todos los archivos ----------
const html = leer('index.html');
const buscar = (txt, re) => { const m = txt.match(re); return m ? m[1] : null; };
const v = out.versiones = {
  'index.html (softwareVersion)': buscar(html, /"softwareVersion":\s*"([^"]+)"/),
  'index.html (historial de Acerca de)': buscar(html, /class="cite"><strong>([\d.]+)<\/strong>/),
  'VERSION.txt': buscar(leer('VERSION.txt'), /VGI Digital\s+([\d.]+)/),
  'sw.js (CACHE)': buscar(leer('sw.js'), /CACHE\s*=\s*'[^']*?v([\d.]+)'/),
  'CITATION.cff': buscar(leer('CITATION.cff'), /^version:\s*"?([\d.]+)"?/m),
  'CHANGELOG.md': buscar(leer('CHANGELOG.md'), /^##\s+([\d.]+)/m),
  'README.md': buscar(leer('README.md'), /\*\*Versión\s+([\d.]+)\*\*/)
};
out.version = v['index.html (softwareVersion)'];
for (const [donde, ver] of Object.entries(v))
  if (ver !== out.version) fallos.version.push(`${donde}: declara ${ver ?? 'nada'} y index.html declara ${out.version}`);
const fechas = {
  'index.html (dateModified)': buscar(html, /"dateModified":\s*"([^"]+)"/),
  'CITATION.cff (date-released)': buscar(leer('CITATION.cff'), /^date-released:\s*"?([\d-]+)"?/m),
  'VERSION.txt': buscar(leer('VERSION.txt'), /(\d{4}-\d{2}-\d{2})/)
};
out.fechas = fechas;
const f0 = fechas['index.html (dateModified)'];
for (const [donde, f] of Object.entries(fechas))
  if (f !== f0) fallos.version.push(`${donde}: fecha ${f ?? 'ausente'} y index.html dice ${f0}`);

// ---------- 2) Archivos pedidos existen y las sumas coinciden ----------
const pedidos = new Set();
for (const m of html.matchAll(/(?:href|src)="([^"#:?']+\.(?:css|js|png|json|svg|ico|webp))"/g)) pedidos.add(m[1]);
const sw = leer('sw.js');
const precarga = buscar(sw, /PRECARGA\s*=\s*\[([\s\S]*?)\]/) || '';
for (const m of precarga.matchAll(/'\.\/([^']*)'/g)) if (m[1]) pedidos.add(m[1]);
for (const ic of JSON.parse(leer('manifest.json')).icons || []) pedidos.add(ic.src);
out.archivosPedidos = [...pedidos].sort();
for (const f of pedidos) if (!existsSync(join(raiz, f))) fallos.archivos.push(`${f}: lo pide la aplicación y no existe`);
if (existsSync(join(raiz, 'SHA256SUMS.txt'))) {
  const lineas = leer('SHA256SUMS.txt').split('\n').map(l => l.trim()).filter(Boolean);
  out.sumasRevisadas = lineas.length;
  for (const l of lineas) {
    const [suma, ...resto] = l.split(/\s+/); const f = resto.join(' ').replace(/^\*/, '');
    if (!existsSync(join(raiz, f))) fallos.archivos.push(`SHA256SUMS.txt: ${f} no existe`);
    else if (sha(f) !== suma) fallos.archivos.push(`SHA256SUMS.txt: ${f} no coincide con su suma (¿se olvidó regenerar las sumas?)`);
  }
} else fallos.archivos.push('SHA256SUMS.txt no existe');

// ---------- 3) Archivos protegidos ----------
const huellas = JSON.parse(leer('verificacion/huellas-protegidas.json'));
for (const [f, suma] of Object.entries(huellas.archivos)) {
  if (!existsSync(join(raiz, f))) fallos.protegidos.push(`${f}: no existe`);
  else if (sha(f) !== suma) fallos.protegidos.push(`${f}: cambió respecto de la huella aprobada. Si el cambio es intencional, actualice verificacion/huellas-protegidas.json en el mismo cambio y explíquelo en el CHANGELOG`);
}

// ---------- 4 a 6) Lo que requiere abrir la aplicación ----------
const csv = leer('trazabilidad-instrumentos.csv').replace(/^﻿/, '');
const idsCSV = csv.split('\n').slice(1).map(l => (l.match(/^\d+,([a-z0-9_]+),/) || [])[1]).filter(Boolean);

const browser = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
const page = await browser.newPage();
const jsErrors = [];
page.on('pageerror', e => jsErrors.push(e.message));
await page.route(u => !u.toString().startsWith('file:'), r => r.abort()); // sin red
await page.goto('file://' + join(raiz, 'index.html'));
await page.waitForTimeout(1000);
const app = await page.evaluate(() => ({
  ids: Object.keys(SCALES),
  lista: ALL_IDS,
  sinRef: Object.entries(SCALES).filter(([, s]) => !s.tool && !(typeof s.ref === 'string' && s.ref.trim().length > 20)).map(([id]) => id),
  yesavage: SCALES.yesavage ? SCALES.yesavage.items.map(it => (it.o.find(o => o.v === 1) || {}).l) : null,
  necpal: SCALES.necpal ? SCALES.necpal.full : null,
  at4: SCALES.at4 ? { items: SCALES.at4.items.length, max: SCALES.at4.max, ref: SCALES.at4.ref || '' } : null,
  opioides: OPIOIDES.map(o => ({ id: o.id, n: o.n, f: o.f }))
}));
// Origen de la visita (desde la 2.15.2): con ?utm_source=<etiqueta> la
// aplicación registra el evento "origen/<etiqueta>" en GoatCounter. Se
// sustituye GoatCounter por un registro local (la red está bloqueada) y se
// comprueba una etiqueta válida, una inválida y la ausencia de etiqueta.
const origenes = {};
for (const [caso, query] of [['valida', '?utm_source=ACGG-web&utm_campaign=acgg'], ['invalida', '?utm_source=%3Cscript%3E'], ['sin', '']]) {
  const p2 = await browser.newPage();
  p2.on('pageerror', e => jsErrors.push(e.message));
  await p2.route(u => !u.toString().startsWith('file:'), r => r.abort());
  await p2.addInitScript(() => { window.__gc = []; window.goatcounter = { count: v => window.__gc.push(v) }; });
  await p2.goto('file://' + join(raiz, 'index.html') + query);
  await p2.waitForTimeout(800);
  origenes[caso] = await p2.evaluate(() => window.__gc.filter(v => /^origen\//.test(v.path)));
  await p2.close();
}
await browser.close();
const copia = out.copiaSinConexion = await probarCopiaSinConexion();
out.fichas = app.ids.length;

// 2.19.1: el service worker guardaba como copia sin conexión de la aplicación
// la respuesta de cualquier página del sitio que se abriera, incluida una
// dirección inexistente (404) o un archivo como manifest.json; sin conexión,
// la aplicación mostraba esa página en lugar de la herramienta. El service
// worker no funciona con file://, así que esta parte sirve el repositorio por
// HTTP en la misma ruta que GitHub Pages, sin caché HTTP (para que solo cuente
// la del service worker) y sin acceso a ningún otro servidor.
async function probarCopiaSinConexion() {
  const BASE = '/vgi-herramienta-digital/';
  const tipos = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
    '.json': 'application/json; charset=utf-8', '.png': 'image/png', '.webp': 'image/webp', '.md': 'text/markdown; charset=utf-8' };
  const servidor = createServer((req, res) => {
    const ruta = decodeURIComponent(new URL(req.url, 'http://local').pathname);
    const f = ruta.startsWith(BASE) ? resolve(raiz, ruta.slice(BASE.length) || 'index.html') : null;
    if (!f || !f.startsWith(raiz + sep) || !existsSync(f) || !statSync(f).isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
      return res.end('<!DOCTYPE html><title>404</title><p>Página de error 404 del servidor de prueba</p>');
    }
    res.writeHead(200, { 'Content-Type': tipos[extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    res.end(readFileSync(f));
  });
  await new Promise(r => servidor.listen(0, '127.0.0.1', r));
  const url = `http://127.0.0.1:${servidor.address().port}${BASE}`;
  // Todo nombre de servidor distinto de 127.0.0.1 queda sin resolver: ni la
  // página ni el service worker salen a la red (fuentes, analítica).
  const nav = await chromium.launch({ ...(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {}),
    args: ['--host-resolver-rules=MAP * ~NOTFOUND , EXCLUDE 127.0.0.1'] });
  const r = { url };
  try {
    const p = await nav.newPage();
    const esApp = () => p.evaluate(async u => {
      const m = await caches.match(u + 'index.html');
      if (!m) return 'sin copia';
      const t = await m.text();
      return t.includes('"softwareVersion"') && t.includes('const SCALES') ? 'aplicación' : 'otra página: ' + t.slice(0, 60).replace(/\s+/g, ' ');
    }, url);
    await p.goto(url);
    await p.waitForFunction(() => !!(navigator.serviceWorker && navigator.serviceWorker.controller), null, { timeout: 20000 });
    r.alInstalar = await esApp();
    const e404 = await p.goto(url + 'no-existe-' + Date.now());
    r.estado404 = e404 ? e404.status() : null;
    r.trasDireccionInexistente = await esApp();
    await p.goto(url + 'manifest.json');
    r.trasManifest = await esApp();
    // Sin conexión: se apaga el servidor y se abre la aplicación.
    servidor.closeAllConnections();
    await new Promise(ok => servidor.close(ok));
    try {
      await p.goto(url);
      r.sinConexion = await p.evaluate(() => typeof SCALES === 'object' && !!document.getElementById('view') ? 'abre la aplicación' : 'otra página: ' + document.body.innerText.slice(0, 60).replace(/\s+/g, ' '));
    } catch (e) { r.sinConexion = 'no abre: ' + e.message.split('\n')[0]; }
  } catch (e) {
    r.error = e.message.split('\n')[0];
  } finally {
    await nav.close();
    if (servidor.listening) { servidor.closeAllConnections(); servidor.close(); }
  }
  return r;
}

// 4) Inventario
const dif = (a, b) => a.filter(x => !b.includes(x));
for (const id of dif(app.ids, app.lista)) fallos.inventario.push(`${id}: está en SCALES pero no aparece en la lista de la aplicación`);
for (const id of dif(app.lista, app.ids)) fallos.inventario.push(`${id}: aparece en la lista pero no está definida en SCALES`);
for (const id of dif(app.ids, idsCSV)) fallos.inventario.push(`${id}: está en la aplicación pero no en trazabilidad-instrumentos.csv`);
for (const id of dif(idsCSV, app.ids)) fallos.inventario.push(`${id}: está en trazabilidad-instrumentos.csv pero falta en la aplicación`);
if (huellas.fichasEsperadas && app.ids.length !== huellas.fichasEsperadas)
  fallos.inventario.push(`la aplicación tiene ${app.ids.length} fichas y la huella espera ${huellas.fichasEsperadas}`);

// 5) Referencias
for (const id of app.sinRef) fallos.referencias.push(`${id}: sin referencia bibliográfica`);

// 6) Regresiones
const reg = out.regresiones = [];
const caso = (nombre, ok, detalle) => { reg.push({ nombre, ok }); if (!ok) fallos.regresiones.push(`${nombre}: ${detalle}`); };
// Incidente 1: al extraer la GDS-15 se perdió la negrita que marca la respuesta
// que puntúa. Clave publicada (Sheikh y Yesavage, 1986): puntúa "No" en las
// preguntas 1, 5, 7, 11 y 13, y "Sí" en las demás.
const claveNo = [1, 5, 7, 11, 13];
caso('GDS-15: clave de respuestas',
  !!app.yesavage && app.yesavage.length === 15 && app.yesavage.every((l, i) => l === (claveNo.includes(i + 1) ? 'No' : 'Sí')),
  `la clave de la aplicación es ${JSON.stringify(app.yesavage)}`);
// Incidente 3: el NECPAL se implementó sobre la descripción de 2013.
caso('NECPAL: versión 3.1', !!app.necpal && /3\.1/.test(app.necpal), `el nombre completo dice "${app.necpal}"`);
// Incidente 5: el 4AT se perdió al divergir dos ramas.
caso('4AT: presente y completo', !!app.at4 && app.at4.items === 4 && app.at4.max === 12 && /Bellelli/.test(app.at4.ref),
  `4AT = ${JSON.stringify(app.at4)}`);
// 2.15.2: el origen de la visita se registra solo con una etiqueta válida.
caso('Origen de la visita: etiqueta válida', origenes.valida.length === 1 && origenes.valida[0].path === 'origen/acgg-web' && origenes.valida[0].event === true,
  `eventos de origen: ${JSON.stringify(origenes.valida)}`);
caso('Origen de la visita: etiqueta inválida o ausente no se registra', origenes.invalida.length === 0 && origenes.sin.length === 0,
  `inválida: ${JSON.stringify(origenes.invalida)}; sin etiqueta: ${JSON.stringify(origenes.sin)}`);
// Decisión del 8-oct-2026: factores del nomograma y del taller, sin meperidina.
const actuales = Object.fromEntries(app.opioides.map(o => [o.id, o.f]));
const cambios = [...new Set([...Object.keys(actuales), ...Object.keys(huellas.conversor)])]
  .filter(id => actuales[id] !== huellas.conversor[id]).map(id => `${id}: ${huellas.conversor[id] ?? 'ausente'} a ${actuales[id] ?? 'ausente'}`);
caso('Conversor: factores aprobados', cambios.length === 0, cambios.join('; '));
caso('Conversor: sin meperidina', !app.opioides.some(o => /meperid|petid/i.test(o.id + ' ' + o.n)), 'la meperidina volvió al conversor');
// Incidente 4 y recorrido: sin errores de JavaScript al cargar.
caso('Carga sin errores de JavaScript', jsErrors.length === 0, jsErrors.join(' | '));
// 2.19.1: abrir otra página del sitio no reemplaza la copia sin conexión.
caso('Sin conexión: el service worker guarda la aplicación al instalarse', copia.alInstalar === 'aplicación',
  `copia al instalarse: ${copia.alInstalar ?? copia.error}`);
caso('Sin conexión: una dirección inexistente no reemplaza la copia de la aplicación',
  copia.estado404 === 404 && copia.trasDireccionInexistente === 'aplicación',
  `estado ${copia.estado404}; copia: ${copia.trasDireccionInexistente ?? copia.error}`);
caso('Sin conexión: abrir manifest.json no reemplaza la copia de la aplicación', copia.trasManifest === 'aplicación',
  `copia: ${copia.trasManifest ?? copia.error}`);
caso('Sin conexión: la aplicación abre después de esas visitas', copia.sinConexion === 'abre la aplicación',
  `${copia.sinConexion ?? copia.error}`);

out.totalFallos = Object.values(fallos).reduce((a, l) => a + l.length, 0);
out.aprobado = out.totalFallos === 0;
console.log(JSON.stringify(out, null, 2));
process.exit(out.aprobado ? 0 : 1);

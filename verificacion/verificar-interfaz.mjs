// Prueba de la interfaz: legibilidad, espacio y accesibilidad (desde la 2.20.0).
// Uso, desde la raíz del repositorio:
//   node verificacion/verificar-interfaz.mjs index.html > resultado-interfaz.json
//
// Las demás pruebas revisan cálculos, datos y archivos; esta revisa cómo se
// lee y se usa la aplicación en un celular (390 x 844 y 320 x 640) y en
// escritorio (1366 x 900), en tema claro y oscuro, sin acceso a red:
//  1) letra mínima: todo texto visible mide 12 px o más (los gráficos SVG se
//     miden en su tamaño real en pantalla);
//  2) tamaño de texto: el ajuste "muy grande" agranda todo el texto (al menos
//     un 15 %), no solo las preguntas y las opciones, y hay un botón para
//     cambiarlo en el encabezado de las pantallas de trabajo;
//  3) nombres accesibles: cada campo, menú y botón visible tiene un nombre que
//     un lector de pantalla puede anunciar;
//  4) contraste: el texto normal tiene un contraste de 4,5:1 o más con su
//     fondo (3:1 el texto grande), según WCAG 2.2, nivel AA;
//  5) letra monoespaciada solo para cifras y rótulos: ningún párrafo de ocho
//     palabras o más;
//  6) espacio en el celular: mientras se responde una escala, la barra de
//     puntaje ocupa el lugar de la barra de navegación; en el resultado y en
//     escritorio la navegación sigue visible;
//  7) sin desbordes: con el texto "muy grande" en 320 px, ninguna pantalla se
//     desplaza a lo ancho ni deja un botón o campo cortado;
//  8) la barra de navegación del celular: cada etiqueta cabe en su botón en
//     320, 360 y 390 px, con los tres tamaños de texto;
//  9) carga sin errores de JavaScript.
// No cambia nada de la aplicación: solo la abre y la mide.
// Termina con código 0 si todo se supera y con 1 si hay fallos.
import { chromium } from 'playwright';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const archivo = resolve(process.argv[2] || 'index.html');
const html = readFileSync(archivo, 'utf8');
const out = {
  archivo: 'index.html',
  sha256: createHash('sha256').update(html).digest('hex'),
  version: (html.match(/"softwareVersion":\s*"([^"]+)"/) || [])[1] || null,
  fecha: new Date().toISOString(),
  casos: [], fallos: [], erroresJS: []
};
const caso = (nombre, problemas) => {
  const ok = problemas.length === 0;
  out.casos.push({ nombre, ok, ...(ok ? {} : { problemas: problemas.slice(0, 25), total: problemas.length }) });
  if (!ok) out.fallos.push(`${nombre}: ${problemas.slice(0, 5).join(' | ')}${problemas.length > 5 ? ` (y ${problemas.length - 5} más)` : ''}`);
};

/* ---------- Pantallas que se recorren ---------- */
const BARTHEL = { bas: [10, 5, 10, 5, 10, 10, 10, 15, 15, 10], ing: [5, 0, 5, 0, 5, 5, 5, 5, 5, 0], alt: [10, 5, 5, 5, 10, 10, 10, 10, 10, 5] };
const PANTALLAS = {
  inicio: `state = {...state, view:'home', id:null, q:'', dom:null, showResult:false}; render();`,
  lista: `state = {view:'list', eje:'mental', id:null, ans:{}, sel:{}, multi:{}, extra:{}, q:'', dom:null, showResult:false}; render();`,
  busqueda: `state = {view:'list', eje:'clinico', id:null, ans:{}, sel:{}, multi:{}, extra:{}, q:'deterioro', dom:null, showResult:false}; render();`,
  escala: `openScale('barthel'); document.querySelectorAll('.item')[0].querySelector('[data-ans]').click();`,
  cdr: `openScale('cdr');`,
  mna: `openScale('mna');`,
  resultado: `openScale('barthel'); document.querySelectorAll('.item').forEach(it => it.querySelector('[data-ans]').click()); document.querySelector('[data-act="result"]').click(); vgiAdd();`,
  resultadoZarit: `openScale('zarit'); document.querySelectorAll('.item').forEach(it => it.querySelector('[data-ans]').click()); document.querySelector('[data-act="result"]').click();`,
  conversor: `openScale('opioides'); state.tool.dose = '60'; render();`,
  resumen: `state = {...state, view:'vgi', id:null, showResult:false}; render();`,
  trayHosp: `TRAY = trayNuevo(); TRAY.hosp.bar = ${JSON.stringify(BARTHEL)}; state = {...state, view:'tray', id:null, showResult:false}; render();`,
  trayAmb: `TRAY = trayNuevo(); TRAY.modo = 'amb'; TRAY.amb.v.barthel = {a:'65', b:'55'}; state = {...state, view:'tray', id:null, showResult:false}; render();`,
  vacunas: `VACUNAS.abrir();`,
  acerca: `state.view = 'about'; render(); document.querySelectorAll('details').forEach(d => d.open = true);`
};
const TRABAJO = ['lista', 'escala', 'conversor', 'resumen', 'trayHosp', 'vacunas'];

/* ---------- Mediciones dentro de la página ---------- */
// Texto visible: nodos de texto con su elemento, tamaño real y datos de estilo.
function medirTexto() {
  const visible = el => {
    for (let e = el; e && e !== document.documentElement; e = e.parentElement) {
      const cs = getComputedStyle(e);
      if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity === 0) return false;
      if (e.getAttribute && e.getAttribute('aria-hidden') === 'true') return false;
    }
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  };
  const nombre = el => {
    const c = (el.getAttribute('class') || '').trim().split(/\s+/).filter(Boolean).slice(0, 2).join('.');
    const p = el.parentElement, pc = p ? (p.getAttribute('class') || '').trim().split(/\s+/)[0] : '';
    return (pc ? '.' + pc + ' > ' : '') + el.tagName.toLowerCase() + (c ? '.' + c : '');
  };
  const res = [];
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let n, i = 0;
  while ((n = w.nextNode())) {
    const t = n.textContent.replace(/\s+/g, ' ').trim();
    if (!t) continue;
    const el = n.parentElement;
    if (!el || ['SCRIPT', 'STYLE', 'NOSCRIPT', 'TITLE', 'OPTION'].includes(el.tagName) || !visible(el)) continue;
    const cs = getComputedStyle(el);
    let px = parseFloat(cs.fontSize);
    if (el instanceof SVGElement && el.ownerSVGElement) {
      const m = el.ownerSVGElement.getScreenCTM();
      if (m) px *= Math.sqrt(Math.abs(m.a * m.d - m.b * m.c));
    }
    res.push({ i: i++, t: t.slice(0, 40), sel: nombre(el), px: Math.round(px * 10) / 10, mono: /mono/i.test(cs.fontFamily),
      palabras: t.split(' ').filter(x => /\p{L}{2,}/u.test(x)).length, sizer: !!el.closest('.sizer') });
  }
  return res;
}

// Contraste del texto con el fondo efectivo (WCAG 2.2).
function medirContraste() {
  const rgba = s => { const m = s.match(/rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(/[ ,/]+/).filter(Boolean).map(Number); return [p[0], p[1], p[2], p.length > 3 ? p[3] : 1]; };
  const sobre = (a, b) => { const al = a[3] + b[3] * (1 - a[3]); if (!al) return [0, 0, 0, 0]; return [0, 1, 2].map(k => (a[k] * a[3] + b[k] * b[3] * (1 - a[3])) / al).concat(al); };
  const lum = c => { const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]); };
  const fondo = el => {
    let acc = [0, 0, 0, 0];
    for (let e = el; e; e = e.parentElement) {
      const cs = getComputedStyle(e);
      if (cs.backgroundImage && cs.backgroundImage !== 'none' && !/^url\(/.test(cs.backgroundImage)) return null; // degradado: no evaluable
      const b = rgba(cs.backgroundColor);
      if (b && b[3] > 0) { acc = sobre(acc, b); if (acc[3] >= 0.999) return acc; }
    }
    return sobre(acc, [255, 255, 255, 1]);
  };
  const res = [];
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let n;
  while ((n = w.nextNode())) {
    const t = n.textContent.replace(/\s+/g, ' ').trim();
    const el = n.parentElement;
    if (!t || !el || el instanceof SVGElement || ['SCRIPT', 'STYLE', 'OPTION'].includes(el.tagName)) continue;
    if (el.closest('[aria-hidden="true"], button[disabled], .sizer')) continue;
    const r = el.getBoundingClientRect(); if (!r.width || !r.height) continue;
    if (r.bottom <= 0 || r.right <= 0) continue; // fuera de la pantalla, como el enlace para saltar al contenido antes de recibir el foco
    let op = 1, oculto = false;
    for (let e = el; e && e !== document.documentElement; e = e.parentElement) {
      const cs = getComputedStyle(e);
      if (cs.display === 'none' || cs.visibility === 'hidden') { oculto = true; break; }
      op *= +cs.opacity;
    }
    if (oculto || op === 0) continue;
    const cs = getComputedStyle(el);
    const bg = fondo(el); if (!bg) continue;
    const c = rgba(cs.color); if (!c) continue;
    const fg = sobre([c[0], c[1], c[2], c[3] * op], bg);
    const L1 = lum(fg), L2 = lum(bg);
    const ratio = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
    const px = parseFloat(cs.fontSize), grueso = parseInt(cs.fontWeight) >= 700;
    const grande = px >= 24 || (px >= 18.66 && grueso);
    const min = grande ? 3 : 4.5;
    if (ratio < min - 0.005) res.push(`"${t.slice(0, 30)}" ${ratio.toFixed(2)}:1 (mínimo ${min}:1, ${px} px, ${cs.color} sobre rgb(${bg.slice(0, 3).map(Math.round).join(',')}))`);
  }
  return res;
}

// Nombre accesible de campos, menús y botones visibles.
function medirNombres() {
  const res = [];
  for (const el of document.querySelectorAll('input:not([type=hidden]), select, textarea, button, [role="button"]')) {
    const r = el.getBoundingClientRect(); if (!r.width || !r.height) continue;
    const cs = getComputedStyle(el); if (cs.visibility === 'hidden') continue;
    if (el.closest('[aria-hidden="true"]')) continue;
    let nombre = (el.getAttribute('aria-label') || '').trim();
    if (!nombre && el.getAttribute('aria-labelledby')) nombre = el.getAttribute('aria-labelledby').split(/\s+/).map(id => (document.getElementById(id) || {}).textContent || '').join(' ').trim();
    if (!nombre && el.id) nombre = [...document.querySelectorAll('label')].filter(l => l.htmlFor === el.id).map(l => l.textContent).join(' ').trim();
    if (!nombre && el.closest('label')) nombre = el.closest('label').textContent.trim();
    if (!nombre) nombre = (el.getAttribute('title') || '').trim();
    if (!nombre && el.tagName === 'INPUT') nombre = (el.getAttribute('placeholder') || '').trim();
    if (!nombre && (el.tagName === 'BUTTON' || el.getAttribute('role') === 'button')) nombre = el.textContent.trim() || [...el.querySelectorAll('img[alt], svg title')].map(x => x.getAttribute('alt') || x.textContent).join(' ').trim();
    if (!nombre) {
      const d = Object.entries(el.dataset).map(([k, v]) => `data-${k}="${v}"`).slice(0, 2).join(' ');
      res.push(`<${el.tagName.toLowerCase()}${el.type && el.tagName === 'INPUT' ? ' type=' + el.type : ''} ${d}> sin nombre accesible`);
    }
  }
  return res;
}

/* ---------- Recorrido ---------- */
const browser = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
async function pagina(opts) {
  const ctx = await browser.newContext({ reducedMotion: 'reduce', ...opts });
  const page = await ctx.newPage();
  page.on('pageerror', e => out.erroresJS.push(e.message));
  await page.route(u => !u.toString().startsWith('file:'), r => r.abort()); // sin red
  await page.goto('file://' + archivo);
  await page.waitForTimeout(600);
  return { ctx, page };
}
const ir = async (page, p) => { await page.evaluate(p => { (0, eval)(p); }, PANTALLAS[p]); await page.waitForTimeout(120); };
const tamano = async (page, n) => { await page.evaluate(n => setTamano(n), n); await page.waitForTimeout(60); };

const CELULAR = { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true };
const ESCRITORIO = { viewport: { width: 1366, height: 900 } };
const P = { letra: [], tamano: [], boton: [], nombres: [], contraste: [], mono: [], espacio: [], desborde: [], navegacion: [] };

for (const [disp, opts] of [['celular', CELULAR], ['escritorio', ESCRITORIO]]) {
  for (const tema of ['light', 'dark']) {
    const { ctx, page } = await pagina({ ...opts, colorScheme: tema });
    await tamano(page, 0);
    for (const p of Object.keys(PANTALLAS)) {
      await ir(page, p);
      const lugar = `${disp}, ${tema === 'dark' ? 'oscuro' : 'claro'}, ${p}`;
      P.contraste.push(...(await page.evaluate(medirContraste)).map(x => `${lugar}: ${x}`));
      if (tema === 'dark') continue;
      const textos = await page.evaluate(medirTexto);
      for (const x of textos) {
        if (x.px < 11.95) P.letra.push(`${lugar}: ${x.sel} "${x.t}" mide ${x.px} px`);
        if (x.mono && x.palabras >= 8) P.mono.push(`${lugar}: ${x.sel} "${x.t}" (${x.palabras} palabras en monoespaciada)`);
      }
      P.nombres.push(...(await page.evaluate(medirNombres)).map(x => `${lugar}: ${x}`));
    }
    await ctx.close();
  }
}

// 2) El ajuste "muy grande" agranda todo el texto, y hay un botón para cambiarlo.
{
  const { ctx, page } = await pagina(CELULAR);
  for (const p of ['escala', 'resultado', 'lista', 'conversor', 'trayHosp', 'vacunas']) {
    await tamano(page, 0); await ir(page, p);
    const a = await page.evaluate(medirTexto);
    await tamano(page, 2); await page.waitForTimeout(60);
    const b = await page.evaluate(medirTexto);
    if (a.length !== b.length) { P.tamano.push(`${p}: el texto cambió al cambiar el tamaño (${a.length} y ${b.length} nodos)`); continue; }
    for (let k = 0; k < a.length; k++) {
      if (a[k].sizer) continue;
      const r = b[k].px / a[k].px;
      if (r < 1.149) P.tamano.push(`${p}: ${a[k].sel} "${a[k].t}" pasa de ${a[k].px} a ${b[k].px} px (${Math.round((r - 1) * 100)} %)`);
    }
  }
  await tamano(page, 0);
  for (const p of TRABAJO) {
    await ir(page, p);
    const r = await page.evaluate(() => {
      const b = [...document.querySelectorAll('#topbar button')].find(x => /tama[ñn]o de(l)? (texto|letra)/i.test((x.getAttribute('aria-label') || '') + ' ' + x.textContent));
      if (!b || !b.getBoundingClientRect().width) return 'no hay botón de tamaño de texto en el encabezado';
      const antes = parseFloat(getComputedStyle(document.documentElement).fontSize);
      b.click();
      const despues = parseFloat(getComputedStyle(document.documentElement).fontSize);
      setTamano(0);
      return despues > antes ? '' : `el botón no cambia el tamaño (${antes} px y ${despues} px)`;
    });
    if (r) P.boton.push(`${p}: ${r}`);
  }
  await ctx.close();
}

// 6) Espacio en el celular y navegación visible en el resultado y en escritorio.
{
  const navVisible = () => {
    const n = document.querySelector('nav.tabs'); if (!n) return false;
    const cs = getComputedStyle(n), r = n.getBoundingClientRect();
    return cs.display !== 'none' && cs.visibility !== 'hidden' && r.height > 0 && r.top < innerHeight && r.bottom > 0;
  };
  const { ctx, page } = await pagina(CELULAR);
  await ir(page, 'escala');
  const e = await page.evaluate(nv => {
    const nav = (0, eval)('(' + nv + ')')();
    const s = document.querySelector('#scorebar .inner'); const r = s && s.getBoundingClientRect();
    return { nav, hueco: r ? Math.round(innerHeight - r.bottom) : null };
  }, navVisible.toString());
  if (e.nav) P.espacio.push('celular, respondiendo el Barthel: la barra de navegación sigue visible junto a la barra de puntaje');
  if (e.hueco === null || e.hueco > 24) P.espacio.push(`celular, respondiendo el Barthel: la barra de puntaje queda a ${e.hueco} px del borde inferior (se esperaba 24 px o menos)`);
  await ir(page, 'resultado');
  if (!(await page.evaluate(nv => (0, eval)('(' + nv + ')')(), navVisible.toString()))) P.espacio.push('celular, resultado del Barthel: la barra de navegación no está visible');
  await ctx.close();
  const d = await pagina(ESCRITORIO);
  await ir(d.page, 'escala');
  if (!(await d.page.evaluate(nv => (0, eval)('(' + nv + ')')(), navVisible.toString()))) P.espacio.push('escritorio, respondiendo el Barthel: la barra lateral de navegación no está visible');
  await d.ctx.close();
}

// 7) Sin desbordes a lo ancho con el texto "muy grande" en 320 px.
{
  // En un celular, si la página se desborda el navegador ensancha la ventana
  // de diseño (innerWidth crece con ella); por eso se mide contra el ancho fijo.
  const ANCHO = 320;
  const { ctx, page } = await pagina({ viewport: { width: ANCHO, height: 640 }, isMobile: true, hasTouch: true });
  await tamano(page, 2);
  for (const p of Object.keys(PANTALLAS)) {
    await ir(page, p);
    const w = await page.evaluate(ANCHO => ({ doc: document.documentElement.scrollWidth, vista: ANCHO,
      fuera: [...document.querySelectorAll('#view *, #topbar *, nav.tabs *, #scorebar *')].filter(e => { const r = e.getBoundingClientRect(); return r.width && r.right > ANCHO + 1; })
        .slice(0, 3).map(e => e.tagName.toLowerCase() + '.' + (e.getAttribute('class') || '').split(' ')[0]) }), ANCHO);
    if (w.doc > w.vista + 1) P.desborde.push(`${p}: la página mide ${w.doc} px de ancho en una pantalla de ${w.vista} px (${w.fuera.join(', ')})`);
    // Controles recortados: un botón o campo que se sale de la pantalla o de
    // un contenedor que oculta lo que sobra (overflow hidden o clip). Las
    // filas que se desplazan a lo ancho (overflow auto o scroll) no cuentan.
    const cortados = await page.evaluate(ANCHO => [...document.querySelectorAll('#view button, #view a, #view input, #view select, #topbar button, nav.tabs button, #scorebar button')]
      .filter(e => {
        const r = e.getBoundingClientRect();
        if (!r.width || !r.height || r.right <= 0 || r.bottom <= 0 || getComputedStyle(e).visibility === 'hidden') return false;
        for (let a = e.parentElement; a && a !== document.body; a = a.parentElement) {
          const ox = getComputedStyle(a).overflowX;
          if (ox === 'auto' || ox === 'scroll') return false;
          if (ox === 'hidden' || ox === 'clip') { const q = a.getBoundingClientRect(); if (r.left < q.left - 1 || r.right > q.right + 1) return true; }
        }
        return r.left < -1 || r.right > ANCHO + 1;
      }).slice(0, 3).map(e => `${e.tagName.toLowerCase()} "${(e.textContent || e.getAttribute('aria-label') || '').trim().slice(0, 30)}"`), ANCHO);
    if (cortados.length) P.desborde.push(`${p}: controles cortados a lo ancho: ${cortados.join(', ')}`);
  }
  await ctx.close();
}
// 8) Las etiquetas de la barra de navegación del celular caben en su botón
//    (sin cortarse ni montarse sobre la vecina) en 320, 360 y 390 px y con
//    los tres tamaños de texto.
{
  for (const ancho of [320, 360, 390]) {
    const { ctx, page } = await pagina({ viewport: { width: ancho, height: 740 }, isMobile: true, hasTouch: true });
    await ir(page, 'resumen');
    for (const n of [0, 1, 2]) {
      await tamano(page, n);
      const malos = await page.evaluate(() => [...document.querySelectorAll('nav.tabs button')].filter(b => b.getBoundingClientRect().width).flatMap(b => {
        const lab = [...b.querySelectorAll('.tabtext')].find(x => x.getBoundingClientRect().width);
        if (!lab) return [];
        const g = document.createRange(); g.selectNodeContents(lab);
        const t = g.getBoundingClientRect(), q = b.getBoundingClientRect();
        const exceso = Math.max(q.left - t.left, t.right - q.right, lab.scrollWidth - lab.clientWidth);
        return exceso > 1 ? [`"${lab.textContent.trim()}" se sale ${Math.round(exceso)} px de su botón`] : [];
      }));
      P.navegacion.push(...malos.map(x => `${ancho} px, tamaño ${['normal', 'grande', 'muy grande'][n]}: ${x}`));
    }
    await ctx.close();
  }
}
await browser.close();

caso('Letra mínima de 12 px en todo el texto visible', P.letra);
caso('El ajuste de tamaño de texto agranda todo el texto', P.tamano);
caso('Botón de tamaño de texto en el encabezado de las pantallas de trabajo', P.boton);
caso('Cada campo, menú y botón tiene nombre accesible', P.nombres);
caso('Contraste del texto de 4,5:1 (3:1 el texto grande), claro y oscuro', P.contraste);
caso('Sin párrafos en letra monoespaciada', P.mono);
caso('Celular: al responder, la barra de puntaje reemplaza a la navegación', P.espacio);
caso('Sin desbordes a lo ancho con texto muy grande en 320 px', P.desborde);
caso('Las etiquetas de la barra de navegación caben con los tres tamaños de texto', P.navegacion);
caso('Carga y recorrido sin errores de JavaScript', [...new Set(out.erroresJS)]);

out.aprobado = out.fallos.length === 0;
console.log(JSON.stringify(out, null, 2));
process.exit(out.aprobado ? 0 : 1);

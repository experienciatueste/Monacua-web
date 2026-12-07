// Check del sitio estático (carpeta publico/).
// Siempre: rutas locales existen (respetando mayúsculas, como en un hosting Linux), nada embebido,
// sin rastros del entorno de claude.ai, metadatos básicos y la imagen de vista previa presente.
// Con --prod además falla si quedan restos del borrador (notas internas, franja de prototipo, noindex).
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join, dirname, basename, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const prod = process.argv.includes('--prod');
const fallas = [];

// existsSync no distingue mayúsculas en macOS; esto sí, tramo por tramo.
function existeExacto(ruta) {
  const rel = relative(raiz, ruta);
  if (rel.startsWith('..')) return existsSync(ruta);
  let actual = raiz;
  for (const parte of rel.split(/[\\/]/)) {
    if (!existsSync(actual) || !readdirSync(actual).includes(parte)) return false;
    actual = join(actual, parte);
  }
  return true;
}

const archivos = {};
for (const nombre of ['index.html', 'css/sitio.css', 'js/sitio.js']) {
  const ruta = join(raiz, nombre);
  if (!existeExacto(ruta)) { fallas.push(`falta ${nombre}`); continue; }
  archivos[nombre] = readFileSync(ruta, 'utf8');
}

const esLocal = (r) => r && !r.includes('${') && !/^(https?:|mailto:|tel:|#|data:|\/\/)/.test(r);
const rastros = ['__FRAME', 'frame-runtime', 'claude.ai', 'claudeusercontent', 'window.claude', 'sendPrompt', 'window.storage', 'postMessage'];

for (const [nombre, txt] of Object.entries(archivos)) {
  // Las rutas dentro del JS se resuelven contra la página (index.html), no contra js/.
  const base = nombre.endsWith('.js') ? '.' : dirname(nombre);
  const refs = [
    ...[...txt.matchAll(/(?:src|href|poster)\s*=\s*["']([^"']+)["']/g)].map((m) => m[1]),
    ...[...txt.matchAll(/srcset\s*=\s*["']([^"']+)["']/g)].flatMap((m) => m[1].split(',').map((p) => p.trim().split(/\s+/)[0])),
    ...[...txt.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/g)].map((m) => m[1]),
    ...[...txt.matchAll(/["'`]((?:\.\.\/)?img\/[^"'`\s]+)["'`\s]/g)].map((m) => m[1]),
  ];
  for (const r of new Set(refs.filter(esLocal))) {
    if (!existeExacto(join(raiz, base, r.split(/[?#]/)[0]))) fallas.push(`${nombre}: no existe ${r} (ojo con mayúsculas)`);
  }
  if (/data:[a-z]+\/[^;,"')]+;base64/.test(txt)) fallas.push(`${nombre}: tiene recursos embebidos (data:…;base64)`);
  for (const rastro of rastros) {
    if (txt.includes(rastro)) fallas.push(`${nombre}: quedó rastro del entorno de claude.ai (${rastro})`);
  }
}

const html = archivos['index.html'] ?? '';
const requeridos = {
  'lang="es"': /<html[^>]*lang="es"/,
  '<title>': /<title>[^<]+<\/title>/,
  'meta description': /<meta name="description" content="[^"]+"/,
  'og:image': /<meta property="og:image" content="https:\/\/[^"]+"/,
};
for (const [n, re] of Object.entries(requeridos)) if (!re.test(html)) fallas.push(`index.html: falta ${n}`);

// og:image es absoluta: comprobar que el archivo exista en el sitio.
const og = html.match(/<meta property="og:image" content="https:\/\/[^/"]+\/([^"]+)"/);
if (og && !existeExacto(join(raiz, og[1]))) fallas.push(`index.html: og:image apunta a ${og[1]}, que no existe`);

if (prod) {
  const restos = {
    'notas internas (class="note")': /class="note"/,
    'texto "Nota interna"': /Nota interna/,
    'botón de notas (#tgl)': /id="tgl"|#tgl/,
    'franja de prototipo (.proto)': /class="proto"/,
    'robots noindex': /name="robots" content="noindex"/,
    'códigos de decisión (D1–D12)': /\(D\d{1,2}\)/,
  };
  for (const [nombre, txt] of Object.entries({ 'index.html': html, 'js/sitio.js': archivos['js/sitio.js'] ?? '' })) {
    for (const [n, re] of Object.entries(restos)) if (re.test(txt)) fallas.push(`${nombre}: quedan restos del borrador: ${n}`);
  }
}

if (fallas.length) {
  console.error(`check${prod ? ' --prod' : ''}: FALLA\n- ` + fallas.join('\n- '));
  process.exit(1);
}
console.log(`check${prod ? ' --prod' : ''}: ok`);

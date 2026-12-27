// Une dos imágenes del mismo tamaño en un SVG que pasa de una a otra en loop.
// Uso: node banner-loop.mjs --a escena-1.webp --b escena-2.png --size 1280x549 \
//        --title "Nombre del proyecto" --out assets/banner.svg [--pixelated] [--seconds 14]
// --pixelated conserva los bordes nítidos si la escena 2 es pixel art pequeño.
import { readFileSync, writeFileSync } from 'node:fs';
import { extname } from 'node:path';
import { parseArgs } from 'node:util';

const MIME = { '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg' };
const COLUMNS = 20;

const fail = (message) => {
  console.error(message);
  process.exit(1);
};

const { values } = parseArgs({
  options: {
    a: { type: 'string' },
    b: { type: 'string' },
    size: { type: 'string' },
    title: { type: 'string' },
    out: { type: 'string' },
    seconds: { type: 'string', default: '14' },
    pixelated: { type: 'boolean', default: false },
  },
});

for (const name of ['a', 'b', 'size', 'title', 'out']) {
  if (!values[name]) fail(`Falta --${name}`);
}

const size = /^(\d+)x(\d+)$/.exec(values.size);
if (!size || !Number(size[1]) || !Number(size[2])) fail('--size debe ser ANCHOxALTO, por ejemplo 1280x549');
const [width, height] = [Number(size[1]), Number(size[2])];

const seconds = Number(values.seconds);
// Por debajo de 8 s el cambio distrae de la lectura.
if (!(seconds >= 8)) fail('--seconds debe ser 8 o más');

const embed = (path) => {
  const mime = MIME[extname(path).toLowerCase()];
  if (!mime) fail(`Formato no admitido: ${path}`);
  return `data:${mime};base64,${readFileSync(path).toString('base64')}`;
};

const escapeXml = (text) =>
  text.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

// La escena 2 está encima y se descubre por bloques, en diagonal.
const tile = width / COLUMNS;
const rows = Math.ceil(height / tile);
let tiles = '';
for (let y = 0; y < rows; y++) {
  for (let x = 0; x < COLUMNS; x++) {
    const delay = ((x + y) / (COLUMNS + rows)) * 0.9 + ((x * 7 + y * 13) % 5) * 0.08;
    tiles += `<rect x="${x * tile}" y="${y * tile}" width="${tile + 0.5}" height="${tile + 0.5}" style="animation-delay:${delay.toFixed(2)}s"/>`;
  }
}

const scene = `width="${width}" height="${height}" preserveAspectRatio="none"`;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" role="img">
<title>${escapeXml(values.title)}</title>
<style>
#tiles rect{fill:#fff;opacity:0;animation:swap ${seconds}s linear infinite}
@keyframes swap{0%,40%{opacity:0}43%,87%{opacity:1}90%,100%{opacity:0}}
@media (prefers-reduced-motion:reduce){#tiles rect{animation:none}}
</style>
<mask id="tiles" maskUnits="userSpaceOnUse" x="0" y="0" width="${width}" height="${height}">${tiles}</mask>
<image ${scene} href="${embed(values.a)}"/>
<g mask="url(#tiles)"><image ${scene}${values.pixelated ? ' style="image-rendering:pixelated"' : ''} href="${embed(values.b)}"/></g>
</svg>
`;

writeFileSync(values.out, svg);
console.log(`${values.out}: ${Math.round(svg.length / 1024)} KB`);

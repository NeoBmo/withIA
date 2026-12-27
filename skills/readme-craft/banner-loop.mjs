// Une dos imágenes del mismo tamaño en un SVG que pasa de una a otra en loop.
// Uso: node banner-loop.mjs --a escena-1.webp --b escena-2.png --size 1280x549 \
//        --title "Nombre del proyecto" --out assets/banner.svg [--pixelated] [--hold 5]
// --hold son los segundos que se queda quieta cada escena, de 5 a 20.
// --pixelated conserva los bordes nítidos si la escena 2 es pixel art pequeño.
import { readFileSync, writeFileSync } from 'node:fs';
import { parseArgs } from 'node:util';

const COLUMNS = 20;
// Segundos: lo que tarda un bloque en cambiar y lo que tarda la oleada en cruzar el banner.
const FADE = 0.4;
const WAVE = 1.3;

const fail = (message) => {
  console.error(message);
  process.exit(1);
};

const attempt = (action, message) => {
  try {
    return action();
  } catch (error) {
    return fail(`${message}: ${error.message}`);
  }
};

const options = {
  options: {
    a: { type: 'string' },
    b: { type: 'string' },
    size: { type: 'string' },
    title: { type: 'string' },
    out: { type: 'string' },
    hold: { type: 'string', default: '5' },
    pixelated: { type: 'boolean', default: false },
  },
};
const { values } = attempt(() => parseArgs(options), 'Opciones no válidas');

for (const name of ['a', 'b', 'size', 'title', 'out']) {
  if (!values[name]) fail(`Falta --${name}`);
}

const size = /^(\d+)x(\d+)$/.exec(values.size);
if (!size || !Number(size[1]) || !Number(size[2])) fail('--size debe ser ANCHOxALTO, por ejemplo 1280x549');
const [width, height] = [Number(size[1]), Number(size[2])];

// Con menos de 5 s por escena, el cambio distrae de la lectura.
const hold = Number(values.hold);
if (!(hold >= 5 && hold <= 20)) fail('--hold debe estar entre 5 y 20');

// El tipo sale del contenido, no de la extensión: así no se incrusta un archivo roto.
const imageType = (data) => {
  if (data.subarray(0, 8).toString('hex') === '89504e470d0a1a0a') return 'image/png';
  if (data.subarray(0, 3).toString('hex') === 'ffd8ff') return 'image/jpeg';
  if (data.toString('latin1', 0, 4) === 'RIFF' && data.toString('latin1', 8, 12) === 'WEBP') return 'image/webp';
  return null;
};

const embed = (path) => {
  const data = attempt(() => readFileSync(path), 'No se pudo leer la imagen');
  const mime = imageType(data) ?? fail(`No es una imagen PNG, JPEG o WebP: ${path}`);
  return `data:${mime};base64,${data.toString('base64')}`;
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

const cycle = 2 * (hold + FADE + WAVE);
const at = (second) => `${((second / cycle) * 100).toFixed(2)}%`;
const show = hold + FADE;
const hide = show + WAVE + hold;

const scene = `width="${width}" height="${height}" preserveAspectRatio="none"`;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" role="img">
<title>${escapeXml(values.title)}</title>
<style>
#tiles rect{fill:#fff;opacity:0;animation:swap ${cycle.toFixed(2)}s linear infinite}
@keyframes swap{0%,${at(hold)}{opacity:0}${at(show)},${at(hide)}{opacity:1}${at(hide + FADE)},100%{opacity:0}}
@media (prefers-reduced-motion:reduce){#tiles rect{animation:none}}
</style>
<mask id="tiles" maskUnits="userSpaceOnUse" x="0" y="0" width="${width}" height="${height}">${tiles}</mask>
<image ${scene} href="${embed(values.a)}"/>
<g mask="url(#tiles)"><image ${scene}${values.pixelated ? ' style="image-rendering:pixelated"' : ''} href="${embed(values.b)}"/></g>
</svg>
`;

attempt(() => writeFileSync(values.out, svg), 'No se pudo escribir el banner');
console.log(`${values.out}: ${Math.round(svg.length / 1024)} KB`);

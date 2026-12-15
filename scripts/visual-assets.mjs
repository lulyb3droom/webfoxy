// Run from the repository root. Coordinates follow the right-hand 600 × 586 artboard.
import sharp from 'sharp';
import assert from 'node:assert/strict';
const root = 'public/images/webfoxy/';
let seed = 537;
function noise() {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed / 4294967296;
}
const path = (d, fill) => `<path d="${d}" fill="${fill}"/>`;
const layers = {
  sun: '<circle cx="321" cy="157" r="155" fill="#f85b0d"/>',
  grid: '<path d="M10 267H600M10 317H600M10 367H600M10 417H600M10 467H600M10 517H600M60 267V586M110 267V586M160 267V586M210 267V586M260 267V586M310 267V586M360 267V586M410 267V586M460 267V586M510 267V586M560 75V586M373 75H600" stroke="#79451c" opacity=".18" stroke-width=".65" fill="none"/>',
  'geometric-block': '<path d="M10 267H600V445H561V586H22V522H10Z" fill="#efd3b4" opacity=".40"/>',
  'wave-peach': path('M22 586V516C-29 454 10 333 117 357C242 388 241 301 380 292L408 586Z', '#ffb570'),
  'wave-orange':
    path('M22 582C40 398 131 435 255 292L353 298L332 459C175 428 168 427 22 582Z', '#f65a0c') +
    path('M187 586Q240 513 407 438Q490 395 587 454L458 586Z', '#f4510b'),
  'wave-cream': path('M214 586C300 471 374 400 479 369Q565 337 600 283V586Z', '#f6e6d4'),
  'wave-charcoal':
    path('M342 586C392 440 485 394 600 465V526H439V586Z', '#25211e') +
    path('M561 446Q584 452 600 465V526H561Z', '#e5d1ba'),
  arch: '<path d="M187 585Q240 513 407 438Q490 395 587 454" stroke="#c83b08" stroke-width="1" fill="none"/>',
  sparkle: path(
    'M156 52C158 73 158 73 177 75C158 77 158 77 156 98C154 77 154 77 135 75C154 73 154 73 156 52Z',
    '#191817',
  ),
  orbit:
    '<path d="M110 155V586M59 267H265M561 345V586M439 586V526H600" stroke="#292521" stroke-width="1" fill="none"/><circle cx="110" cy="267" r="1.6" fill="#191817"/>',
};
async function optimize(name, width, quality = 88) {
  const base = root + name;
  const png = sharp(base + '.png');
  const meta = await png.metadata();
  await png
    .resize({ width, withoutEnlargement: true })
    .webp({ quality, alphaQuality: 95, effort: 5 })
    .toFile(base + '.webp');
  for (const ext of ['png', 'webp']) {
    const image = sharp(base + '.' + ext);
    assert((await image.metadata()).hasAlpha, name);
    const { min, max } = (await image.stats()).channels[3];
    assert(min === 0 && max > 0, name + ' missing transparency');
  }
  console.log(name, meta.width, meta.height, 'alpha OK');
}
for (const [key, shape] of Object.entries(layers)) {
  const name = 'hero/hero-' + key;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1800" height="1758" viewBox="0 0 600 586">${shape}</svg>`;
  const { data, info } = await sharp(Buffer.from(svg))
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  if (key === 'sun' || key.startsWith('wave-')) {
    for (let i = 0; i < data.length; i += 4) {
      if (!data[i + 3]) continue;
      const grain = Math.round((noise() - 0.5) * (key === 'sun' ? 18 : 13));
      for (let j = i; j < i + 3; j++) data[j] = Math.min(255, Math.max(0, data[j] + grain));
    }
  }
  await sharp(data, { raw: info })
    .png({ compressionLevel: 9 })
    .toFile(root + name + '.png');
  await optimize(name, 1200);
}
for (const key of ['paper', 'grain']) {
  const name = 'textures/texture-' + key;
  const size = 256;
  const data = Buffer.alloc(size * size * 4);
  for (let i = 0; i < data.length; i += 4) {
    data[i] = 67;
    data[i + 1] = 37;
    data[i + 2] = 14;
    data[i + 3] = Math.floor(noise() ** (key === 'grain' ? 3 : 1) * 32);
  }
  await sharp(data, { raw: { width: size, height: size, channels: 4 } })
    .png()
    .toFile(root + name + '.png');
  await optimize(name, size);
}
await optimize('hero/hero-fox', 1122, 87);
await optimize('projects/projects-abstract', 1500, 88);

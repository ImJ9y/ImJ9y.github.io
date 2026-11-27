// Removes hidden metadata (GPS location, camera details, dates) from every photo
// in src/photos/ before it is published. Runs automatically before `npm run dev`
// and `npm run build`; run it yourself with `npm run photos`.
//
// Photos are only rewritten when they actually contain metadata, and are rotated
// first so they still display the right way up.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, extname } from 'node:path';
import sharp from 'sharp';

const ROOT = new URL('../src/photos/', import.meta.url).pathname;
const SUPPORTED = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif']);
const UNSUPPORTED = new Set(['.heic', '.heif']);

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(path);
    else yield path;
  }
}

let cleaned = 0;
let problems = 0;

for await (const path of walk(ROOT)) {
  const ext = extname(path).toLowerCase();
  const name = path.slice(ROOT.length);

  if (UNSUPPORTED.has(ext)) {
    console.warn(`  ! ${name}: HEIC photos aren't supported. Export it as JPG instead.`);
    problems++;
    continue;
  }
  if (!SUPPORTED.has(ext)) continue;

  const input = await readFile(path);
  const meta = await sharp(input).metadata();
  if (!meta.exif && !meta.iptc && !meta.xmp && !meta.icc?.length && !meta.orientation) continue;

  // sharp drops all metadata on output unless told otherwise; keep sRGB colour.
  let image = sharp(input).rotate().toColorspace('srgb');
  if (ext === '.jpg' || ext === '.jpeg') image = image.jpeg({ quality: 92, mozjpeg: true });
  else if (ext === '.png') image = image.png();
  else if (ext === '.webp') image = image.webp({ quality: 92 });
  else if (ext === '.avif') image = image.avif({ quality: 80 });

  await writeFile(path, await image.toBuffer());
  console.log(`  ✓ removed metadata from ${name}`);
  cleaned++;
}

console.log(`Photos checked: ${cleaned} cleaned${problems ? `, ${problems} need attention` : ''}.`);
if (problems) process.exitCode = 1;

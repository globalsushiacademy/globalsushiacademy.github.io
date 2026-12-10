/**
 * Resize gallery uploads to a 2400px long edge and strip their metadata
 * (EXIF, including GPS location from phone photos).
 *
 * Runs in CI after the owner uploads photos through Pages CMS; safe to run
 * locally. Files already within limits and without metadata are left alone,
 * so running it twice changes nothing.
 */
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, extname } from 'node:path';
import sharp from 'sharp';

const DIR = 'src/assets/gallery';
const MAX_EDGE = 2400;

let changed = 0;
for (const name of await readdir(DIR)) {
  const ext = extname(name).toLowerCase();
  if (!['.jpg', '.jpeg', '.png', '.webp'].includes(ext)) continue;

  const path = join(DIR, name);
  const input = await readFile(path);
  const meta = await sharp(input).metadata();
  const longEdge = Math.max(meta.width ?? 0, meta.height ?? 0);
  const hasMetadata = Boolean(meta.exif || meta.iptc || meta.xmp || (meta.orientation && meta.orientation !== 1));
  if (longEdge <= MAX_EDGE && !hasMetadata) continue;

  // rotate() applies the EXIF orientation before the metadata is dropped.
  let image = sharp(input).rotate().resize({
    width: MAX_EDGE,
    height: MAX_EDGE,
    fit: 'inside',
    withoutEnlargement: true,
  });
  if (ext === '.png') image = image.png({ compressionLevel: 9 });
  else if (ext === '.webp') image = image.webp({ quality: 85 });
  else image = image.jpeg({ quality: 85, mozjpeg: true });

  const output = await image.toBuffer();
  await writeFile(path, output);
  changed++;
  console.log(`resized ${name}: ${(input.length / 1024).toFixed(0)}KB -> ${(output.length / 1024).toFixed(0)}KB`);
}
console.log(changed ? `✓ ${changed} gallery image(s) processed` : '✓ gallery images already within limits');

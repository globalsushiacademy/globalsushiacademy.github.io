/**
 * Delete images in dist/_astro/ that no built page or stylesheet references.
 *
 * gallery.astro loads every photo in src/assets/gallery/ through
 * import.meta.glob, and Vite then copies each original file into the build
 * even though only the optimised variants are linked. Left in place, a fresh
 * phone upload would be published at full size, with its EXIF/GPS metadata,
 * before the "Shrink gallery uploads" workflow has processed it. Runs as part
 * of `npm run build`.
 */
import { readdir, readFile, unlink } from 'node:fs/promises';
import { join, extname, basename } from 'node:path';

const DIST = 'dist';
const IMAGE_EXT = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif', '.gif']);
const TEXT_EXT = new Set(['.html', '.css', '.js', '.xml', '.json', '.txt', '.webmanifest']);

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(path);
    else yield path;
  }
}

let corpus = '';
for await (const file of walk(DIST)) {
  if (TEXT_EXT.has(extname(file).toLowerCase())) corpus += await readFile(file, 'utf8');
}

let removed = 0;
for await (const file of walk(join(DIST, '_astro'))) {
  if (!IMAGE_EXT.has(extname(file).toLowerCase())) continue;
  if (corpus.includes(basename(file))) continue;
  await unlink(file);
  removed++;
}
console.log(`✓ removed ${removed} unreferenced image(s) from dist/_astro`);

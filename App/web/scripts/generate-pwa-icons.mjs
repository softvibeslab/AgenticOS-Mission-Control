// Reuses Next's existing sharp dependency. No new production dependency.
import { createRequire } from 'node:module';
import { readFile } from 'node:fs/promises';
const require = createRequire(import.meta.url);
const sharp = createRequire(require.resolve('next/package.json'))('sharp');
const dir = new URL('../public/brand/', import.meta.url);
const source = await readFile(new URL('launch-logo.svg', dir));
for (const [size, fraction, name] of [[192, .90, 'launch-192'], [512, .90, 'launch-512'], [512, .64, 'launch-maskable-512']]) {
  const mark = await sharp(source).resize({width: Math.floor(size * fraction)}).png().toBuffer();
  await sharp({create: {width: size, height: size, channels: 3, background: '#070B0B'}})
    .composite([{input: mark, gravity: 'center'}]).png().toFile(new URL(`${name}.png`, dir).pathname);
}

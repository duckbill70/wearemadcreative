// Renders handoff/graphics/hero-composition.svg to a 1200×630 Open Graph image at public/og-image.png.
// The 1296×620 stage is centred on the page background so its rounded corners stay intact.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = fileURLToPath(new URL('..', import.meta.url));
const W = 1200, H = 630, STAGE_W = 1120;
const stageH = Math.round((STAGE_W * 620) / 1296);

const stage = await sharp(Buffer.from(readFileSync(`${root}handoff/graphics/hero-composition.svg`)), { density: 216 })
  .resize(STAGE_W, stageH)
  .png()
  .toBuffer();

await sharp({ create: { width: W, height: H, channels: 4, background: '#EFEFEF' } })
  .composite([{ input: stage, left: (W - STAGE_W) / 2, top: Math.round((H - stageH) / 2) }])
  .png({ compressionLevel: 9 })
  .toFile(`${root}public/og-image.png`);

console.log(`Wrote public/og-image.png (${W}×${H})`);

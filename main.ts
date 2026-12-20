// Lumen Drift — Sky Lantern Courier entrypoint.
// Copies the playable game and its screenshots into the output folder,
// sanity-checks the courier route baked into the page, then writes the
// dossier the scorer reads.

import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';

const rootDir = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function copyInto(sourceName: string): void {
  const from = join(rootDir, sourceName);
  if (!existsSync(from)) {
    throw new Error(`Lumen Drift: missing ${sourceName}/ beside main.ts`);
  }
  cpSync(from, join(outputDir, sourceName), { recursive: true });
}

// The game must be self-contained: one page, no network references,
// the balloon physics, parcel drops, storms and geese defined inline.
function checkCourierPage(): void {
  const page = readFileSync(join(rootDir, 'game', 'index.html'), 'utf8');
  if (/https?:\/\//.test(page)) {
    throw new Error('Lumen Drift: game/index.html must not reference the network');
  }
  for (const marker of [
    'LUMEN DRIFT',
    'Sky Lantern Courier',
    'dropParcel',
    'pickTarget',
    'drawStorm',
    'drawGoose',
    'BURNER FUEL',
  ]) {
    if (!page.includes(marker)) {
      throw new Error(`Lumen Drift: game/index.html is missing ${marker}`);
    }
  }
  const shots = readdirSync(join(rootDir, 'screenshots')).filter((n) => /\.(png|jpe?g)$/i.test(n));
  if (shots.length < 3 || shots.length > 4) {
    throw new Error(`Lumen Drift: expected 3-4 screenshots, found ${shots.length}`);
  }
  console.log(`Lumen Drift: page checks passed (${page.length} bytes, ${shots.length} screenshots)`);
}

checkCourierPage();
mkdirSync(outputDir, { recursive: true });
copyInto('game');
copyInto('screenshots');

const limits = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(outputDir, limits);
  writeFileSync(join(outputDir, 'dossier.json'), dossier);
  console.log('Lumen Drift: dossier.json written to', outputDir);
} catch (error) {
  if (error instanceof DossierError) {
    console.error('Lumen Drift: dossier refused -', error.message);
  } else {
    console.error('Lumen Drift: unexpected failure -', error);
  }
  process.exitCode = 1;
}

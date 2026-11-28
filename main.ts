// NationScope's hand-in program (Node 22, standard library only).
//
// The site is plain static files in app/ beside this file: an index page,
// a stylesheet and ES modules, with its figures held in its own data file.
// Nothing is built and nothing is fetched from the network.
//
// This program copies app/ and screenshots/ into the output directory and
// writes output/dossier.json with the kit's vendored buildDossier, exactly
// as the scorer re-derives it. vendor/makefun-frontend.ts is the kit's own
// copy and must stay unchanged, or the dossier will not match.
//
// Run it outside the grader with MAKEFUN_OUTPUT_DIR standing in for
// /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The caps match the gate's: at most 4 screenshots of 256 KiB, app/ at
// most 993 files and 16 MiB, and the dossier text capped at 160 KiB.
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);

// News image entry for 3 December 2026 (make.fun news-image-20261203).
// The poster beside this file, entry.png, sums up that one day's world news:
// China and North Korea drawing closer as Xi Jinping pledges Kim Jong Un
// Beijing's steadfast support, Israel's opposition leader Gadi Eisenkot
// close to forming a government without Netanyahu, Bangladesh's former
// prime minister Sheikh Hasina postponing her return from India, the United
// States not inviting the IMF and World Bank chiefs to its Miami G20
// summit, Asia's LNG imports falling as the Iran conflict bites while
// Europe enters winter short of gas, and Paraguay charging its former
// first lady with money laundering. This program copies that poster to
// the output location.
//
// Local check:  MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const posterPath = new URL('./entry.png', import.meta.url);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// A fresh output folder may not exist yet, so create it before copying;
// copyFileSync on its own would fail with ENOENT in that case.
mkdirSync(outDir, { recursive: true });
copyFileSync(posterPath, join(outDir, 'entry.png'));

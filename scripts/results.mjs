import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { tenYearHeliumL } from '../web/js/model.js';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(fs.readFileSync(path.join(root, 'web/data/study.json'), 'utf8'));
const rows = data.types.map(t=>({ ...t, ...tenYearHeliumL(t, 0.04) }));
fs.writeFileSync(path.join(root, 'results/results.csv'), ['type,initial_l,boil10_l,quench10_l,total10_l', ...rows.map(r=>`${r.id},${r.initial},${r.boil10},${r.quenchLoss10.toFixed(0)},${r.total.toFixed(0)}`)].join('\n') + '\n');
fs.writeFileSync(path.join(root, 'results/RESULTS.md'), [
  '# Results — Helium MRI Boil-Off Clock', '',
  `Over 10 years (4%/yr quench risk), one **legacy vented MRI** burns **${rows[0].total.toFixed(0)} L** of irreplaceable liquid helium; a **modern cryocooler MRI** drops to **${rows[1].total.toFixed(0)} L**; and a **sealed 7 L magnet** requires just **${rows[2].total} L** — a **${(rows[0].total/rows[2].total).toFixed(0)}× reduction**.`, '',
  '## What This Calculation Cannot Say',
  '- Ultra-low helium sealed systems trade gas risk for higher continuous power and cryocooler maintenance.',
  '- Helium recovery bags exist in major labs, though most hospital quenches still vent straight to the roof.', ''
].join('\n'));
console.log('Wrote helium MRI results');

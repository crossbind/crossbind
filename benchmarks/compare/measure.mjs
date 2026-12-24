// Builds the sample of the site's compare pages (landing/src/compare/greet.js) with each tool and measures it. Name what
// to measure: `node benchmarks/compare/measure.mjs desktop`, or `web`, `node`, `phones`. It writes results/<name>.json,
// which the pages read. With `--trial` everything runs once, on a machine that may be busy, and the site's tests refuse
// the numbers.
import fs from 'node:fs';
import path from 'node:path';
import { cpuBusy, machine, requireIdle } from './lib/machine.mjs';

const STUDIES = ['desktop', 'web', 'node', 'phones'];
const [study, flag] = process.argv.slice(2);
if (!STUDIES.includes(study) || (flag && flag !== '--trial')) throw new Error(`usage: measure.mjs <${STUDIES.join('|')}> [--trial]`);
const isTrial = Boolean(flag);

const { default: measure } = await import(`./lib/${study}.mjs`);
const result = await measure({
    ...(isTrial ? { rounds: 1, builds: 1 } : { rounds: 5, builds: 3 }),
    ready: isTrial ? cpuBusy : requireIdle,
    log: (text) => process.stderr.write(`${text}\n`),
});
const file = path.join(import.meta.dirname, 'results', `${study}.json`);
fs.mkdirSync(path.dirname(file), { recursive: true });
fs.writeFileSync(file, `${JSON.stringify({ measuredAt: new Date().toISOString(), ...(isTrial && { placeholder: true }), machine: machine(), ...result }, null, 4)}\n`);
process.stderr.write(`wrote ${file} after ${Math.round(performance.now() / 1000)} s\n`);

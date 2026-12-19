import { readFileSync } from 'node:fs';
import { drawReport } from './src/draw-report.mjs';

const [mode, ...paths] = process.argv.slice(2);
if (!['--draw-control', '--draw-input', '--queue-input'].includes(mode) || !paths.length) {
    throw Error('Usage: node run-draw.mjs --draw-control|--draw-input|--queue-input run1.json [run2.json ...]');
}
const runs = paths.map(path => JSON.parse(readFileSync(path, 'utf8')));
console.log(JSON.stringify(drawReport(runs, mode === '--draw-input', mode === '--queue-input'), null, 2));

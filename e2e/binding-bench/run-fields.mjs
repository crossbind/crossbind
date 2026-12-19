import { createRequire } from 'node:module';
import { syncFields } from './src/fields.mjs';

const target = process.argv[2];
if (!['native', 'wasm'].includes(target)) throw Error('Expected native or wasm');
const load = createRequire(import.meta.url);
const m = target === 'native'
    ? load('./dist/crossbind-binding-bench.native.cjs').sync()
    : await load('./dist/crossbind-binding-bench-wasm-wasm32-st-release.node.js')();
console.log(JSON.stringify({ target, report: syncFields(m.BenchRect, () => performance.now()) }));

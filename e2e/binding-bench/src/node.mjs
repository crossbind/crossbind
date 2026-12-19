import { createRequire } from 'node:module';
import { performance } from 'node:perf_hooks';
import { run, javascript, sweep } from './measure.mjs';

const target = process.argv[2];
const load = createRequire(import.meta.url);
const start = performance.now();
const init = {
    js: () => () => javascript,
    native: () => load('../dist/crossbind-binding-bench.native.cjs'),
    wasm: () => load('../dist/crossbind-binding-bench-wasm-wasm32-st-release.node.js'),
}[target]();
const loadMs = performance.now() - start;
const sync = process.argv.includes('--sync');
if (sync && !init.sync) throw Error('Synchronous initialization unavailable');
let module;
const initialize = () => (module = sync ? init.sync() : init());
const report = process.argv.includes('--spans')
    ? await (await import('./node-spans.mjs')).traceNode(target, await initialize())
    : await run(target, initialize);
if (report.spans) report.observer = await (await import('./observer.mjs')).observerCost(await module, false);
if (process.argv.includes('--sweep')) report.sweep = await sweep(await module);
console.log(JSON.stringify({ ...report, loadMs, syncInit: sync }));

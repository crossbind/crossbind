import { createRequire } from 'node:module';
import { measureSqlite } from './src/sqlite.mjs';

const target = process.argv[2];
if (!['native', 'wasm'].includes(target)) throw Error('Expected native or wasm');
const load = createRequire(import.meta.url);
const module = target === 'native'
    ? load('./dist/sqlite/crossbind-binding-bench.native.cjs').sync()
    : await load('./dist/sqlite/crossbind-binding-bench-wasm-wasm32-st-release.node.js')();
console.log(JSON.stringify({ target, sqlite: await measureSqlite(module.BenchQuery, false) }));

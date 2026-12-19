import { measurePairs } from './pairs.mjs';

const rows = measurePairs(globalThis.Module, globalThis.__benchClock);
globalThis.__benchReport = JSON.stringify({ mode: 'sync', rows });

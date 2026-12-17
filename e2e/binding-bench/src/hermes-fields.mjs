import { syncFields } from './fields.mjs';

globalThis.__benchReport = JSON.stringify(syncFields(globalThis.Module.BenchRect, globalThis.__benchClock));

import { syncCallbacks, hostCallbacks } from './callbacks.mjs';

const report = syncCallbacks(globalThis.Module, globalThis.__benchClock);
report.host = hostCallbacks(globalThis, globalThis.__benchClock);
globalThis.__benchReport = JSON.stringify(report);

import { parentPort } from 'node:worker_threads';

// Exercise the same worker entry and real structured clone / transfer.
globalThis.postMessage = (message, transfer) => parentPort.postMessage(message, transfer);
await import('../src/pcm-worker.mjs');
parentPort.on('message', data => globalThis.onmessage({ data }));

import { mono } from './media.mjs';

// The clone case keeps its output storage on this side. The transfer case
// must give back both sets of buffers before the next native comparison.
let storage;
globalThis.onmessage = ({ data: { inputs, outputs } }) => {
    const size = inputs[0].length / 2;
    if (!outputs && storage?.[0].length !== size) storage = inputs.map(() => new Uint8Array(size));
    const results = outputs ?? storage;
    const start = performance.now();
    inputs.forEach((bytes, i) => mono(bytes, results[i]));
    const workMs = performance.now() - start;
    if (outputs) {
        globalThis.postMessage({ inputs, outputs, workMs }, [...inputs, ...outputs].map(bytes => bytes.buffer));
    } else {
        globalThis.postMessage({ outputs: results, workMs });
    }
};
globalThis.postMessage('ready');

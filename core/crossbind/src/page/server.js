import { Worker } from 'node:worker_threads';

// The core's own page server, for a tool with no dev server, in a thread of its own: a native build runs synchronously in
// the session's thread, and the page that runs asks for its files meanwhile. serve() resolves once the folder is served, or once
// the server is closed, so that who waits for it goes on.
export default async function startServedPage({ port, host }) {
    const worker = new Worker(new URL('./worker.js', import.meta.url), { workerData: { port, host } });
    await new Promise((resolve, reject) => {
        worker.once('error', reject);
        worker.once('message', (message) => (message.type === 'listening' ? resolve() : reject(new Error(message.error))));
    });
    const gone = new Promise((resolve) => { worker.once('exit', resolve); });
    const serving = [];
    worker.on('message', (message) => {
        if (message.type === 'served') serving.shift()();
    });
    return Object.freeze({
        port,
        serve: (dir) => Promise.race([gone, new Promise((resolve) => {
            serving.push(resolve);
            worker.postMessage({ type: 'serve', dir });
        })]),
        reload: () => worker.postMessage({ type: 'reload' }),
        close: () => worker.terminate(),
    });
}

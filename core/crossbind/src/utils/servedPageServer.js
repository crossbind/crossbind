import { Worker } from 'node:worker_threads';

// crossbind's own dev server, for a tool with no dev server of its own, in a thread of its own: a native build runs
// synchronously in the session's thread, and the app's page asks for its files meanwhile. It serves the pair it is told,
// the page's files and the runtime of the host that runs, and reloads the pages it serves when told. serve() resolves
// once the thread serves the pair, the one before no longer.
export default async function startServedPage({ port, host }) {
    const worker = new Worker(new URL('./servedPageWorker.js', import.meta.url), { workerData: { port, host } });
    await new Promise((resolve, reject) => {
        worker.once('error', reject);
        worker.once('message', (message) => (message.type === 'listening' ? resolve() : reject(new Error(message.error))));
    });
    const serving = [];
    worker.on('message', (message) => {
        if (message.type === 'served') serving.shift()();
    });
    return Object.freeze({
        port,
        serve: ({ dir, glue }) => new Promise((resolve) => {
            serving.push(resolve);
            worker.postMessage({ type: 'serve', dir, glue });
        }),
        reload: () => worker.postMessage({ type: 'reload' }),
        close: () => worker.terminate(),
    });
}

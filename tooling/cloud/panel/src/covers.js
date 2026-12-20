import { readCovers } from './api.js';

// Tiles that come into view together share a request. A search or navigation may remove some while the rest still need it.
export function coverReader(workspace) {
    let waiting = [];
    const flush = () => {
        const queue = waiting.filter(({ signal }) => !signal.aborted);
        waiting = [];
        while (queue.length) {
            const batch = queue.splice(0, 12);
            const request = new AbortController();
            const cancel = () => {
                if (batch.every(({ signal }) => signal.aborted)) request.abort();
            };
            for (const { signal } of batch) signal.addEventListener('abort', cancel);
            readCovers(workspace, batch.map(({ ref }) => ref), request.signal).then(({ covers }) => {
                for (const { ref, signal, resolve } of batch) {
                    if (!signal.aborted) resolve(covers.find(({ id, version }) => ref === `${id}.${version}`));
                }
            }).catch((error) => {
                for (const { reject } of batch) reject(error);
            }).finally(() => {
                for (const { signal } of batch) signal.removeEventListener('abort', cancel);
            });
        }
    };
    return (id, version, signal) => new Promise((resolve, reject) => {
        if (!waiting.length) requestAnimationFrame(flush);
        waiting.push({ ref: `${id}.${version}`, signal, resolve, reject });
    });
}

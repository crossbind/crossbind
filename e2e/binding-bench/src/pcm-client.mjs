// The PCM benchmark issues one request at a time. A missing worker reply
// must fail the experiment instead of quietly measuring the page fallback.
export async function withPcmWorker(worker, mode, measure) {
    let pending;
    const fail = event => pending?.reject(Error(event.message || 'PCM worker message failed'));
    worker.onerror = worker.onmessageerror = fail;
    worker.onmessage = event => pending?.resolve(event.data);
    async function exchange(send) {
        if (pending) throw Error('Concurrent PCM worker request');
        let timer;
        try {
            return await new Promise((resolve, reject) => {
                pending = { resolve, reject };
                timer = setTimeout(() => reject(Error('PCM worker timed out')), 10000);
                send?.();
            });
        } finally {
            clearTimeout(timer);
            pending = undefined;
        }
    }
    try {
        if (await exchange() !== 'ready') throw Error('PCM worker did not start');
        const transfer = mode === 'worker';
        return await measure(async (inputs, outputs) => {
            const reply = await exchange(() => {
                if (transfer) worker.postMessage({ inputs, outputs }, [...inputs, ...outputs].map(bytes => bytes.buffer));
                else worker.postMessage({ inputs });
            });
            if (transfer) {
                for (let i = 0; i < inputs.length; ++i) {
                    inputs[i] = reply.inputs[i];
                    outputs[i] = reply.outputs[i];
                }
            }
            return reply;
        });
    } finally {
        worker.terminate();
    }
}

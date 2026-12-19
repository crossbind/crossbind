// Playwright exposes page CDP sessions. Route the single dedicated worker's
// replies by session and command ID. Never attribute a replacement's heap to it.
async function workerChannel(session) {
    let target, next = 0, invalid = false;
    const pending = new Map();
    function invalidate() {
        invalid = true;
        for (const { reject } of pending.values()) reject(Error('Worker changed during heap recording'));
    }
    session.on('Target.attachedToTarget', ({ sessionId, targetInfo }) => {
        if (targetInfo.type !== 'worker') return;
        if (target) invalidate();
        else target = sessionId;
    });
    session.on('Target.detachedFromTarget', ({ sessionId }) => {
        if (sessionId === target) invalidate();
    });
    session.on('Target.receivedMessageFromTarget', ({ sessionId, message }) => {
        if (sessionId !== target) return;
        const { id, result, error } = JSON.parse(message);
        const request = pending.get(id);
        if (error) request?.reject(Error(error.message));
        else request?.resolve(result);
    });
    await session.send('Target.setAutoAttach', { autoAttach: true, waitForDebuggerOnStart: false,
        flatten: false, filter: [{ type: 'worker' }] });
    return async (method, params) => {
        if (invalid || !target) throw Error('Expected one dedicated worker for heap recording');
        const id = ++next;
        const request = Promise.withResolvers();
        pending.set(id, request);
        const timer = setTimeout(() => request.reject(Error('Worker heap command timed out')), 10000);
        try {
            session.send('Target.sendMessageToTarget', {
                sessionId: target, message: JSON.stringify({ id, method, params }),
            }).catch(request.reject);
            return await request.promise;
        } finally {
            clearTimeout(timer);
            pending.delete(id);
        }
    };
}

// Keep the two V8 heaps separate. Chromium workers lack the Performance domain.
function recorder(scope, send) {
    const samplingInterval = 4096;
    let before;
    const snapshot = async () => {
        const { usedSize, totalSize, backingStorageSize, embedderHeapUsedSize } = await send('Runtime.getHeapUsage');
        const { metrics } = scope === 'page' ? await send('Performance.getMetrics') : { metrics: [] };
        const time = name => metrics.find(metric => metric.name === name)?.value ?? null;
        return { usedSize, totalSize, backingStorageSize, embedderHeapUsedSize,
            processSeconds: time('ProcessTime'), threadSeconds: time('ThreadTime') };
    };
    return async phase => {
        if (phase === 'begin') {
            if (scope === 'page') await send('Performance.enable', { timeDomain: 'threadTicks' });
            await send('HeapProfiler.enable');
            await send('HeapProfiler.collectGarbage');
            before = await snapshot();
            await send('HeapProfiler.startSampling', { samplingInterval, stackDepth: 1,
                includeObjectsCollectedByMajorGC: true, includeObjectsCollectedByMinorGC: true });
            return;
        }
        const after = await snapshot();
        const { profile } = await send('HeapProfiler.stopSampling');
        await send('HeapProfiler.collectGarbage');
        const afterGC = await snapshot();
        return { scope, before, after, afterGC, samplingInterval,
            samples: profile.samples.length, sampledBytes: profile.samples.reduce((n, x) => n + x.size, 0) };
    };
}

export async function pageHeap(page, worker = false) {
    const session = await page.context().newCDPSession(page);
    const record = recorder('page', (method, params) => session.send(method, params));
    const remote = worker && recorder('worker', await workerChannel(session));
    let expected = 'begin', result;
    await page.exposeFunction('__benchPageHeap', async phase => {
        if (phase !== expected) throw Error('Unexpected heap phase');
        expected = null;
        const pageHeap = await record(phase);
        const workerHeap = remote && await remote(phase);
        if (phase === 'begin') expected = 'end';
        else result = { pageHeap, ...(worker && { workerHeap }) };
    });
    return async () => {
        await session.detach();
        if (!result) throw Error('Missing heap sample');
        return result;
    };
}

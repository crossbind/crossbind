// Exercise the real collector, timer and transport without waiting for an
// engine to decide to collect. Only the opt-in benchmark uses this class.
export async function measureLifetime(initNative, bindings, worker) {
    console.log('BINDING_STAGE lifetime init');
    const Original = globalThis.FinalizationRegistry;
    const watched = new WeakMap();
    globalThis.FinalizationRegistry = class extends Original {
        constructor(cleanup) {
            super(cleanup);
            this.cleanup = cleanup;
        }
        register(target, id, token) {
            if (typeof id !== 'number' || token !== undefined) return super.register(target, id, token);
            watched.set(target, () => this.cleanup(id));
        }
    };
    try {
        await initNative({ useWorker: worker });
    } finally { globalThis.FinalizationRegistry = Original; }

    const { BenchTracked, benchFail } = bindings();
    const live = async expected => {
        const actual = await BenchTracked.live();
        console.log('BINDING_STAGE lifetime live ' + actual);
        if (actual !== expected) throw Error('Expected ' + expected + ' C++ instances, saw ' + actual);
        return actual;
    };
    const collect = async objects => {
        console.log('BINDING_STAGE lifetime collect ' + objects.length);
        for (const obj of objects) {
            const cleanup = watched.get(obj);
            if (!cleanup) throw Error('Missing collector registration');
            watched.delete(obj);
            cleanup();
        }
        // Both adapters flush the current task's IDs through a zero-delay
        // timer. The next live() request travels after that message.
        await new Promise(resolve => setTimeout(resolve, 0));
        console.log('BINDING_STAGE lifetime timer');
    };
    await live(0);
    const parent = await new BenchTracked(42);
    const child = await parent.borrow();
    const copy = await child.clone();
    // Both handles refer to one counter. Queue work before awaiting any
    // result. A failed call must not skip or replay either neighbour.
    const pending = [];
    const expected = [];
    let value = 42;
    for (let i = 0; i < 32; i++) {
        if (i % 5 === 2) {
            pending.push(benchFail());
            expected.push(null);
        }
        pending.push((i % 2 ? copy : child).increment(i + 1));
        expected.push(value += i + 1);
    }
    const results = await Promise.allSettled(pending);
    for (const [i, result] of results.entries()) {
        if (expected[i] === null
            ? result.status !== 'rejected' || !String(result.reason).includes('bench failure')
            : result.status !== 'fulfilled' || result.value !== expected[i]) {
            throw Error('Unexpected shared object result at ' + i + ': ' + (result.reason ?? result.value));
        }
    }
    const mixed = { calls: results.length, rejected: results.filter(r => r.status === 'rejected').length, value };
    await collect([parent, child]);
    const retained = await live(1);
    if (await copy.value !== value) throw Error('Lost borrowed value');
    await collect([copy]);
    const released = await live(0);

    const batched = 64;
    const objects = await Promise.all(Array.from({ length: batched }, (_, i) => new BenchTracked(i)));
    await live(batched);
    await Promise.all(objects.slice(0, 8).map(object => object.delete()));
    await live(batched - 8);
    await collect(objects);
    return { retained, released, mixed, batched, final: await live(0) };
}

// Compiled by hermesc and loaded after the app's host.hbc in the same runtime.
(function (module, now) {
    const timings = {};
    const start = now();
    if (module.benchAdd(17, 25) !== 42) throw Error('Expected direct add');
    const firstMs = now() - start;
    function measure(name, batch, fn, expected) {
        const samples = [];
        let count = 0;
        for (let sample = -2; sample < 21; ++sample) {
            const begin = now();
            let result;
            for (let i = 0; i < batch; ++i) result = fn(count++);
            const duration = now() - begin;
            if (result !== expected(count - 1)) throw Error('Wrong ' + name);
            if (sample >= 0) samples.push(1000 * duration / batch);
        }
        const sorted = samples.slice().sort((a, b) => a - b);
        timings[name] = { batch, samples, p50: sorted[10], p95: sorted[19] };
    }
    measure('noop', 2048, () => module.benchNoop(), () => undefined);
    measure('add', 2048, i => module.benchAdd(i, 2), i => i + 2);
    measure('identity', 2048, i => module.benchIdentity(i), i => i);
    measure('scale', 2048, i => module.benchScale(i, 0.5), i => i * 0.5);
    const cached = module.benchAdd;
    measure('cachedAdd', 2048, i => cached(i, 2), i => i + 2);
    // Exercise the bundled host's real decoder, dispatcher and reply encoder.
    // The consumer is local, so neither WebView messaging nor scheduling is timed.
    const message = '["call",0,["benchAdd"],[17,25]]';
    let response;
    globalThis.__host_reply = (id, reply) => {
        if (id !== 'bench') throw Error('Wrong reply id');
        response = reply;
    };
    measure('hostAdd', 2048, () => {
        response = undefined;
        globalThis.__crossbind_receive('bench', message, 1, 'app');
        return response;
    }, () => '[0,42]');
    measure('encodeRequest', 2048, () => JSON.stringify(['call', 0, ['benchAdd'], [17, 25]]), () => message);
    measure('decodeReply', 2048, () => JSON.parse(response)[1], () => 42);
    const receive = text => {
        response = undefined;
        globalThis.__crossbind_receive('bench', text, 1, 'app');
        return response;
    };
    const echo = JSON.stringify(['call', 0, ['benchEcho'], ['İstanbul 🧭']]);
    measure('hostEcho', 2048, () => receive(echo), () => '[0,"İstanbul 🧭"]');
    const handle = JSON.parse(receive('["new",0,["BenchCounter"],[42]]'))[1].v;
    if (!Number.isInteger(handle)) throw Error('Missing host handle');
    try {
        const increment = JSON.stringify(['call', handle, ['increment'], [0]]);
        measure('hostMethod', 2048, () => receive(increment), () => '[0,42]');
    } finally { receive(JSON.stringify(['release', 0, [], [[handle]]])); }
    measure('utf8', 2048, () => module.benchEcho('İstanbul 🧭'), () => 'İstanbul 🧭');
    const counter = new module.BenchCounter(7);
    try {
        measure('field', 2048, () => counter.value, () => 7);
        measure('method', 2048, () => counter.increment(1), i => 8 + i);
    } finally { counter.delete(); }
    const add = (a, b) => a + b;
    try {
        measure('callback', 2048, i => module.benchCallback(add, i, 2), i => i + 2);
    } finally { module.releaseCallback(add); }
    const reenter = (a, b) => module.benchAdd(a, b);
    try {
        measure('reentry', 2048, i => module.benchCallback(reenter, i, 2), i => i + 2);
    } finally { module.releaseCallback(reenter); }
    const n = 1048576;
    const input = new Uint8Array(n + 2).subarray(1, n + 1).fill(17);
    const buffer = module.allocBuffer(n);
    try {
        measure('write-1048576', 1, () => module.writeBuffer(buffer, input), () => undefined);
        measure('read-1048576', 1, () => module.readBuffer(buffer, n)[n - 1], () => 17);
        measure('length-1048576', 2048, () => module.benchLength(buffer, n), () => n);
        measure('sum-1048576', 1, () => module.benchSum(buffer, n), () => n * 17);
    } finally { buffer.delete(); }
    let thrown = false;
    try { module.benchFail(); } catch (error) { thrown = String(error).includes('bench failure'); }
    if (!thrown) throw Error('Expected synchronous failure');
    globalThis.__benchReport = JSON.stringify({ firstMs, mode: 'sync', timings });
})(globalThis.Module, globalThis.__benchClock);

import assert from 'node:assert/strict';
import { checkTurn } from './src/callbacks.mjs';
import { once } from 'node:events';
import { createRequire } from 'node:module';
import { isMainThread, parentPort, Worker, workerData } from 'node:worker_threads';

const refused = /another Node environment/;

if (isMainThread) {
    async function start(seed) {
        const worker = new Worker(new URL(import.meta.url), { workerData: seed });
        const [message] = await once(worker, 'message');
        assert.equal(message, 'ready');
        return worker;
    }

    const owner = await start(17);
    try {
        await assert.rejects(start(18).then(worker => worker.terminate()), refused);
        const done = once(owner, 'message');
        owner.postMessage('again');
        assert.deepEqual(await done, ['ok']);
    } finally {
        await owner.terminate();
    }
    // A platform that unloads the library may actually register fresh
    // bindings. A resident image cannot hand back a half-empty module.
    const next = await start(19).catch(error => {
        assert.match(error.message, refused);
        return null;
    });
    if (next) await next.terminate();
    console.log('Native ownership passed');
} else {
    const load = createRequire(import.meta.url)('./dist/crossbind-binding-bench.native.cjs');
    const m = load.sync();
    assert.equal(await load(), m);
    await checkTurn(m, false);
    function check() {
        const counter = new m.BenchCounter(workerData);
        const nested = (a, b) => m.benchAdd(a, b);
        const fail = () => m.benchFail();
        try {
            assert.equal(m.benchCallback(nested, 19, 23), 42);
            assert.throws(() => m.benchCallback(fail, 1, 2), /bench failure/);
            assert.equal(counter.increment(1), workerData + 1);
        } finally {
            counter.delete();
            assert.ok(m.releaseCallback(nested));
            assert.ok(m.releaseCallback(fail));
        }
    }
    check();
    parentPort.once('message', () => {
        check();
        parentPort.postMessage('ok');
    });
    parentPort.postMessage('ready');
}

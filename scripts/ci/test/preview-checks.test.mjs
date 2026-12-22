import assert from 'node:assert/strict';
import test from 'node:test';
import { newKey, standInSource, unreachableSource } from '../../../e2e/app-projects/e2e/cloud.mjs';
import { appPageLoaded, previewEnds } from '../../../e2e/app-projects/e2e/endpoint.mjs';
import { tool } from '../../../e2e/app-projects/e2e/tools.mjs';
import { runSteps } from '../../../e2e/app-preview/src/project-steps.js';

test('Simulator startup and page load have separate clocks and ignore earlier launches', async () => {
    const page = { role: 'app', event: 'page' };
    const loaded = { role: 'app', loaded: 'crossbind://app' };
    const waits = [];
    const endpoint = {
        notes: [loaded, { ...page, role: 'project' }],
        async waitForNote(matches, ms) {
            waits.push(ms);
            const note = waits.length === 1 ? page : loaded;
            assert.ok(matches(note));
            this.notes.push(note);
            return note;
        },
    };
    assert.equal(await appPageLoaded(endpoint, 1, 20, 30), loaded);
    assert.deepEqual(waits, [30, 20]);
    // The JS report may itself be the first sign of startup.
    assert.equal(await appPageLoaded(endpoint, 3, 20, 30), loaded);
    assert.deepEqual(waits, [30, 20]);
});

test('a preview end can be held or arrive on either side of the app load report', async () => {
    const ended = { message: 'Sign in' };
    const live = { role: 'app', event: 'ended', ended };
    const notes = [live, { ...live, role: 'project' }];
    let waits = 0;
    const endpoint = {
        notes,
        async waitForNote(matches) {
            waits++;
            assert.ok(matches(live));
            notes.push(live);
        },
    };
    assert.deepEqual(await previewEnds(endpoint, 1, [ended]), [ended]);
    assert.equal(waits, 0);
    assert.deepEqual(await previewEnds(endpoint, 1, []), [ended]);
    assert.equal(waits, 1);
    // A report already in the log must not start another wait.
    assert.deepEqual(await previewEnds(endpoint, 1, []), [ended]);
    assert.equal(waits, 1);
    // The caller must still be able to reject duplicate deliveries.
    assert.deepEqual(await previewEnds(endpoint, 1, [ended]), [ended, ended]);
});

test('the offline preview address stays reserved while other sources start', async (t) => {
    const offline = await unreachableSource('127.0.0.1');
    t.after(() => offline.close());
    const online = await standInSource('127.0.0.1', { key: newKey(), answer: () => null });
    t.after(() => online.close());
    assert.notEqual(offline.address, online.address);
    await assert.rejects(fetch(`http://${offline.address}/__crossbind/session`), /fetch failed/);
    assert.equal(online.asked.length, 0);
});

test('a tool runs beside the run, and says why it failed or that it did not end', async () => {
    const node = (code, ms) => tool(process.execPath, ['-e', code], ms);
    let isAnswering = false;
    setTimeout(() => {
        isAnswering = true;
    }, 10);
    assert.equal(await node('setTimeout(() => console.log("done"), 200)'), 'done');
    assert.ok(isAnswering);
    await assert.rejects(node('console.error("no device is booted"); process.exit(3)'), /failed: no device is booted$/);
    await assert.rejects(node('setInterval(() => {}, 1000)', 300), /did not end in 0\.3 s$/);
});

test('a project page asks for its next step again once a request ran out of time, and ends on any other failure', async (t) => {
    Object.assign(globalThis, { location: { origin: 'https://project', pathname: '/' }, history: { length: 1 } });
    t.after(() => ['location', 'history', 'crossbindE2e'].forEach((name) => delete globalThis[name]));
    const asked = [];
    const answering =
        (...nexts) =>
        async (name, { path }) => {
            asked.push(path);
            const next = path === '/next' ? nexts.shift() : null;
            if (next instanceof Error) throw next;
            return { status: 200, text: JSON.stringify(next) };
        };
    const late = new Error('crossbind: the answer took over 60 s');
    await runSteps(answering(late, late, { do: 'stop', id: 1 }), {});
    assert.deepEqual(asked.slice(-4), ['/next', '/next', '/next', '/report']);
    await assert.rejects(runSteps(answering(new Error('Connection refused')), {}), /Connection refused/);
});

import assert from 'node:assert/strict';
import test from 'node:test';
import { newKey, standInSource, unreachableSource } from '../../../e2e/app-projects/e2e/cloud.mjs';
import { appPageLoaded, previewEnds } from '../../../e2e/app-projects/e2e/endpoint.mjs';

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

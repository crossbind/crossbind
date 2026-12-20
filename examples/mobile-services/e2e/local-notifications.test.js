import assert from 'node:assert/strict';
import test from 'node:test';
import { parseHTML } from 'linkedom';
import { build } from 'vite';
import * as sdk from '@crossbind/extension-local-notifications/page';
import { launch } from './test.mjs';

test('permission gates scheduling, while cancel always targets the same reminder', async (t) => {
    let allowed = false;
    const { calls, click, el, coverage } = await launch(t, build, parseHTML, sdk, 'services/local-notifications', (name) => {
        if (name === 'local-notifications.requestPermission') return allowed;
    });
    await click('cancel');
    const id = calls[0].options.id;
    assert.equal(id, 'crossbind-demo-break');
    await click('permission');
    assert.ok(el('schedule').disabled);
    allowed = true;
    await click('permission');
    assert.ok(!el('schedule').disabled);
    for (const delay of ['-5', '30.5', '86401']) {
        el('seconds').value = delay;
        await click('schedule');
    }
    el('seconds').value = '45';
    el('body').value = ' ';
    await click('schedule');
    assert.equal(calls.length, 3);
    el('body').value = 'Take a walk';
    const before = Date.now();
    await click('schedule');
    const { at, ...message } = calls.at(-1).options;
    assert.deepEqual(message, { id, title: 'Time for a break', body: 'Take a walk' });
    assert.ok(at >= before + 45000 && at <= Date.now() + 45000);
    el('title').value = 'Updated';
    await click('schedule');
    assert.equal(calls.at(-1).options.id, id);
    assert.equal(calls.at(-1).options.title, 'Updated');
    await click('cancel');
    assert.deepEqual(calls.at(-1), { name: 'local-notifications.cancel', options: { id } });
    coverage();
});

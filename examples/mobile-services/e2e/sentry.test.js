import assert from 'node:assert/strict';
import test from 'node:test';
import { parseHTML } from 'linkedom';
import { build } from 'vite';
import * as sdk from '@crossbind/extension-sentry/page';
import { launch } from './test.mjs';

test('Sentry rejects private DSNs and distinguishes messages from handled exceptions', async (t) => {
    let result = 'message-id';
    const { calls, el, click, coverage } = await launch(t, build, parseHTML, sdk, 'services/sentry', () => result);
    for (const dsn of ['bad', 'https://public:private@example.test/1', 'http://public@example.test/1']) {
        el('dsn').value = dsn;
        await click('connect');
        assert.ok(el('workspace').hidden);
    }
    assert.equal(calls.length, 0);
    const dsn = 'https://public@example.test/1';
    el('dsn').value = dsn;
    await click('connect');
    assert.deepEqual(calls[0].options, { dsn });
    assert.equal(el('dsn').value, '');
    el('message').value = 'private-text';
    await click('messageButton');
    assert.deepEqual(calls.at(-1), { name: 'sentry.captureMessage', options: { message: 'private-text' } });
    assert.equal(el('eventId').textContent, 'message-id');
    result = 'exception-id';
    await click('exceptionButton');
    assert.deepEqual(calls.at(-1), { name: 'sentry.captureException', options: { message: 'private-text' } });
    assert.equal(el('eventId').textContent, 'exception-id');
    await click('dismiss');
    assert.ok(el('result').hidden);
    result = '0'.repeat(32);
    await click('messageButton');
    assert.equal(el('eventId').textContent, '');
    assert.match(el('status').textContent, /No event ID/);
    assert.doesNotMatch(el('log').textContent, /private-|example.test|exception-id/);
    coverage();
});

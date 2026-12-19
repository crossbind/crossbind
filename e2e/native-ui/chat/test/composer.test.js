import { test } from 'node:test';
import assert from 'node:assert/strict';
import bindComposer from '../src/composer.js';

function setup() {
    const input = { style: {}, value: '', setAttribute() {}, removeAttribute() {} };
    const form = { elements: { text: input } };
    const events = [];
    const { promise, resolve } = Promise.withResolvers();
    const open = (mount) => bindComposer(form, mount, promise, () => events.push('feedback'));
    const ready = () => resolve({ chat: { send: (text) => events.push(text) }, list: { sent: () => events.push('sent') } });
    return { form, input, events, open, ready };
}

test('early native submissions keep order without erasing the next draft', async () => {
    const { form, input, events, open, ready } = setup();
    let emit;
    await open(async (_, { onMessage }) => {
        emit = onMessage;
        return { submit: () => emit({ kind: 'submit', value: 'second' }) };
    });
    assert.equal(input.disabled, true);
    const first = emit({ kind: 'submit', value: ' first ' });
    const second = form.onsubmit({ preventDefault() {} });
    emit({ kind: 'change', value: 'İstanbul 🌙' });
    assert.deepEqual(events, []);
    ready();
    await Promise.all([first, second]);
    assert.deepEqual(events, ['first', 'sent', 'feedback', 'second', 'sent', 'feedback']);
    assert.equal(input.value, 'İstanbul 🌙');
});

test('web input also accepts early submissions and recovers from a failed native mount', async (t) => {
    t.mock.method(console, 'warn', () => {});
    for (const mount of [null, async () => { throw new Error('unsupported'); }]) {
        const { form, input, events, open, ready } = setup();
        await open(mount);
        assert.equal(input.disabled, false);
        input.value = 'hello';
        const sent = form.onsubmit({ preventDefault() {} });
        assert.equal(input.value, '');
        assert.deepEqual(events, []);
        ready();
        await sent;
        assert.deepEqual(events, ['hello', 'sent', 'feedback']);
    }
});

import assert from 'node:assert/strict';
import test from 'node:test';
import { setImmediate as nextTurn } from 'node:timers/promises';
import { XR } from '@crossbind/extension-xr';
import { lights, supportedMode } from './lights.js';

test('the headset reports which optional features made it into the session', async () => {
    assert.equal(lights(() => {}).get('mode'), undefined);
    for (const [hands, passthrough, expected, count] of [
        [true, true, 'HANDS ON   PASSTHROUGH ON', 1],
        [true, false, 'HANDS ON   PASSTHROUGH OFF', 2],
        [false, true, 'HANDS OFF   PASSTHROUGH ON', 3],
        [false, false, 'HANDS OFF   PASSTHROUGH OFF', 3],
    ]) {
        let probes = 0;
        const mode = await supportedMode(async options => {
            ++probes;
            assert.equal(options.backend, 'native');
            return (!options.handTracking || hands) && (!options.passthrough || passthrough);
        });
        assert.equal(probes, count);
        assert.equal(mode.backend, 'native');
        assert.equal(lights(() => {}, mode).get('mode').text, expected);
    }
});

// Use the public XR API right through to the messages an installed app gets.
test('controller events light the cubes, update the label and end the native session', async t => {
    let send, scene;
    const { promise, resolve } = Promise.withResolvers();
    globalThis.__crossbind_page_api = {
        takesMessages: true,
        app(name, options, { onMessage }) {
            if (name === 'openxr.start') {
                send = onMessage;
                send({ session: '1' });
                return promise;
            }
            assert.equal(options.session, '1');
            if (name === 'openxr.end') return resolve();
            assert.equal(name, 'openxr.render');
            scene = options.scene;
        },
    };
    t.after(() => { delete globalThis.__crossbind_page_api; });
    const session = await XR.start({ backend: 'native' });
    session.render(lights(() => session.end()));
    const object = id => scene.objects.find(node => node.id === id);
    const off = object('light-0').color;
    for (let i = 0; i < 3; ++i) send({ select: 'light-' + i });
    await nextTurn();
    for (let i = 0; i < 3; ++i) assert.notEqual(object('light-' + i).color, off);
    assert.equal(object('label').text, 'All lights on!');
    send({ select: 'light-1' });
    await nextTurn();
    assert.equal(object('light-1').color, off);
    assert.equal(object('label').text, '2 of 3 lights on');
    assert.equal(session.ended, false);
    send({ select: 'exit-label' });
    await nextTurn();
    assert.equal(session.ended, true);
});

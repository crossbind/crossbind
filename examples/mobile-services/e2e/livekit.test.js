import assert from 'node:assert/strict';
import test from 'node:test';
import { parseHTML } from 'linkedom';
import { build } from 'vite';
import * as sdk from '@crossbind/extension-livekit/page';
import { launch } from './test.mjs';

test('LiveKit joins receive-only, publishes on request and detaches tracks on exit', async (t) => {
    const calls = [];
    const events = {};
    let detached = 0;
    const track = {
        attach: () => window.document.createElement('video'),
        detach() { detached++; },
    };
    class Room {
        remoteParticipants = new Map();
        localParticipant = {
            videoTrackPublications: new Map(),
            setMicrophoneEnabled(enabled) { calls.push(['mic', enabled]); },
            setCameraEnabled: (enabled) => {
                calls.push(['camera', enabled]);
                this.localParticipant.videoTrackPublications.set('camera', { track });
            },
        };
        async connect(url, token) {
            calls.push([url, token]);
            if (token === 'expired') throw new Error('expired secret');
        }
        on(name, callback) { events[name] = callback; }
        off(name, callback) { if (events[name] === callback) delete events[name]; }
        startAudio() { calls.push('audio'); }
        async disconnect() {
            calls.push('disconnect');
            events.disconnected?.();
        }
    }
    const { click, el, window } = await launch(t, build, parseHTML, sdk, 'services/livekit', assert.fail, {
        provider: { id: 'livekit-client', name: 'Room', implementation: Room },
    });
    assert.deepEqual(Object.keys(sdk), ['connect']);
    el('url').value = 'http://example.com';
    el('token').value = 'expired';
    await click('join');
    assert.equal(calls.length, 0);
    const url = 'wss://rooms.example.com';
    el('url').value = url;
    await click('join');
    assert.deepEqual(calls, [[url, 'expired'], 'disconnect']);
    el('token').value = 'secret';
    await click('join');
    assert.deepEqual(calls.slice(2), [[url, 'secret']]);
    assert.equal(el('token').value, '');
    events.trackSubscribed(track);
    assert.equal(el('tracks').childElementCount, 1);
    events.trackUnsubscribed(track);
    assert.equal(detached, 1);
    await click('audio');
    await click('leave');
    assert.deepEqual(calls.slice(-2), ['audio', 'disconnect']);
    assert.equal(el('state').textContent, 'Disconnected');
    el('token').value = 'secret';
    el('microphone').checked = true;
    el('camera').checked = true;
    await click('join');
    assert.deepEqual(calls.slice(-2), [['mic', true], ['camera', true]]);
    assert.equal(el('tracks').childElementCount, 1);
    window.dispatchEvent(new window.Event('pagehide'));
    assert.equal(detached, 2);
    assert.equal(calls.at(-1), 'disconnect');
    assert.equal(el('tracks').childElementCount, 0);
    assert.doesNotMatch(el('log').textContent, /secret|expired/);
});

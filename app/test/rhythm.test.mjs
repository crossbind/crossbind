import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ENDED } from '../src/relay.js';
import { NO_HAPTICS, playRhythm } from '../src/rhythm.js';

// A rhythm played with the taps and the waits noted in order, each wait running `onWait`.
function player(onWait = () => {}) {
    const played = [];
    return {
        played,
        impact: async (weight) => { played.push(weight); },
        sleep: async (ms) => {
            played.push(ms);
            onWait(played);
        },
    };
}

test('a dot taps lightly, a dash heavily and longer, and a space is a pause', async () => {
    const { played, ...given } = player();
    await playRhythm({ ...given, pattern: '.- .', ended: new AbortController().signal });
    assert.deepEqual(played, ['light', 150, 'heavy', 350, 350, 'light', 150]);
});

test('a run that ends stops its rhythm at the next beat', async () => {
    const run = new AbortController();
    const { played, ...given } = player((heard) => heard.length === 2 && run.abort());
    await assert.rejects(playRhythm({ ...given, pattern: '...', ended: run.signal }), { message: ENDED });
    assert.deepEqual(played, ['light', 150]);
});

test('a device with no haptics says so and plays nothing', async () => {
    const { played, ...given } = player();
    await assert.rejects(playRhythm({ ...given, impact: null, pattern: '.', ended: new AbortController().signal }), { message: NO_HAPTICS });
    assert.deepEqual(played, []);
});

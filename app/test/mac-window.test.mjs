import assert from 'node:assert/strict';
import test from 'node:test';
import { captureWindow } from '../e2e/mac-window.mjs';

const lostWindow = Object.assign(new Error('screencapture failed'), { stderr: 'could not create image from window\n' });

test('a lost window is looked up again for the same app while the page holds the shot', async () => {
    const windows = ['29\n', '42\n'];
    const shots = [];
    await captureWindow(123, 'waiting.png', async (command, args) => {
        if (command === 'osascript') {
            assert.match(args.at(-1), /kCGWindowOwnerPID === 123\b/);
            return { stdout: windows.shift() };
        }
        assert.equal(command, 'screencapture');
        shots.push(args);
        if (shots.length === 1) throw lostWindow;
    });
    assert.deepEqual(shots, [['-o', '-x', '-l29', 'waiting.png'], ['-o', '-x', '-l42', 'waiting.png']]);
});

test('a persistent window failure, a timeout and unrelated errors still fail the shot', async () => {
    for (const [failure, expected] of [[lostWindow, 2], [new Error('timeout'), 1], [Object.assign(new Error('denied'), { stderr: 'permission denied' }), 1]]) {
        let shots = 0;
        await assert.rejects(captureWindow(123, 'waiting.png', async (command) => {
            if (command === 'osascript') return { stdout: '29' };
            shots += 1;
            throw failure;
        }), (error) => error === failure);
        assert.equal(shots, expected);
    }
});

test('an app with no visible window never falls back to the entire display', async () => {
    await assert.rejects(captureWindow(123, 'waiting.png', async (command) => {
        assert.equal(command, 'osascript');
        return { stdout: '' };
    }), /No visible window for app 123/);
});

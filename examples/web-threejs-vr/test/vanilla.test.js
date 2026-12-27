import assert from 'node:assert/strict';
import test from 'node:test';
import { XR } from '@crossbind/extension-xr';
import { mount } from '../src/vanilla.js';
import { bars, prompt } from '../src/ripple.js';

test('selection, denied access, and headset exit keep the interactive preview usable', async t => {
    globalThis.window = new EventTarget();
    globalThis.document = { createElement: () => ({}) };
    t.after(() => { delete globalThis.window; delete globalThis.document; });

    let deny = true;
    const sessions = [];
    t.mock.method(XR, 'start', async ({ mode }) => {
        if (deny && mode === 'immersive-vr') throw new Error('Access denied');
        const session = {
            mode,
            onError() {},
            onEnd(callback) { this.exit = callback; },
            onFrame(callback) { this.frame = callback; },
            render(scene) { this.scene = scene; },
            async end() { this.ended = true; await this.exit?.(); },
        };
        sessions.push(session);
        return session;
    });

    const canvas = { clientWidth: 600, clientHeight: 400 };
    let enter;
    const controls = { append(button) { enter = button; } };
    const wave = { pluck: t.mock.fn(), frame: t.mock.fn() };
    const report = t.mock.fn();
    await mount({ canvas, controls, supported: true, wave, report });

    const [desktop] = sessions;
    desktop.scene.get(bars[12].id).onSelect();
    assert.deepEqual(wave.pluck.mock.calls[0].arguments, [12]);
    desktop.frame(100);
    assert.deepEqual(wave.frame.mock.calls[0].arguments, [100, desktop.scene, 1.5]);

    await enter.onclick();
    assert.match(report.mock.calls[0].arguments[0].message, /Access denied/);
    assert.equal(enter.disabled, false);
    assert.equal(sessions.length, 1);
    assert.ok(!desktop.ended);

    deny = false;
    await enter.onclick();
    const vr = sessions[1];
    assert.ok(desktop.ended);
    assert.equal(vr.mode, 'immersive-vr');
    assert.ok(vr.scene.snapshot().objects.some(node => node.text === prompt));

    await vr.end();
    assert.equal(enter.disabled, false);
    assert.equal(sessions[2].mode, 'preview');
    assert.equal(sessions[2].scene.snapshot().objects.length, bars.length);
    assert.equal(report.mock.callCount(), 1);
});

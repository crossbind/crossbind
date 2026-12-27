import assert from 'node:assert/strict';
import test from 'node:test';
import { bars, ripple } from '../src/ripple.js';

function fixture(reducedMotion) {
    const scene = new Map(bars.map(({ id }) => [id, {}]));
    const calls = [];
    const wave = ripple({ height(...args) { calls.push(args); return 0.25; } }, reducedMotion);
    function frame(ms, aspect) {
        calls.length = 0;
        wave.frame(ms, scene, aspect);
        return calls[0];
    }
    return { wave, scene, calls, frame };
}

test('each pluck starts at the selected string coordinate and resets the elapsed time', () => {
    const { wave, frame, calls } = fixture(false);
    assert.equal(frame(0)[3], -1);
    assert.equal(calls.length, bars.length);
    wave.pluck(4);
    const [, , source, age] = frame(750);
    assert.equal(source, calls[4][0]);
    assert.equal(age, 0);
    assert.equal(frame(2000)[3], 1.25);
    wave.pluck(13);
    assert.equal(frame(2100)[3], 0);
    assert.equal(calls[0][2], calls[13][0]);
});

test('reduced motion stops the idle wave while intentional plucks still propagate', () => {
    const { wave, frame } = fixture(true);
    frame(0);
    wave.pluck(1);
    frame(100);
    const [, time, , age] = frame(2100);
    assert.equal(time, 0);
    assert.equal(age, 2);
    wave.setDrift(true);
    assert.equal(frame(2600)[1], 0.5);
});

test('a portrait preview fits the full wave and immersion restores fixed world scale', () => {
    const { scene, frame } = fixture(false);
    frame(0, 0.55);
    for (const [id, node] of scene) {
        const [x, y, z] = node.position;
        assert.ok(Math.abs(x) + 0.1 < -z * 0.55 * Math.tan(65 * Math.PI / 360), id);
        assert.equal(y, 1.85);
        assert.ok(node.rotation.every(Number.isFinite));
    }
    frame(16);
    for (const node of scene.values()) assert.ok(Math.abs(node.position[2] + 3) < 0.21);
});

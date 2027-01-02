import { test } from 'node:test';
import assert from 'node:assert/strict';

process.env.CROSSBIND_PLATFORM = 'android';
globalThis.__crossbind_device = { platform: 'android', formFactor: 'tv' };
const { load, view } = await import('./rendered.mjs');
const { h, render } = await load('preact');
const { default: Bench } = await load('/src/Bench.jsx');
const { SAMPLES } = await load('@crossbind/learn/src/samples.js');

test('code wraps on a TV, in both of the editor\'s layers', () => {
    const sample = Object.values(SAMPLES)[0];
    const runner = { phase: 'idle', lines: [], notice: null, buildLog: '', run: async () => 'done', stop() {} };
    render(h(Bench, { sample, project: sample.project, runner, offWords: 'Off', account: null, left: null }), view);
    const field = view.querySelector('.code textarea');
    for (const layer of [field, field.previousElementSibling]) {
        assert.equal(layer.style.whiteSpace, 'pre-wrap');
        assert.equal(layer.style.overflowWrap, 'anywhere');
    }
});

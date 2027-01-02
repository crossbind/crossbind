import { test } from 'node:test';
import assert from 'node:assert/strict';
import { load, view } from './rendered.mjs';

const { h, render } = await load('preact');
const { default: Bench } = await load('/src/Bench.jsx');
const { SAMPLES } = await load('@crossbind/learn/src/samples.js');

const sample = Object.values(SAMPLES)[0];
function runIn(phase, props = {}) {
    const runner = { phase, lines: [], notice: null, buildLog: '', run: async () => 'done', stop() {} };
    render(h(Bench, { sample, project: sample.project, runner, offWords: 'Off', account: null, left: null, ...props }), view);
    return view.querySelector('.run');
}

test('Run keeps the focus while what it started loads, compiles and runs: one button all along, never off', () => {
    const button = runIn('idle');
    for (const phase of ['loading', 'compiling', 'running', 'idle']) {
        assert.equal(runIn(phase), button, phase);
        assert.equal(button.hasAttribute('disabled'), false, `${phase} takes the focus from Run`);
        assert.equal(button.getAttribute('aria-disabled'), phase === 'loading' || phase === 'compiling' ? 'true' : null, phase);
    }
});

test('code keeps its lines whole off a TV', () => {
    runIn('idle');
    const field = view.querySelector('.code textarea');
    for (const layer of [field, field.previousElementSibling]) assert.equal(layer.style.whiteSpace, 'pre');
});

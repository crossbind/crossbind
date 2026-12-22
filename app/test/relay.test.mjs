import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { SAMPLE_LIST } from '@crossbind/learn/src/sampleList.js';
import { DEVICE_PART, DEVICE_STEPS, namesOf } from '../src/device.js';
import { appPrebuilt } from '../src/parts.js';
import {
    ENDED, MOST_CALLS, RELAYED, askedWords, deniedWords, madeOptions, relayRun,
} from '../src/relay.js';

test("the relay passes on these functions and nothing else of the app's", () => {
    assert.deepEqual(Object.keys(RELAYED).sort(), ['actions.show', 'camera', 'clipboard.writeText', 'dialog.message', 'haptics.impact', 'sheet.present']);
    assert.deepEqual(DEVICE_STEPS.map(({ sample, names }) => [sample, names]), [
        ['dialog', ['dialog.message']], ['clipboard', ['clipboard.writeText']], ['camera', ['camera']],
        ['form', ['sheet.present']], ['menu', ['actions.show']], ['rhythm', ['haptics.impact']],
    ]);
});

test("Learn's own part follows the tutorial's, each step naming functions the relay passes on, its files the app's own", () => {
    assert.ok(DEVICE_STEPS.length > 0);
    for (const step of DEVICE_STEPS) {
        assert.equal(step.part, DEVICE_PART);
        assert.ok(step.names.length > 0 && step.names.every((name) => Object.hasOwn(RELAYED, name)), `${step.sample}: ${step.names}`);
        assert.ok(!SAMPLE_LIST.some(({ id }) => id === step.sample), `${step.sample} is a sample of the site's too`);
        assert.deepEqual(appPrebuilt(step.sample), { script: `/samples/${step.sample}/sample.js`, wasm: `/samples/${step.sample}/sample.wasm`, imports: `/samples/${step.sample}/imports.json` });
        for (const file of ['main.js', 'native/native.h', 'native/native.cpp']) assert.ok(existsSync(new URL(`../../tooling/learn/src/device/${step.sample}/${file}`, import.meta.url)), `${step.sample}/${file}`);
    }
    assert.deepEqual(namesOf('function'), []);
});

test("a step's question and its refusal say what it would do", () => {
    assert.equal(askedWords('dialog.message'), 'This step asks to show a dialog.');
    assert.equal(askedWords('clipboard.writeText'), 'This step asks to write to the clipboard.');
    assert.equal(deniedWords('dialog.message'), 'This step was not allowed to show a dialog.');
    assert.equal(deniedWords('clipboard.writeText'), 'This step was not allowed to write to the clipboard.');
    assert.equal(askedWords('camera'), 'This step asks to use the camera.');
    assert.equal(deniedWords('camera'), 'This step was not allowed to use the camera.');
    assert.equal(askedWords('sheet.present'), 'This step asks to show a form.');
    assert.equal(askedWords('actions.show'), 'This step asks to show a menu.');
    assert.equal(askedWords('haptics.impact'), 'This step asks to play a rhythm you feel.');
    assert.equal(deniedWords('haptics.impact'), 'This step was not allowed to play a rhythm you feel.');
});

test('the page makes what it passes on from the fields it knows, each checked, and never passes the frame\'s object', () => {
    const given = { message: 'hello' };
    const { made } = madeOptions('dialog.message', given);
    assert.deepEqual(made, { message: 'hello' });
    assert.notEqual(made, given);
    assert.deepEqual(madeOptions('dialog.message', { message: 'x'.repeat(500) }).made, { message: 'x'.repeat(500) });
    assert.equal(madeOptions('dialog.message', { message: 'x'.repeat(501) }).refused, 'dialog.message takes a message of 500 characters at most.');
    assert.equal(madeOptions('dialog.message', { message: 'hi', title: 'Hi' }).refused, 'dialog.message takes no title.');
    assert.equal(madeOptions('dialog.message', { message: 'hi', buttons: ['OK'] }).refused, 'dialog.message takes no buttons.');
    assert.equal(madeOptions('dialog.message', {}).refused, 'dialog.message takes its message as a string.');
    assert.equal(madeOptions('dialog.message', { message: 7 }).refused, 'dialog.message takes its message as a string.');
    assert.equal(madeOptions('clipboard.writeText', { text: 'y'.repeat(10001) }).refused, 'clipboard.writeText takes a text of 10,000 characters at most.');
    assert.deepEqual(madeOptions('clipboard.writeText', { text: 'y'.repeat(10000) }).made, { text: 'y'.repeat(10000) });
    assert.equal(madeOptions('clipboard.writeText').refused, 'clipboard.writeText takes its text as a string.');
    assert.deepEqual(madeOptions('camera'), { made: {} });
    assert.deepEqual(madeOptions('camera', {}), { made: {} });
    assert.equal(madeOptions('camera', { facingMode: 'user' }).refused, 'camera takes no facingMode.');
    assert.equal(madeOptions('camera', { video: true }).refused, 'camera takes no video.');
});

test("a menu's choices are a short list of different texts, and a rhythm dots, dashes and spaces alone", () => {
    const listWords = 'actions.show takes its items as a list of 1 to 10 different texts, each of 60 characters at most.';
    const items = ['Mars', 'Venus'];
    const { made } = madeOptions('actions.show', { title: 'A planet', items });
    assert.deepEqual(made, { title: 'A planet', items: ['Mars', 'Venus'] });
    assert.notEqual(made.items, items);
    for (const refused of [undefined, 'Mars', [], ['Mars', 'Mars'], ['Mars', 7], ['Mars', ' '], ['x'.repeat(61)], Array.from({ length: 11 }, (_, at) => `${at}`)]) {
        assert.equal(madeOptions('actions.show', { title: 'A planet', items: refused }).refused, listWords, JSON.stringify(refused));
    }
    assert.equal(madeOptions('actions.show', { title: 'x'.repeat(81), items }).refused, 'actions.show takes a title of 80 characters at most.');
    assert.deepEqual(madeOptions('sheet.present', { title: 'A year', input: 'Year' }).made, { title: 'A year', input: 'Year' });
    assert.equal(madeOptions('sheet.present', { title: 'A year', input: 'Year', content: [] }).refused, 'sheet.present takes no content.');
    assert.deepEqual(madeOptions('haptics.impact', { pattern: '... --- ...' }).made, { pattern: '... --- ...' });
    assert.equal(madeOptions('haptics.impact', { pattern: 'SOS' }).refused, 'haptics.impact takes a pattern of dots, dashes and spaces.');
    assert.equal(madeOptions('haptics.impact', { pattern: '' }).refused, 'haptics.impact takes a pattern of dots, dashes and spaces.');
    assert.equal(madeOptions('haptics.impact', { pattern: '.'.repeat(61) }).refused, 'haptics.impact takes a pattern of 60 characters at most.');
});

// A relay of one run whose questions the test answers: each question asked is noted, and answered by `answers`.
function runOf(names, answers = {}) {
    const asked = [];
    const performed = [];
    const waiting = [];
    const run = relayRun({
        names,
        ask: (name) => new Promise((resolve) => {
            asked.push(name);
            if (name in answers) resolve(answers[name]);
            else waiting.push({ name, resolve });
        }),
        perform: async (name, made) => {
            performed.push([name, made]);
        },
    });
    return {
        run, asked, performed, waiting,
    };
}

test("a name off the step's list is refused in words, with no question and no call", async () => {
    const { run, asked, performed } = runOf(['dialog.message'], { 'dialog.message': true, 'clipboard.writeText': true, camera: true });
    await assert.rejects(run.call('clipboard.readText', {}), { message: 'This step does not call clipboard.readText.' });
    await assert.rejects(run.call('learn.camera'), { message: 'This step does not call learn.camera.' });
    await assert.rejects(run.call('toString'), { message: 'This step does not call toString.' });
    await assert.rejects(run.call('camera'), { message: 'This step does not call camera.' });
    assert.deepEqual([asked, performed], [[], []]);
});

test('its user is asked once a run and a name, and the call gets what the page made, nothing of the system\'s', async () => {
    const { run, asked, performed } = runOf(['dialog.message'], { 'dialog.message': true });
    assert.equal(await run.call('dialog.message', { message: 'one' }), undefined);
    await run.call('dialog.message', { message: 'two' });
    assert.deepEqual(asked, ['dialog.message']);
    assert.deepEqual(performed, [['dialog.message', { message: 'one' }], ['dialog.message', { message: 'two' }]]);
});

test("Don't Allow refuses that call and each later one of that name in the run, with no question again", async () => {
    const { run, asked, performed } = runOf(['dialog.message'], { 'dialog.message': false });
    await assert.rejects(run.call('dialog.message', { message: 'a' }), { message: 'This step was not allowed to show a dialog.' });
    await assert.rejects(run.call('dialog.message', { message: 'b' }), { message: 'This step was not allowed to show a dialog.' });
    assert.deepEqual([asked, performed], [['dialog.message'], []]);
    const next = runOf(['dialog.message'], { 'dialog.message': true });
    await next.run.call('dialog.message', { message: 'c' });
    assert.deepEqual(next.asked, ['dialog.message'], 'the next run asks again');
});

test('a run calls a name three times at most: a fourth is refused in words, neither asked nor called', async () => {
    const { run, asked, performed } = runOf(['clipboard.writeText'], { 'clipboard.writeText': true });
    for (let call = 0; call < MOST_CALLS; call += 1) await run.call('clipboard.writeText', { text: `${call}` });
    await assert.rejects(run.call('clipboard.writeText', { text: 'four' }), { message: 'This step has called clipboard.writeText 3 times.' });
    assert.equal(asked.length, 1);
    assert.equal(performed.length, MOST_CALLS);
});

test('a call that names a field the page does not take is refused in words, neither asked nor called', async () => {
    const { run, asked, performed } = runOf(['dialog.message'], { 'dialog.message': true });
    await assert.rejects(run.call('dialog.message', { message: 'hi', kind: 'error' }), { message: 'dialog.message takes no kind.' });
    await assert.rejects(run.call('dialog.message', { message: 'z'.repeat(501) }), { message: 'dialog.message takes a message of 500 characters at most.' });
    assert.deepEqual([asked, performed], [[], []]);
});

test('one question at a time: a call of a second name waits for the first answer, and a call of the same name shares it', async () => {
    const { run, asked, waiting } = runOf(['dialog.message', 'clipboard.writeText']);
    const first = run.call('dialog.message', { message: 'a' });
    const second = run.call('clipboard.writeText', { text: 'b' });
    const again = run.call('dialog.message', { message: 'c' });
    await new Promise((done) => { setTimeout(done, 10); });
    assert.deepEqual(asked, ['dialog.message'], 'the second question came while the first was up');
    waiting.shift().resolve(true);
    await first;
    await again;
    await new Promise((done) => { setTimeout(done, 10); });
    assert.deepEqual(asked, ['dialog.message', 'clipboard.writeText']);
    waiting.shift().resolve(false);
    await assert.rejects(second, { message: 'This step was not allowed to write to the clipboard.' });
});

test('once its run ends nothing is asked or called, a question up then answered or not', async () => {
    const { run, asked, performed, waiting } = runOf(['dialog.message', 'clipboard.writeText']);
    const up = run.call('dialog.message', { message: 'a' });
    const behind = run.call('clipboard.writeText', { text: 'b' });
    await new Promise((done) => { setTimeout(done, 10); });
    run.end();
    waiting.shift().resolve(true);
    await assert.rejects(up);
    await assert.rejects(behind);
    await assert.rejects(run.call('dialog.message', { message: 'late' }));
    assert.deepEqual(asked, ['dialog.message']);
    assert.deepEqual(performed, []);
});

// A run whose functions wait until the test settles them: each call's `done` or `fail`, in the order called.
function waitingRun(names, ask = async () => true) {
    const calls = [];
    const run = relayRun({
        names,
        ask,
        perform: (name) => new Promise((done, fail) => {
            calls.push({ name, done, fail });
        }),
    });
    return { run, calls };
}
const settled = () => new Promise((done) => { setTimeout(done, 10); });

test("while its own dialog is up, from its call until it closed, the app's going inactive does not end the run", async () => {
    const { run, calls } = waitingRun(['dialog.message']);
    assert.equal(run.endsOnInactive(), true);
    const shown = run.call('dialog.message', { message: 'a' });
    await settled();
    assert.deepEqual(calls.map(({ name }) => name), ['dialog.message']);
    assert.equal(run.endsOnInactive(), false, 'the dialog up did not hold the run');
    calls.shift().done();
    await shown;
    assert.equal(run.endsOnInactive(), true, 'the dialog closed still held the run');
});

test("a question up, a clipboard's call waiting, a dialog that failed: none holds the run as the app goes inactive", async () => {
    const asking = [];
    const { run: asked } = waitingRun(['dialog.message'], () => new Promise((resolve) => { asking.push(resolve); }));
    const up = asked.call('dialog.message', { message: 'a' });
    await settled();
    assert.equal(asking.length, 1);
    assert.equal(asked.endsOnInactive(), true, 'a question up held the run');
    asked.end();
    asking.shift()(true);
    await assert.rejects(up);

    const { run, calls } = waitingRun(['dialog.message', 'clipboard.writeText']);
    const writing = run.call('clipboard.writeText', { text: 'b' });
    await settled();
    assert.equal(run.endsOnInactive(), true, "a clipboard's call waiting held the run");
    calls.shift().done();
    await writing;
    const failing = run.call('dialog.message', { message: 'c' });
    await settled();
    calls.shift().fail(new Error('the system showed no dialog'));
    await assert.rejects(failing, { message: 'the system showed no dialog' });
    assert.equal(run.endsOnInactive(), true, 'a dialog that failed still held the run');
});

test("while the system's question of a camera's call is up, the app's going inactive does not end the run", async () => {
    const { run, calls } = waitingRun(['camera']);
    const taken = run.call('camera');
    await settled();
    assert.deepEqual(calls.map(({ name }) => name), ['camera']);
    assert.equal(run.endsOnInactive(), false, "the camera's call waiting did not hold the run");
    calls.shift().done({ width: 1, height: 1, data: new Uint8Array(4) });
    assert.deepEqual(await taken, { width: 1, height: 1, data: new Uint8Array(4) });
    assert.equal(run.endsOnInactive(), true, "the camera's call answered still held the run");
});

test("a call answered after its run ended answers nothing, and the function's signal told it the run ended", async () => {
    const signals = [];
    const pending = [];
    const run = relayRun({
        names: ['camera'],
        ask: async () => true,
        perform: (name, made, ended) => new Promise((done) => {
            signals.push(ended);
            pending.push(done);
        }),
    });
    const taken = run.call('camera');
    await settled();
    assert.equal(signals[0].aborted, false);
    run.end();
    assert.equal(signals[0].aborted, true, "the run's end did not reach the function");
    pending.shift()({ width: 1, height: 1, data: new Uint8Array(4) });
    await assert.rejects(taken, { message: ENDED });
});

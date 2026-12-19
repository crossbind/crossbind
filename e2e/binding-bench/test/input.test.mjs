import assert from 'node:assert/strict';
import test from 'node:test';
import { checkInput, inputTrial } from '../src/input.mjs';

function editor(ids, messages, fail = false) {
    return async (name, options, listener) => {
        assert.equal(name, 'benchprobe.input');
        if (options.action === 'ack') {
            ids.push(options.id);
            if (fail) throw Error('Ack failed');
            return;
        }
        assert.deepEqual(options, { action: 'start', delay: 7 });
        await new Promise(resolve => setImmediate(resolve));
        for (const id of messages) listener.onMessage(id);
        return { id: 3, draw: 4 };
    };
}

test('the edit is acknowledged while work is still pending and both finish', async () => {
    const ids = [];
    const result = await inputTrial(editor(ids, [3]), async () => {
        await new Promise(resolve => setImmediate(resolve));
        assert.deepEqual(ids, [3]);
        return { complete: 16 };
    }, 7);
    assert.deepEqual(result, { id: 3, draw: 4, overlap: true, transfer: 16 });
});

test('an idle edit and an edit after the load finishes are not overlapping', async () => {
    for (const load of [null, async () => ({ complete: 2 })]) {
        const sample = await inputTrial(editor([], [3]), load, 7);
        assert.equal(sample.overlap, false);
        assert.equal(sample.transfer, load ? 2 : 0);
    }
});

test('never accepts missing, stale, duplicated or failed acknowledgements', async () => {
    for (const ids of [[], [2], [3, 3]]) {
        await assert.rejects(inputTrial(editor([], ids), null, 7), /Duplicate|mismatched/);
    }
    await assert.rejects(inputTrial(editor([], [3], true), null, 7), /Ack failed/);
});

function report() {
    const rows = [{ name: 'idle', width: 0, samples: [] }];
    for (const name of ['wide', 'two', 'small', 'budget']) {
        for (const width of [1, 8]) rows.push({ name, width, samples: [] });
    }
    let id = rows.length * 2;
    for (let i = 0; i < 18; ++i) {
        for (let j = 0; j < rows.length; ++j) {
            const row = rows[(i + j) % rows.length];
            row.samples.push({ id: ++id, late: 1, edit: 1, first: 2, answer: 3, draw: 4,
                frames: [16, 17], transfer: row.width ? 20 : 0, overlap: Boolean(row.width) });
        }
    }
    return { state: { visible: true }, rows };
}

test('checks draw order, frame samples and serial numbers even across rotated profiles', () => {
    const data = report();
    checkInput(data);
    const sample = data.rows[4].samples[13];
    // Both states can appear in a single draw.
    sample.first = sample.draw;
    checkInput(data);
    for (const bad of [{ id: sample.id + 1 }, { first: 0 }, { answer: 5 }, { draw: 3 },
        { selection: 2 }, { selection: NaN }, { transfer: 0 }, { frames: [] }, { frames: [NaN] }]) {
        const copy = structuredClone(data);
        Object.assign(copy.rows[4].samples[13], bad);
        assert.throws(() => checkInput(copy), /Invalid input/);
    }
    data.state.visible = false;
    assert.throws(() => checkInput(data), /Missing visible/);
});

import assert from 'node:assert/strict';
import test from 'node:test';
import { remoteFields } from '../src/fields.mjs';

function fixture() {
    let deleted = 0;
    class Rect {
        constructor(...args) { this.setBounds(...args); }
        get x() {
            if (deleted) throw Error('instance deleted');
            return this.left;
        }
        set x(value) { this.left = value; }
        setBounds(x, y, width, height) {
            if (typeof width !== 'number') throw TypeError('expected a number');
            Object.assign(this, { x, y, width, height });
        }
        async bounds() { return [this.x, this.y, this.width, this.height]; }
        async applyBounds(...args) {
            this.setBounds(...args);
            return this.bounds();
        }
        async delete() { ++deleted; }
    }
    return { Rect, deletions: () => deleted };
}

test('remote field comparisons measure complete read and write paths and release the instance', async () => {
    const { Rect, deletions } = fixture();
    const report = await remoteFields(Rect);
    assert.equal(report.mode, 'promise');
    assert.deepEqual(Object.keys(report.ns), ['serial', 'parallel', 'snapshot', 'write', 'update', 'apply']);
    for (const timing of Object.values(report.ns)) assert.equal(timing.samples.length, 30);
    assert.equal(deletions(), 1);
});

test('a method that only echoes the input fails the post-write check and still releases the instance', async () => {
    const { Rect, deletions } = fixture();
    class Echo extends Rect {
        async applyBounds(...args) {
            if (typeof args[2] !== 'number') throw TypeError('expected a number');
            return args;
        }
    }
    await assert.rejects(remoteFields(Echo), /stored result/);
    assert.equal(deletions(), 1);
});

test('failed conversion must leave the original bounds unchanged', async () => {
    const { Rect, deletions } = fixture();
    class Partial extends Rect {
        async applyBounds(...args) {
            this.x = args[0];
            return super.applyBounds(...args);
        }
    }
    await assert.rejects(remoteFields(Partial), /conversion before mutation/);
    assert.equal(deletions(), 1);
});

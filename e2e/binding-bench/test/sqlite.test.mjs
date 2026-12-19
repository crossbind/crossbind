import assert from 'node:assert/strict';
import test from 'node:test';
import { checkSqlite, expectedRows, measureSqlite } from '../src/sqlite.mjs';

function fixture(remote, corrupt = false) {
    let released = 0;
    const wrap = value => remote ? Promise.resolve(value) : value;
    const rows = expectedRows(4096);
    class Query {
        constructor() { return wrap(this); }
        version() { return wrap('3.54.1'); }
        begin(count) {
            this.position = 0;
            this.count = count;
            return wrap();
        }
        read(page) {
            const start = this.position;
            this.position += page;
            assert.ok(this.position <= this.count);
            return wrap(rows.slice(start, this.position).join('') + (corrupt ? '!' : ''));
        }
        workUs() {
            assert.equal(this.position, this.count);
            return wrap(1);
        }
        delete() { return wrap(++released); }
    }
    return { Query, released: () => released };
}

test('SQLite row order, UTF-8 content and call counts agree on both sides of the bridge', async () => {
    assert.deepEqual(expectedRows(2), ['1\tGörev 🧩 1\t17\n', '2\tGörev 🧩 2\t34\n']);
    for (const remote of [false, true]) {
        const db = fixture(remote);
        const result = await measureSqlite(db.Query, remote);
        assert.deepEqual(result.series.map(v => v.calls), [256, 16, 1, 4096, 256, 16, 1]);
        assert.equal(db.released(), 1);
        assert.throws(() => checkSqlite(result, !remote), /Invalid SQLite report/);
        const row = result.series.at(-1);
        row.samples[0].elapsedMs = -1;
        assert.throws(() => checkSqlite(result, remote), /Invalid SQLite time/);
        row.samples.pop();
        assert.throws(() => checkSqlite(result, remote), /Incomplete SQLite/);
    }
});

test('SQLite closes on a corrupt page or an unexpected async constructor', async () => {
    for (const remote of [true, false]) {
        const db = fixture(remote, true);
        await assert.rejects(measureSqlite(db.Query, remote), /Wrong SQLite page/);
        await assert.rejects(measureSqlite(db.Query, !remote), /Unexpected SQLite constructor/);
        assert.equal(db.released(), 2);
    }
});

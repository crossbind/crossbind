import assert from 'node:assert/strict';
import { test } from 'node:test';
import { localDay, readTasks, saveTasks, upsert, validTitle, visibleTasks } from './model.js';

const draft = { id: 'a', title: '  Book hotel  ', priority: 'High', due: '2028-02-29', done: false };
const filter = { query: '', filter: 'All', sort: 'Newest' };

function memory(initial = null) {
    return {
        getItem() { return initial; },
        setItem(key, value) { initial = value; },
    };
}

test('task edits keep identity and order without modifying the saved snapshot', () => {
    const first = upsert([], draft);
    assert.equal(first[0].title, 'Book hotel');
    const added = upsert(first, { ...draft, id: 'b' });
    const changed = upsert(added, { ...draft, title: 'Book train', done: true });
    assert.deepEqual(changed.map(t => t.id), ['b', 'a']);
    assert.equal(changed[1].title, 'Book train');
    assert.equal(changed[1].done, true);
    assert.equal(first[0].done, false);
});

test('local date fields, blank input, long titles and invalid dates', () => {
    assert.equal(localDay(new Date(2026, 0, 1, 0, 5)), '2026-01-01');
    for (const title of [' ', 'x\n', 'a\0b', 'a'.repeat(121)]) assert.equal(validTitle(title), false);
    assert.ok(validTitle('a'.repeat(120)));
    for (const due of ['2026-02-29', '2026-13-01', '2101-01-01'])
        assert.throws(() => upsert([], { ...draft, due }));
});

test('storage seeds once, preserves an empty list and leaves invalid data untouched', () => {
    const storage = memory();
    const first = readTasks(storage);
    assert.ok(first.length);
    assert.deepEqual(readTasks(storage), first);
    saveTasks(storage, []);
    assert.deepEqual(readTasks(storage), []);
    for (const value of ['{', '{}', '[null]', JSON.stringify([draft, draft])]) {
        const broken = memory(value);
        assert.throws(() => readTasks(broken));
        assert.equal(broken.getItem(), value);
    }
    assert.throws(() => saveTasks({ setItem() { throw new Error('quota'); } }, first), /quota/);
});

test('search, completion and stable sort compose without mutating the source', () => {
    const tasks = [
        { ...draft, id: 'c', title: 'Train', priority: 'Low', due: '2028-02-27' },
        { ...draft, id: 'b', title: 'Book train', done: true },
        draft,
    ];
    const ids = options => visibleTasks(tasks, { ...filter, ...options }).map(t => t.id);
    assert.deepEqual(ids({ sort: 'Priority' }), ['b', 'a', 'c']);
    assert.deepEqual(ids({ query: ' tRAin ', filter: 'Done' }), ['b']);
    assert.deepEqual(ids({ filter: 'Open', sort: 'Due date' }), ['c', 'a']);
    assert.deepEqual(ids({ query: 'not here' }), []);
    assert.deepEqual(ids({}), ['c', 'b', 'a']);
});

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { screenshotPage } from '../worker/screens.js';
import { appSource } from '../../signing-kit/shared/app-source.js';
import { hashOf } from '../worker/accounts.js';
import { now, setClock } from '../panel/src/clock.js';
import { readBackup, writeBackup } from '../panel/src/backup.js';
import { changesOf, lineDiff } from '../panel/src/diff.js';
import { drafts, liveDrafts } from '../panel/src/drafts.js';
import { draftOf, isOver, shownOver } from '../panel/src/edits.js';
import { placeOf } from '../panel/src/problem.js';
import { holds } from '../panel/src/holds.js';
import { firstError } from '../panel/src/log.js';
import { freeName } from '../panel/src/names.js';
import { makerOf } from '../panel/src/people.js';
import { left, monthEnds } from '../panel/src/format.js';
import { createLine } from '../panel/src/line.js';

const FILES = { 'index.html': '<h1>Hi</h1>\n<p>there</p>', 'style.css': 'p{color:red}\n', 'main.js': 'let a=1;\nb();' };

test('screenshots start with empty storage and preserve seed markers in app content', () => {
    const files = { ...FILES, 'index.html': '<b>__CB_SEED__</b>', 'main.js': 'const label = "__CB_SEED__";' };
    const html = screenshotPage(files);
    assert.ok(html.includes('decodeURIComponent(&quot;%5B%5D&quot;)'));
    assert.ok(html.includes('&lt;b>__CB_SEED__&lt;/b>'));
    assert.ok(html.includes('const label = &quot;__CB_SEED__&quot;;'));
    assert.ok(appSource(files).includes('decodeURIComponent("__CB_SEED__")'));
});

function storage() {
    const kept = new Map();
    return {
        kept, get length() { return kept.size; }, key: (i) => [...kept.keys()][i] ?? null,
        getItem: (key) => kept.get(key) ?? null, setItem: (key, value) => kept.set(key, value), removeItem: (key) => kept.delete(key),
    };
}

test('a draft is its person\'s and its project\'s, and comes back whole', () => {
    const store = storage();
    const mine = drafts(store, '1');
    mine.keep('p', { base: 4, files: FILES });

    assert.deepEqual(mine.read('p'), { base: 4, files: FILES });
    assert.equal(drafts(store, '2').read('p'), null);
    assert.equal(mine.read('other'), null);
    assert.deepEqual(mine.projects(), ['p']);
    assert.deepEqual(drafts(store, '2').projects(), []);

    mine.drop('p');
    assert.deepEqual([mine.read('p'), store.kept.size], [null, 0]);
});

test('cleanup never erases edits another tab made while a revision was in flight', async () => {
    const store = storage();
    const checking = drafts(store, '1');
    const editing = drafts(store, '1');
    checking.keep('a', { base: 1, files: FILES });
    let finish;
    const pending = liveDrafts(checking, {
        readHead: async () => ({ version: 2 }),
        readSource: () => new Promise((resolve) => { finish = resolve; }),
    });
    await Promise.resolve();
    const newer = { base: 2, files: { 'main.js': '// keep' } };
    editing.keep('a', newer);
    editing.keep('b', newer);
    finish({ files: FILES });
    assert.deepEqual((await pending).sort(), ['a', 'b']);
    assert.deepEqual(checking.read('a'), newer);
});

test('signing out takes a person\'s drafts and no other key', () => {
    const store = storage();
    store.setItem('crossbind.cloud.workspace', 'w');
    drafts(store, '1').keep('a', { base: 1, files: FILES });
    drafts(store, '1').keep('b', { base: 1, files: FILES });
    drafts(store, '12').keep('c', { base: 1, files: FILES });

    drafts(store, '1').clear();

    assert.deepEqual(drafts(store, '12').projects(), ['c']);
    assert.equal(store.getItem('crossbind.cloud.workspace'), 'w');
    assert.equal(store.kept.size, 2);
});

test('what is no draft is read as none, and a browser that refuses storage says so', () => {
    const store = storage();
    ['{', 'null', '{"base":"4","files":{"main.js":"x"}}', '{"base":4,"files":{}}', '{"base":4,"files":{"other.js":"x"}}', JSON.stringify({ base: 4, files: { ...FILES, 'main.js': 7 } })].forEach((text) => {
        store.setItem('crossbind.cloud.draft.1.p', text);
        assert.equal(drafts(store, '1').read('p'), null, text);
    });
    const refused = { getItem: () => { throw new Error('denied'); }, setItem: () => { throw new Error('full'); }, removeItem: () => { throw new Error('denied'); }, get length() { throw new Error('denied'); } };
    const none = drafts(refused, '1');
    assert.equal(none.keep('p', { base: 1, files: FILES }), false);
    assert.equal(drafts(store, '1').keep('p', { base: 1, files: FILES }), true);
    assert.deepEqual([none.read('p'), none.projects(), none.drop('p'), none.clear()], [null, [], undefined, undefined]);
});

test('a difference is the lines that went and the lines that came, with their numbers', () => {
    const kinds = (a, b) => lineDiff(a, b).map(({ kind, text, line }) => `${{ same: ' ', add: '+', drop: '-' }[kind]}${line}:${text}`);

    assert.deepEqual(kinds('a\nb\nc', 'a\nB\nc\nd'), [' 1:a', '-2:b', '+2:B', ' 3:c', '+4:d']);
    assert.deepEqual(kinds('a\nb', 'a\nb'), [' 1:a', ' 2:b']);
    // An empty text, a file that was not there or is gone, has no line to drop or add.
    assert.deepEqual(kinds('', 'a\nb'), ['+1:a', '+2:b']);
    assert.deepEqual(kinds('a', ''), ['-1:a']);
    assert.deepEqual(kinds('', ''), []);
    assert.deepEqual(kinds('x\na\nb\ny', 'a\nb'), ['-1:x', ' 1:a', ' 2:b', '-4:y']);
});

test('a long file\'s difference shows what changed with three lines around it', () => {
    const before = Array.from({ length: 40 }, (_, i) => `line ${i + 1}`);
    const after = before.with(19, 'changed');

    const rows = changesOf(before.join('\n'), after.join('\n'));

    assert.deepEqual(rows.map(({ kind, line }) => [kind, line]), [
        ['gap', 1], ['same', 17], ['same', 18], ['same', 19], ['drop', 20], ['add', 20], ['same', 21], ['same', 22], ['same', 23], ['gap', 24],
    ]);
    assert.deepEqual([rows[0].count, rows.at(-1).count], [16, 17]);
    assert.deepEqual(changesOf('a', 'a'), []);
});

test('two files of the largest size are compared in less than a second', () => {
    const before = Array.from({ length: 9000 }, (_, i) => `a${i}`).join('\n');
    const after = Array.from({ length: 9000 }, (_, i) => `b${i}`).join('\n');
    const started = performance.now();

    assert.equal(lineDiff(before, after).length, 18000);
    assert.ok(performance.now() - started < 1000);
});

test('a mistake names the file and the line it is in', () => {
    const lines = appSource(FILES).split('\n');
    const at = (text) => lines.findIndex((line) => line.includes(text)) + 1;

    assert.deepEqual(placeOf(FILES, at('b();')), { file: 'main.js', line: 2 });
    assert.deepEqual(placeOf(FILES, at('<h1>Hi')), { file: 'index.html', line: 1 });
    assert.equal(placeOf(FILES, 1), null);
    assert.equal(placeOf(FILES, 0), null);
    assert.equal(placeOf(FILES, 999), null);
});

test('a backup comes back as it was, and one that was changed or is another app\'s does not', async () => {
    const stored = { ...FILES, 'store.json': JSON.stringify({ title: 'Hi' }) };
    const page = { project: { id: 'p' }, version: 4, files: FILES, stored: { title: 'Hi' }, digest: await hashOf(JSON.stringify(stored)) };
    const text = writeBackup(page);

    assert.deepEqual(await readBackup(text, 'p'), { files: FILES, listing: { title: 'Hi' } });
    await assert.rejects(readBackup(text, 'other'), /another project/);
    await assert.rejects(readBackup(text.replace('let a=1', 'let a=2'), 'p'), /changed/);
    for (const bad of ['{', 'null', '{"app":"p"}', 'x'.repeat(150001)]) await assert.rejects(readBackup(bad, 'p'), /not a backup|too large/, bad.slice(0, 9));
});

test('an app made again from the same start takes the next free name', () => {
    assert.equal(freeName('Take five', []), 'Take five');
    assert.equal(freeName('Take five', ['Take five', 'Take five 2']), 'Take five 3');
});

test('the time a link has left is said in minutes, then in seconds', () => {
    assert.deepEqual([15 * 60_000 + 900, 14 * 60_000 + 2000, 62_000, 60_000, 59_000, 1, 0, -5].map(left), [
        '15 more minutes', '15 more minutes', '2 more minutes', '1 more minute', '59 more seconds', '1 more second', '', '',
    ]);
});

test('a failed build shows its first error, without the terminal\'s colours', () => {
    const log = 'compiling geo.cpp\n\n\u001b[1mgeo.cpp:41:9: \u001b[31merror:\u001b[0m no member named \'area\'\n  return p.area();\n';
    assert.equal(firstError(log), 'geo.cpp:41:9: error: no member named \'area\'\n  return p.area();');
    assert.equal(firstError('one\ntwo\n'), 'one\ntwo');
    assert.equal(firstError(''), '');
});

test('a version says what made it', () => {
    assert.deepEqual([{ editor: 'you', via: null }, { editor: 'ada', via: null }, { editor: 'ada', via: 'chatgpt' }, { editor: 'you', via: 'cli' }, { editor: null, via: null }].map(makerOf),
        ['you', 'ada', 'ChatGPT', 'you from a terminal', 'a past member']);
});

test('a computer whose clock is wrong counts with the server\'s', () => {
    const own = Date.now();
    const off = () => Math.round((now() - Date.now()) / 60_000);

    setClock(new Date(own + 20 * 60_000).toUTCString(), own);
    assert.equal(off(), 20);
    setClock(new Date(own - 5000).toUTCString(), own);
    assert.equal(now() - Date.now() <= 1, true);
    setClock(new Date(own + 20 * 60_000).toUTCString(), own);
    setClock(null, own);
    assert.equal(off(), 20, 'an answer without a date says nothing new');
    setClock(new Date(own).toUTCString(), own);
});

test('an app that held the browser is not run again by itself', () => {
    const store = storage();
    const held = holds(store);

    held.start('a');
    held.start('b');
    held.end('a');

    assert.deepEqual([held.has('a'), held.has('b'), holds(store).has('b')], [false, true, true]);
    held.end('b');
    assert.equal(store.kept.size, 0);

    const refused = holds({ getItem: () => { throw new Error('denied'); }, setItem: () => { throw new Error('denied'); }, removeItem: () => { throw new Error('denied'); } });
    refused.start('a');
    refused.end('a');
    assert.equal(refused.has('a'), false);
});

test('a draft holds the files its person changed alone, so that it takes nothing back of another\'s save', () => {
    const draft = draftOf(4, { ...FILES, 'main.js': 'mine' }, FILES);
    assert.deepEqual(draft, { base: 4, files: { 'main.js': 'mine' } });

    const theirs = { ...FILES, 'style.css': 'theirs' };
    assert.deepEqual(shownOver(draft, theirs), { ...theirs, 'main.js': 'mine' });
    assert.equal(isOver(draft, theirs), true);
});

test('edits that came to be what is saved are no draft', () => {
    assert.equal(draftOf(4, { ...FILES }, FILES), null);
    assert.equal(isOver({ base: 4, files: { 'main.js': FILES['main.js'] } }, FILES), false);
    assert.equal(isOver(null, FILES), false);
    assert.equal(shownOver(null, FILES), FILES);
});

test('the gallery\'s apps start one after another, and one that goes leaves its place', async () => {
    const line = createLine();
    const started = [];
    const leave = ['a', 'b', 'c'].map((name) => line(() => started.push(name)));
    const turn = () => new Promise((resolve) => { setImmediate(resolve); });

    await turn();
    assert.deepEqual(started, ['a']);
    leave[1]();
    await turn();
    assert.deepEqual(started, ['a']);
    leave[0]();
    leave[0]();
    await turn();
    assert.deepEqual(started, ['a', 'c']);
});

test('a month of runner minutes ends at the start of the next UTC month, whatever the browser\'s zone', () => {
    assert.equal(monthEnds(Date.parse('2026-12-15T10:00:00Z')), Date.parse('2027-01-01T00:00:00Z'));
    assert.equal(monthEnds(Date.parse('2026-01-31T23:59:59Z')), Date.parse('2026-02-01T00:00:00Z'));
    assert.equal(monthEnds(Date.parse('2026-02-01T00:00:00Z')), Date.parse('2026-03-01T00:00:00Z'));
});

test('drafts a version saved since holds, or of a project this account no longer opens, go; real ones and unread ones stay', async () => {
    const store = storage();
    const mine = drafts(store, '1');
    const edited = { 'main.js': 'let a=2;' };
    mine.keep('current', { base: 4, files: edited });
    mine.keep('saved-elsewhere', { base: 4, files: edited });
    mine.keep('behind', { base: 4, files: edited });
    mine.keep('deleted', { base: 4, files: edited });
    mine.keep('offline', { base: 4, files: edited });
    const missing = Object.assign(new Error('Not found.'), { status: 404 });
    const heads = { current: 4, 'saved-elsewhere': 5, behind: 5 };
    const readers = {
        readHead: async (project) => {
            if (project === 'deleted') throw missing;
            if (project === 'offline') throw new TypeError('Failed to fetch');
            return { version: heads[project] };
        },
        readSource: async (project) => ({ files: { ...FILES, 'main.js': project === 'saved-elsewhere' ? 'let a=2;' : 'let a=3;' } }),
    };

    const live = await liveDrafts(mine, readers);

    assert.deepEqual(live.sort(), ['behind', 'current', 'offline']);
    assert.deepEqual(mine.projects().sort(), ['behind', 'current', 'offline']);
});

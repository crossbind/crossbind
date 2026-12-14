import assert from 'node:assert/strict';
import test from 'node:test';
import { cloudPaths, compare, score, searchBody } from '../search-pilot.mjs';
import { documents } from '../search-documents.mjs';
import { queries, questions } from '../search-pilot-queries.mjs';
import { LANGUAGES } from '../../../landing/src/i18n/index.js';

const entry = (href, title, extra = {}) => ({ href, title, sub: 'Summary', text: 'Page text', ...extra });

test('every language has the same four intents and four controls', () => {
    assert.deepEqual(Object.keys(questions).sort(), LANGUAGES.map(({ code }) => code).sort());
    for (const { code } of LANGUAGES) {
        const examples = queries(code);
        assert.equal(new Set(examples.map((item) => item.query)).size, 8);
        assert.equal(examples.filter((item) => item.group === 'controls').length, 4);
        assert.ok(examples.every((item) => item.query && item.lang === code));
    }
});

test('both engines see only localized guides, the catalog and library pages', () => {
    const entries = [
        entry('/tr/guide/files/', 'Files'),
        entry('/tr/guide/files/#roots', 'Roots'),
        entry('/tr/extensions/', 'Catalog'),
        entry('/tr/extensions/sqlite3/', 'SQLite', { platforms: ['ios'] }),
        entry('/tr/extensions/vite/', 'Vite'),
        entry('/tr/changelog/', 'Release'),
        entry('/guide/files/', 'English'),
    ];
    const docs = documents(entries, 'tr');
    assert.deepEqual(
        docs.map((doc) => doc.key),
        ['tr_guide_files.md', 'tr_extensions.md', 'tr_extensions_sqlite3.md'],
    );
    assert.deepEqual(
        docs.flatMap((doc) => doc.entries),
        entries.slice(0, 4),
    );
    assert.match(docs[0].content, /## Roots\n\nPage text/);
    assert.equal(documents(entries, 'en').length, 1);
});

test('rank distinct pages, counting only matches in the first three', () => {
    assert.deepEqual(score(['/a/#one', '/a/#two', '/b/', '/c/', '/d/'], '/b/'), { pages: ['/a/', '/b/', '/c/'], rank: 2 });
    assert.equal(score(['/a/', '/b/', '/c/', '/d/'], '/d/').rank, null);
    assert.deepEqual(score([], '/a/'), { pages: [], rank: null });
});

test('language filtering is applied before retrieval and checked on every chunk', () => {
    assert.deepEqual(searchBody('OPFS', 'tr').ai_search_options.retrieval.filters, { lang: 'tr' });
    const paths = new Map([['tr_guide_files.md', '/tr/guide/files/']]);
    const chunk = (lang, key = 'tr_guide_files.md') => ({ item: { metadata: { lang }, key } });
    assert.deepEqual(cloudPaths([chunk('tr')], paths, 'tr'), ['/tr/guide/files/']);
    assert.throws(() => cloudPaths([chunk('tr'), chunk('de')], paths, 'tr'), /Unexpected/);
    assert.throws(() => cloudPaths([chunk('tr', 'unexpected.md')], paths, 'tr'), /Unexpected/);
});

test('a request failure cannot count as a search miss', async () => {
    const entries = [
        entry('/guide/files/', 'Files'),
        entry('/extensions/', 'Catalog'),
        entry('/extensions/sqlite3/', 'SQLite', { platforms: ['ios'] }),
        entry('/guide/troubleshooting/', 'Troubleshooting'),
    ];
    const index = { entries, rules: {} };
    await assert.rejects(
        compare('en', index, async () => {
            throw new Error('timeout');
        }),
        /timeout/,
    );
    const rows = await compare('en', index, async () => []);
    assert.equal(rows.length, 8);
    assert.ok(rows.every(({ cloud }) => cloud.pages.length === 0));
});

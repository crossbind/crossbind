import assert from 'node:assert/strict';
import test from 'node:test';
import { setImmediate } from 'node:timers/promises';
import { queries } from '../../scripts/site/search-pilot-queries.mjs';
import { onRequest } from '../functions/_middleware.js';
import { guideSearchPlan, scheduleRefinement, searchIndex } from '../src/guide/search.js';
import { LANGUAGES, loadLanguages } from '../src/i18n/index.js';
import { semanticSearch } from '../src/semantic-search.js';

await loadLanguages();

function assetsFor(lang) {
    const index = JSON.stringify(searchIndex(lang));
    return { fetch(url) {
        assert.equal(url.pathname, '/search-index/' + lang + '.json');
        return new Response(index, { headers: { 'Content-Type': 'application/json' } });
    } };
}

function binding(search) {
    return { autorag(name) {
        assert.equal(name, 'crossbind-docs');
        return { search };
    } };
}

function request(env, lang, q, accept = 'application/json', method = 'GET') {
    const url = 'https://crossbind.dev/.well-known/search?' + new URLSearchParams({ lang, q });
    return onRequest({ request: new Request(url, { method, headers: { Accept: accept } }), env });
}

test('route all 16 languages, keeping platform facts, error fixes and keywords local', async () => {
    for (const { code } of LANGUAGES) {
        const calls = [];
        const env = {
            ASSETS: assetsFor(code),
            AI: binding(async (options) => {
                calls.push(options);
                const path = options.query.includes('SQLite') ? 'extensions_sqlite3' : 'guide_files';
                return { data: [{ filename: code + '_' + path + '.md' }] };
            }),
        };
        for (const { intent, query, expected } of queries(code)) {
            const before = calls.length;
            const response = await request(env, code, query);
            assert.equal(response.status, 200);
            assert.match(response.headers.get('content-type'), /application\/json/);
            assert.equal(response.headers.get('Vary'), 'Accept');
            const [first] = (await response.json()).results;
            assert.equal(first?.href.split('#')[0], expected, query);
            if (intent === 'mobile') assert.deepEqual(first.platforms, ['ios', 'android']);
            const plan = guideSearchPlan(query, code);
            if (intent === 'install') assert.equal(plan.hits[0]?.href.split('#')[0], expected, query);
            if (intent === 'persistence') assert.ok(plan.semantic, query);
            if (!['install', 'persistence'].includes(intent)) assert.equal(plan.semantic, false, query);
            assert.equal(calls.length - before, Number(plan.semantic), query);
            if (plan.semantic) {
                assert.deepEqual(calls.at(-1).filters, { type: 'eq', key: 'lang', value: code });
                assert.equal(calls.at(-1).rewrite_query, false);
                assert.equal(calls.at(-1).ranking_options.score_threshold, intent === 'install' ? 0.4 : 0.34);
            }
        }
    }
});

test('never refine pasted links, logs, addresses or opaque tokens', () => {
    for (const q of [
        'How do I read https://example.org/a?', 'How to debug\nfailed to build?',
        'Why does test@example.com fail?', 'What is ' + 'a'.repeat(35) + '?',
    ]) assert.equal(guideSearchPlan(q).semantic, false, q);
});

test('use only known local pages, reject foreign links and cache across Markdown and JSON', async () => {
    let calls = 0;
    const env = { ASSETS: assetsFor('tr'), AI: binding(async () => {
        calls++;
        return { data: [
            { filename: 'https://example.org' }, { filename: 'de_guide_files.md' },
            { filename: 'tr_guide_files.md', attributes: { lang: 'de' } },
            { filename: 'tr_extensions_sqlite3.md', content: [{ text: 'remote text' }] },
            { filename: 'tr_extensions_sqlite3.md' },
            { filename: 'tr_guide_quick-start.md' },
        ] };
    }) };
    const q = 'SQLite nasıl kurulur?';
    await request(env, 'tr', q, 'text/markdown', 'HEAD');
    assert.equal(calls, 0);
    const md = await (await request(env, 'tr', q, 'text/markdown')).text();
    assert.match(md, /crossbind\.dev\/tr\/extensions\/sqlite3\.md/);
    assert.doesNotMatch(md, /remote text|example\.org|guide\/files/);
    const json = await (await request(env, 'tr', q)).json();
    assert.deepEqual(json.results.map((result) => result.href), ['/tr/extensions/sqlite3/', '/tr/guide/quick-start/']);
    assert.equal(calls, 1);
});

test('missing, failed, slow or empty retrieval keeps the local order', async (t) => {
    const query = 'Wie installiere ich SQLite?';
    const local = guideSearchPlan(query, 'de');
    assert.ok(local.semantic && local.hits.length);
    const env = { ASSETS: assetsFor('de') };
    for (const AI of [undefined, binding(async () => { throw new Error('offline'); }), binding(async () => ({ data: [] }))]) {
        const response = await request({ ...env, AI }, 'de', query);
        assert.deepEqual((await response.json()).results, local.hits);
    }
    t.mock.timers.enable({ apis: ['setTimeout'] });
    const { promise, resolve } = Promise.withResolvers();
    const stalled = binding(() => { resolve(); return new Promise(() => {}); });
    const pending = semanticSearch(stalled, new Request('https://crossbind.dev'), 'de', query, {}, local.hits);
    await promise;
    t.mock.timers.tick(3201);
    assert.deepEqual(await pending, local.hits);
});

test('an isolate bounds paid calls per client without dropping local results', async (t) => {
    let calls = 0;
    const ai = binding(async () => { calls++; return { data: [] }; });
    const local = [{ href: '/guide/files/' }];
    const run = (q) => semanticSearch(ai, new Request('https://crossbind.dev'), 'en', q, {}, local);
    t.mock.timers.enable({ apis: ['Date'], now: 100 });
    for (let n = 0; n < 12; n++) assert.deepEqual(await run('question ' + n), local);
    assert.equal(calls, 10);
    t.mock.timers.tick(60_001);
    await run('question 13');
    assert.equal(calls, 11);
});

test('closing or typing again cancels a browser refinement, even if a response races the abort', async (t) => {
    const q = 'SQLite nasıl kurulur?';
    guideSearchPlan(q, 'tr');
    t.mock.timers.enable({ apis: ['setTimeout'] });
    const pending = [];
    const updates = [];
    t.mock.method(globalThis, 'fetch', (url, options) => {
        const { promise, resolve } = Promise.withResolvers();
        pending.push({ url, options, resolve });
        return promise;
    });
    const start = () => scheduleRefinement(q, 'tr', (value) => updates.push(value));
    const cancel = start();
    t.mock.timers.tick(550);
    cancel();
    t.mock.timers.tick(100);
    assert.equal(pending.length, 0);
    const stop = start();
    t.mock.timers.tick(600);
    stop();
    assert.ok(pending[0].options.signal.aborted);
    start();
    t.mock.timers.tick(600);
    assert.equal(new URL(pending[1].url, 'https://crossbind.dev').searchParams.get('lang'), 'tr');
    for (const item of pending.reverse()) item.resolve(Response.json({ results: [
        { href: '//example.org', snippet: 'bad' }, { href: '/tr/extensions/sqlite3/', snippet: 'SQLite' },
    ] }));
    await setImmediate();
    assert.equal(updates.length, 1);
    assert.deepEqual(updates[0].hits.map((hit) => hit.href), ['/tr/extensions/sqlite3/']);
});

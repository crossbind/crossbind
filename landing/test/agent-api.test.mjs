import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { onRequest } from '../functions/_middleware.js';
import { discoveryFiles, libraryEntry } from '../src/agent-catalogs.js';
import { SITE } from '../src/data.js';
import { searchGuide } from '../src/guide/search.js';
import { LANGUAGES, loadLanguages } from '../src/i18n/index.js';
import { resolveLink } from '../src/llms/documents.js';
import { PORTS } from '../src/ports/catalog.js';
import { LIBRARY_ROWS } from '../src/ports/pages.js';
import { RELEASE } from '../src/release.js';

await loadLanguages();
const files = new Map(Array.from(discoveryFiles(), ({ path, body }) => [path, body]));
const json = (path) => JSON.parse(files.get(path));
const assets = {
    async fetch(url) {
        assert.equal(url.search, '');
        if (!files.has(url.pathname)) return new Response('<html>', { headers: { 'Content-Type': 'text/html' } });
        return new Response(files.get(url.pathname), { headers: { 'Content-Type': 'application/json' } });
    },
};
function search(params, method = 'GET', ASSETS = assets) {
    const request = new Request(`${SITE}/.well-known/search?${new URLSearchParams(params)}`, { method });
    return onRequest({ request, env: { ASSETS }, next: () => assert.fail('search fell through to the static site') });
}

test('the HTML, ARD and API catalog lead to the installed skill and the actual GET operations', () => {
    const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
    const manifest = json('/.well-known/ai-catalog.json');
    assert.ok(manifest.specVersion && manifest.host.identifier);
    assert.equal(manifest.host.displayName, 'crossbind');
    const [skill, api] = manifest.entries;
    assert.equal(skill.type, 'application/agent-skills+gzip');
    assert.equal(skill.url, SITE + json('/.well-known/agent-skills/index.json').skills[0].url);
    for (const entry of manifest.entries) {
        assert.match(entry.identifier, /^urn:air:crossbind\.dev:/);
        assert.ok(entry.displayName && files.has(new URL(entry.url).pathname));
    }
    const [service] = json('/.well-known/api-catalog').linkset;
    assert.equal(service['service-desc'][0].href, api.url);
    const { paths } = json(new URL(api.url).pathname);
    assert.equal(paths['/libraries.json'].get.operationId, 'listLibraries');
    assert.equal(paths['/.well-known/search'].get.operationId, 'searchDocs');
    assert.ok(html.includes(`name="agent:endpoint" content="${SITE}/.well-known/search?q={query}"`));
    assert.ok(html.includes(`name="agent:documentation" content="${api.url}"`));
    assert.match(readFileSync(new URL('../public/_headers', import.meta.url), 'utf8'), /\/\.well-known\/api-catalog\n  Content-Type: application\/linkset\+json/);
});

test('libraries follow the release channel and the platform filter, including unpublished variants', () => {
    const { distTag, libraries } = json('/libraries.json');
    assert.equal(distTag, RELEASE.distTag);
    assert.equal(libraries.length, PORTS.length);
    for (const [i, library] of libraries.entries()) {
        assert.equal(library.family, LIBRARY_ROWS[i].id);
        assert.equal(library.documentation, SITE + LIBRARY_ROWS[i].href);
        assert.deepEqual(library.platforms, LIBRARY_ROWS[i].platforms);
        assert.deepEqual(library.targets.map((t) => t.version), PORTS[i].targets.map((t) => t.published).filter(Boolean));
    }
    const port = { ...PORTS[0], binCommands: ['tool'], targets: [{ target: 'standalone-wasi', package: 'tools', published: '1' }] };
    assert.deepEqual(libraryEntry(port).platforms, []);
    assert.deepEqual(libraryEntry(port).commands, ['tool']);
    port.targets[0].published = null;
    assert.deepEqual(libraryEntry(port).commands, []);
    assert.deepEqual(libraryEntry(port).targets, []);
});

test('every language returns the site search results in order, with absolute links and section anchors', async () => {
    for (const { code } of LANGUAGES) {
        const q = 'useWorker';
        const response = await search(code === 'en' ? { q } : { q, lang: code });
        assert.equal(response.status, 200);
        assert.match(response.headers.get('content-type'), /^text\/markdown/);
        const markdown = await response.text();
        assert.ok(markdown.startsWith('# Search results for: "useWorker"\n'));
        const expected = searchGuide(q, code).map(({ href }) => resolveLink(href));
        assert.ok(expected.some((url) => url.includes('#')), code);
        assert.deepEqual([...markdown.matchAll(/\]\((https:[^)]+)\)/g)].map((match) => match[1]), expected, code);
    }
    const head = await search({ q: 'OPFS' }, 'HEAD');
    assert.equal(head.status, 200);
    assert.equal(head.body, null);
    const localized = await search({ q: 'kurulum', lang: 'tr' });
    assert.match(await localized.text(), /https:\/\/crossbind\.dev\/tr\/guide\/.+\.md/);
});

test('empty results, untrusted input, unsupported methods and failed index reads', async () => {
    const noHits = await (await search({ q: 'unknownxyz\n![link](https://example.org)' })).text();
    assert.match(noHits, /No results\./);
    assert.ok(!noHits.includes('![link]'));
    for (const params of [{}, { q: ' ' }, { q: 'x'.repeat(257) }, { q: 'a', lang: '../en' }, { q: 'a', lang: 'xx' }]) {
        assert.equal((await search(params)).status, 400);
    }
    assert.equal((await search({ q: 'a' }, 'POST')).status, 405);
    const unavailable = { fetch: () => new Response(null, { status: 503 }) };
    assert.equal((await search({ q: 'a' }, 'GET', unavailable)).status, 503);
});

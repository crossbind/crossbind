import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { onRequest, prefersMarkdown } from '../functions/_middleware.js';
import { SITE, SITE_DESCRIPTION } from '../src/data.js';
import {
    catalogOf, DEFAULT_LANGUAGE, isTranslated, LANGUAGES, loadLanguages, localizePage, pathIn, translate,
} from '../src/i18n/index.js';
import { llmsFiles, markdownPages } from '../src/llms/index.js';
import { twinPath } from '../src/llms/twin.js';
import { SITE_PAGES } from '../src/site-pages.js';

await loadLanguages();

const TRANSLATED = LANGUAGES.map(({ code }) => code).filter((code) => code !== DEFAULT_LANGUAGE);
const TWINS = new Map(markdownPages().map((page) => [page.path, page.markdown]));
const template = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const search = Object.fromEntries([...template.matchAll(/<meta name="agent:(\w+)" content="([^"]+)"/g)].map(([, key, value]) => [key, value]));

// The four quoted YAML scalars must match what HTML clients discover, with the page's own language selected.
function pageBody(path, code) {
    const markdown = TWINS.get(path);
    const endpoint = search.endpoint + (code === DEFAULT_LANGUAGE ? '' : `&lang=${code}`);
    const fields = Object.entries({ ...search, endpoint }).map(([key, value]) => `  ${key}: ${JSON.stringify(value)}`);
    const prefix = ['---', 'agent:', ...fields, '---', '', ''].join('\n');
    assert.ok(markdown?.startsWith(prefix), path);
    return markdown.slice(prefix.length);
}

test('a client gets Markdown when it names text/markdown at least as high as HTML', () => {
    for (const accept of [
        'text/markdown',
        'TEXT/Markdown; charset=utf-8',
        'text/markdown, text/html',
        'text/markdown, text/html, */*',
        'text/html;q=0.9, text/markdown',
        'text/markdown;q=0.8, text/plain, */*;q=0.5',
    ]) assert.equal(prefersMarkdown(accept), true, accept);
    for (const accept of [
        undefined,
        '',
        '*/*',
        'text/*',
        'text/html',
        'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'text/html, text/markdown;q=0.5',
        'text/markdown;q=0.5, */*',
        'text/markdown;q=0',
    ]) assert.equal(prefersMarkdown(accept), false, accept);
});

const PAGE_HTML = '<!doctype html><title>page</title>';
const FILES = {
    '/index.md': '# crossbind\n',
    '/guide/quick-start.md': '# Quick start\n',
    '/tr/guide/quick-start.md': '# Hızlı başlangıç\n',
    '/tr.md': '# crossbind\n',
    '/extensions.md': '# Extensions\n',
};
// public/_redirects moves a retired page and its twin: /ports/ to /extensions/, /ports.md to /extensions.md.
const MOVED_PAGES = { '/ports/': '/extensions/' };
const MOVED_TWINS = { '/ports.md': '/extensions.md' };
const redirect = (to) => new Response(null, { status: 301, headers: { location: `${SITE}${to}` } });

// What Pages hands a middleware: the request, next() for the static page, and the static files by address, whose
// redirects a fetch follows unless it asks for them as they are.
function pagesContext(path, { accept, method = 'GET' } = {}) {
    const asked = [];
    const request = new Request(`${SITE}${path}`, { method, headers: accept ? { accept } : {} });
    const ASSETS = {
        fetch: async (input) => {
            const url = new URL(input.url ?? input);
            asked.push(url.pathname);
            const moved = MOVED_TWINS[url.pathname];
            if (moved && input.redirect === 'manual') return redirect(moved);
            const body = FILES[moved ?? url.pathname];
            if (!body) return new Response('<!doctype html><title>404</title>', { status: 404, headers: { 'content-type': 'text/html' } });
            return new Response(body, { headers: { 'content-type': 'text/markdown; charset=utf-8', etag: '"twin"' } });
        },
    };
    const next = async () => (MOVED_PAGES[path]
        ? redirect(MOVED_PAGES[path])
        : new Response(PAGE_HTML, { headers: { 'content-type': 'text/html; charset=utf-8' } }));
    return { context: { request, env: { ASSETS }, next }, asked };
}

const varies = (response) => (response.headers.get('vary') ?? '').split(',').map((name) => name.trim().toLowerCase()).includes('accept');

test("a page asked for in Markdown answers with its twin at its own address, in its own language, a language's home page included", async () => {
    for (const [path, twin] of [['/guide/quick-start/', '/guide/quick-start.md'], ['/tr/guide/quick-start/', '/tr/guide/quick-start.md'], ['/tr/', '/tr.md']]) {
        const response = await onRequest(pagesContext(path, { accept: 'text/markdown, text/html' }).context);
        assert.equal(response.status, 200, path);
        assert.equal(response.headers.get('content-type'), 'text/markdown; charset=utf-8', path);
        assert.ok(varies(response), path);
        assert.equal(await response.text(), FILES[twin], path);
    }
});

// The client learns the page's new address, as a browser does, and asks it for Markdown again.
test('a page that moved answers a Markdown client with the redirect a browser gets', async () => {
    for (const accept of ['text/markdown', 'text/html']) {
        const response = await onRequest(pagesContext('/ports/', { accept }).context);
        assert.equal(response.status, 301, accept);
        assert.equal(response.headers.get('location'), `${SITE}/extensions/`, accept);
        assert.ok(varies(response), accept);
    }
});

test('the Markdown home page exposes both catalogs alongside OpenAPI', async () => {
    const response = await onRequest(pagesContext('/', { accept: 'text/markdown' }).context);
    const links = response.headers.get('link');
    assert.ok(links.includes('</openapi.json>; rel="service-desc"'));
    assert.ok(links.includes('</.well-known/api-catalog>; rel="api-catalog"'));
    assert.ok(links.includes('</.well-known/ai-catalog.json>; rel="ai-catalog"'));
});

test('a HEAD request for Markdown gets the twin\'s headers', async () => {
    const response = await onRequest(pagesContext('/guide/quick-start/', { accept: 'text/markdown', method: 'HEAD' }).context);
    assert.equal(response.headers.get('content-type'), 'text/markdown; charset=utf-8');
});

test('a browser, a page without a twin and a non-page address get the page as before, told apart by Accept', async () => {
    const html = async (path, options) => {
        const response = await onRequest(pagesContext(path, options).context);
        assert.equal(response.headers.get('content-type'), 'text/html; charset=utf-8', path);
        assert.equal(await response.text(), PAGE_HTML, path);
        return response;
    };
    assert.ok(varies(await html('/guide/quick-start/', { accept: 'text/html,*/*;q=0.8' })));
    assert.ok(varies(await html('/examples/web-react-vite/', { accept: 'text/markdown' })));
    assert.ok(varies(await html('/guide/quick-start/', { accept: 'text/markdown', method: 'POST' })));

    const { context, asked } = pagesContext('/llms.txt', { accept: 'text/markdown' });
    assert.equal(await (await onRequest(context)).text(), PAGE_HTML);
    assert.deepEqual(asked, [], 'a file is no page and has no twin to look for');
});

test('every page has a Markdown twin in each language it is translated into, at its address plus .md', () => {
    for (const code of [DEFAULT_LANGUAGE, ...TRANSLATED]) {
        for (const page of SITE_PAGES.filter(({ href }) => isTranslated(code, href))) {
            const path = twinPath(pathIn(code, page.path));
            const markdown = pageBody(path, code);
            assert.ok(markdown.startsWith(`# ${localizePage(code, page).title}\n`), path);
            assert.ok(markdown.includes(`\nPage: ${SITE}${pathIn(code, page.href)}\n`), path);
        }
    }
});

// A link out of a translated twin to a page translated into its language leads to that page's twin in the language.
test("a translated twin's links stay in its language", () => {
    const englishTwins = new Map(SITE_PAGES.map((page) => [`${SITE}${twinPath(page.path)}`, page]));
    for (const code of TRANSLATED) {
        for (const [path, markdown] of TWINS) {
            if (!path.startsWith(`/${code}/`)) continue;
            for (const [, target] of markdown.matchAll(/\]\((https:[^)\s#]+\.md)(?:#[^)\s]*)?\)/g)) {
                const page = englishTwins.get(target);
                assert.ok(!page || !isTranslated(code, page.href), `${path} links ${target}`);
            }
        }
    }
    assert.match(TWINS.get('/tr/guide/quick-start.md'), /\]\(https:\/\/crossbind\.dev\/tr\/guide\/[^)\s]+\.md[)#]/, 'the quick start links on to Turkish twins');
});

// The facts a twin adds to a library's page and the catalog's table are the renderer's own words: they read in the
// twin's language too.
test("a translated twin's own labels read in its language", () => {
    const port = SITE_PAGES.find((page) => page.kind === 'port');
    const catalog = SITE_PAGES.find((page) => page.kind === 'extensions');
    for (const code of TRANSLATED) {
        const words = (...texts) => texts.map((text) => {
            assert.ok(Object.hasOwn(catalogOf(code).messages, text), `${code} has ${text}`);
            return translate(code, text);
        });
        const portTwin = TWINS.get(twinPath(pathIn(code, port.path)));
        for (const label of words('Upstream source', 'License', 'Published targets', 'WASI commands')) {
            assert.ok(portTwin.includes(`- ${label}: `), `${code} ${label}`);
        }
        const catalogTwin = TWINS.get(twinPath(pathIn(code, catalog.path)));
        assert.ok(catalogTwin.includes(`| ${words('Library', 'Version', 'Category').join(' | ')} | `), code);
    }
});

const LLMS = new Map(llmsFiles().map((file) => [file.path, file.markdown]));
const llmsPath = (code, file) => `${code === DEFAULT_LANGUAGE ? '' : `/${code}`}/${file}`;
const QUICK_START = SITE_PAGES.find((page) => page.href === '/guide/quick-start/');

test('each home page advertises search in its language before the unchanged llms.txt body', () => {
    for (const code of [DEFAULT_LANGUAGE, ...TRANSLATED]) {
        const index = LLMS.get(llmsPath(code, 'llms.txt'));
        assert.ok(index, code);
        assert.ok(LLMS.get(llmsPath(code, 'llms-full.txt')), code);
        assert.ok(index.startsWith('# crossbind\n'), code);
        assert.equal(pageBody(twinPath(pathIn(code, '/')), code), index, code);
    }
    assert.ok(TWINS.has('/index.md') && TWINS.has('/tr.md'));
});

// What an agent reads first is what the home page says, in the language, and the index leads on to the language's twins.
test("a language's llms files open with the home page's summary and its index links the pages' twins in the language", () => {
    for (const code of [DEFAULT_LANGUAGE, ...TRANSLATED]) {
        const summary = `\n\n> ${translate(code, SITE_DESCRIPTION)}\n\n`;
        for (const file of ['llms.txt', 'llms-full.txt']) assert.ok(LLMS.get(llmsPath(code, file)).includes(summary), `${code} ${file}`);
        const twin = `${SITE}${twinPath(pathIn(code, QUICK_START.path))}`;
        assert.ok(LLMS.get(llmsPath(code, 'llms.txt')).includes(`](${twin}): `), code);
    }
});

test("a language's llms-full.txt holds its pages in the language, the reference's too", () => {
    const port = SITE_PAGES.find((page) => page.kind === 'port');
    const reference = SITE_PAGES.find((page) => page.href === '/reference/js/init-native/');
    for (const code of TRANSLATED) {
        const full = LLMS.get(llmsPath(code, 'llms-full.txt'));
        for (const page of [QUICK_START, port, reference]) assert.ok(full.includes(`\nPage: ${SITE}${pathIn(code, page.href)}\n`), `${code} ${page.href}`);
    }
});

// An agent following a link out of an llms file lands on a file the build writes, not on a 404 nor on the HTML.
test('every link of each llms file to a Markdown or text file of the site leads to one the build writes', () => {
    const written = new Set([...TWINS.keys(), ...LLMS.keys()]);
    for (const [path, markdown] of LLMS) {
        for (const [, url] of markdown.matchAll(/\]\(([^)\s]+)\)/g)) {
            const target = url.startsWith(`${SITE}/`) ? url.slice(SITE.length).split('#')[0] : '';
            if (/\.(?:md|txt)$/.test(target)) assert.ok(written.has(target), `${path} links ${target}`);
        }
    }
});

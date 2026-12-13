import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { prerenderPages, renderPage } from '../prerender-pages.mjs';

const TEMPLATE = [
    '<!doctype html>',
    '<html lang="en">',
    '<head>',
    '    <title>crossbind</title>',
    '    <script type="module" crossorigin src="/assets/main.js"></script>',
    '</head>',
    '<body>',
    '    <div id="root"></div>',
    '</body>',
    '</html>',
    '',
].join('\n');

const headOf = (title, description) => ({
    title,
    elements: new Set([
        { type: 'meta', props: { name: 'description', content: description } },
        { type: 'link', props: { rel: 'canonical', href: 'https://crossbind.dev/guide/' } },
    ]),
});

test("a page's markup goes into the empty root element and the rest of the template stays", () => {
    const page = renderPage(TEMPLATE, { html: '<main>Guide</main>', head: headOf('Guide', 'About') });

    assert.match(page, /<div id="root"><main>Guide<\/main><\/div>/);
    assert.ok(page.startsWith('<!doctype html>\n<html lang="en">\n<head>\n'));
    assert.match(page, /<script type="module" crossorigin src="\/assets\/main.js"><\/script>/);
});

test("the page's title replaces the template's, so a page has one title, escaped", () => {
    const page = renderPage(TEMPLATE, { html: '', head: headOf('C++ <and> Rust & "JS"', 'About') });

    assert.equal(page.match(/<title>/g).length, 1);
    assert.match(page, /<title>C\+\+ &lt;and&gt; Rust &amp; &quot;JS&quot;<\/title>/);
});

test("the head's elements end the head, with one canonical and their attributes escaped", () => {
    const page = renderPage(TEMPLATE, { html: '', head: headOf('Guide', 'Tom & "Jerry"') });

    assert.match(
        page,
        /<\/script>\n<meta name="description" content="Tom &amp; &quot;Jerry&quot;">\n<link rel="canonical" href="https:\/\/crossbind.dev\/guide\/"><\/head>/,
    );
    assert.equal(page.match(/rel="canonical"/g).length, 1);
});

test("a script's JSON reads back as given, and no text in it ends the script", () => {
    const json = { name: 'C++ & "Rust"', description: 'a </script> in a text' };
    const head = { title: 'Guide', elements: new Set([{ type: 'script', props: { type: 'application/ld+json' }, json }]) };

    const [, written] = renderPage(TEMPLATE, { html: '', head }).match(/<script type="application\/ld\+json">(.*?)<\/script>/);

    assert.deepEqual(JSON.parse(written), json);
});

test("a page's language replaces the template's, and a page that gives none keeps it", () => {
    const turkish = { html: '', head: { ...headOf('Rehber', 'Hakkında'), lang: 'tr' } };
    const page = renderPage(TEMPLATE, turkish);

    assert.ok(page.startsWith('<!doctype html>\n<html lang="tr">\n<head>\n'));
    assert.equal(page.match(/<html /g).length, 1);
    assert.ok(renderPage(TEMPLATE, { html: '', head: headOf('Guide', 'About') }).startsWith('<!doctype html>\n<html lang="en">\n'));
    assert.throws(() => renderPage(TEMPLATE.replace('<html lang="en">', '<html>'), turkish), /page template/);
});

test("a right-to-left page's direction stands beside its language, and a page that gives none writes none", () => {
    const arabic = renderPage(TEMPLATE, { html: '', head: { ...headOf('Guide', 'About'), lang: 'ar', dir: 'rtl' } });

    assert.ok(arabic.startsWith('<!doctype html>\n<html lang="ar" dir="rtl">\n<head>\n'));
    assert.ok(
        renderPage(TEMPLATE, { html: '', head: { ...headOf('Rehber', 'Hakkında'), lang: 'tr' } }).startsWith('<!doctype html>\n<html lang="tr">\n'),
    );
});

test('a page in a language whose catalog is a chunk of its own preloads that chunk, and a page in another does not', () => {
    const preloads = { tr: '/assets/index-tr.js' };
    const turkish = renderPage(TEMPLATE, { html: '', head: { ...headOf('Rehber', 'Hakkında'), lang: 'tr' } }, preloads);
    const english = renderPage(TEMPLATE, { html: '', head: { ...headOf('Guide', 'About'), lang: 'en' } }, preloads);

    assert.equal(turkish.match(/rel="modulepreload"/g).length, 1);
    assert.match(turkish, /<link rel="modulepreload" crossorigin href="\/assets\/index-tr.js"><\/head>/);
    assert.doesNotMatch(english, /modulepreload/);
});

test('markup holding $& or $1 goes in as written, not as a replacement pattern', () => {
    const page = renderPage(TEMPLATE, { html: '<code>$& $1 $$</code>', head: headOf('Guide', 'Costs $5') });

    assert.match(page, /<div id="root"><code>\$& \$1 \$\$<\/code><\/div>/);
    assert.match(page, /content="Costs \$5"/);
});

test('a template without its title, the end of its head or an empty root element stops the build', () => {
    const page = { html: '<main>Guide</main>', head: headOf('Guide', 'About') };

    assert.throws(() => renderPage(TEMPLATE.replace('<div id="root"></div>', '<div id="app"></div>'), page), /page template/);
    assert.throws(() => renderPage(TEMPLATE.replace('<title>crossbind</title>', ''), page), /page template/);
    assert.throws(() => renderPage(TEMPLATE.replace('</head>', ''), page), /page template/);
});

test('the home page and every route are written to their own index.html, each from the template as built', async (t) => {
    const outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'prerender-pages-'));
    t.after(() => fs.rmSync(outDir, { recursive: true, force: true }));
    fs.writeFileSync(path.join(outDir, 'index.html'), TEMPLATE);
    const urls = [];
    const prerender = async ({ url }) => {
        urls.push(url);
        return { html: `<main>${url}</main>`, head: headOf(url, url) };
    };

    await prerenderPages({ outDir, routes: ['/guide/quick-start/', '/license/'], prerender });

    const read = (file) => fs.readFileSync(path.join(outDir, file), 'utf8');
    assert.deepEqual(urls, ['/', '/guide/quick-start', '/license']);
    assert.match(read('index.html'), /<div id="root"><main>\/<\/main><\/div>/);
    assert.match(read('guide/quick-start/index.html'), /<div id="root"><main>\/guide\/quick-start<\/main><\/div>/);
    assert.match(read('license/index.html'), /<div id="root"><main>\/license<\/main><\/div>/);
});

test("each page preloads its own language's chunk", async (t) => {
    const outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'prerender-pages-'));
    t.after(() => fs.rmSync(outDir, { recursive: true, force: true }));
    fs.writeFileSync(path.join(outDir, 'index.html'), TEMPLATE);
    const prerender = async ({ url }) => ({ html: '<main></main>', head: { ...headOf(url, url), lang: url.startsWith('/tr') ? 'tr' : 'en' } });

    await prerenderPages({ outDir, routes: ['/tr/'], prerender, preloads: { tr: '/assets/index-tr.js' } });

    const read = (file) => fs.readFileSync(path.join(outDir, file), 'utf8');
    assert.doesNotMatch(read('index.html'), /modulepreload/);
    assert.match(read('tr/index.html'), /<link rel="modulepreload" crossorigin href="\/assets\/index-tr.js">/);
});

test('a page whose render fails stops the build with its URL', async (t) => {
    const outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'prerender-pages-'));
    t.after(() => fs.rmSync(outDir, { recursive: true, force: true }));
    fs.writeFileSync(path.join(outDir, 'index.html'), TEMPLATE);
    const prerender = async ({ url }) => {
        if (url === '/license') throw new ReferenceError('window is not defined');
        return { html: '<main></main>', head: headOf(url, url) };
    };

    await assert.rejects(prerenderPages({ outDir, routes: ['/license/'], prerender }), /\/license.*window is not defined/);
});

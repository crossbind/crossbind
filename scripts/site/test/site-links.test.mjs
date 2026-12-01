import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { checkSite, decode } from '../check-site-links.mjs';

const page = (lang, body) =>
    `<!doctype html>\n<html lang="${lang}">\n<head><title>crossbind</title></head>\n<body><div id="root">${body}</div></body>\n</html>\n`;

// A built site of the given files, removed after the test.
function site(t, files) {
    const dist = fs.mkdtempSync(path.join(os.tmpdir(), 'site-links-'));
    t.after(() => fs.rmSync(dist, { recursive: true, force: true }));
    for (const [file, text] of Object.entries(files)) {
        fs.mkdirSync(path.dirname(path.join(dist, file)), { recursive: true });
        fs.writeFileSync(path.join(dist, file), text);
    }
    return dist;
}

const languageFailures = (dist) =>
    checkSite(dist)
        .failures.filter((failure) => failure.includes(', a page in '))
        .sort();

test("a page's links stay in its language, and one to another language names it with hreflang", (t) => {
    const dist = site(t, {
        'index.html': page('en', '<a href="/guide/">Guide</a> <a href="/tr/" hreflang="tr">Türkçe</a>'),
        'guide/index.html': page('en', '<a href="/">Home</a> <a href="/tr/guide/" hreflang="tr">Türkçe</a>'),
        'tr/index.html': page('tr', '<a href="/tr/guide/">Rehber</a> <a href="/" hreflang="en">English</a> <a href="/agent/prompt.md">prompt.md</a>'),
        'tr/guide/index.html': page('tr', '<a href="/tr/">Ana sayfa</a> <a class="x" href="/guide/">Rehber</a> <a href="../">Geri</a>'),
        'agent/prompt.md': '# Instructions\n',
    });

    assert.deepEqual(languageFailures(dist), [
        '/tr/guide/ (tr) links to /guide/, a page in en; a link to another language names it with hreflang="en"',
    ]);
});

test('a link into another language is reported from either side, and an hreflang naming the wrong language does not excuse it', (t) => {
    const dist = site(t, {
        'index.html': page('en', '<a href="/tr/">Türkçe</a>'),
        'tr/index.html': page('tr', '<a href="/" hreflang="tr">English</a>'),
    });

    assert.deepEqual(languageFailures(dist), [
        '/ (en) links to /tr/, a page in tr; a link to another language names it with hreflang="tr"',
        '/tr/ (tr) links to /, a page in en; a link to another language names it with hreflang="en"',
    ]);
});

test('attribute entities are decoded in one pass, so an escaped entity is not decoded twice', () => {
    assert.equal(decode('/guide/?a=1&amp;b=2'), '/guide/?a=1&b=2');
    assert.equal(decode('&#39;x&#39; &quot;y&quot;'), '\'x\' "y"');
    assert.equal(decode('&amp;quot;'), '&quot;');
    assert.equal(decode('&amp;#39;'), '&#39;');
});

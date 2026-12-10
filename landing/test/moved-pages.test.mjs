import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { LANGUAGES } from '../src/i18n/index.js';
import {
    MOVED_API_DOCUMENTS, MOVED_PAGES, movedDocumentRules, movedPageRules, SPLATS_MARK, withMovedPages,
} from '../src/moved-pages.js';
import { findSitePage } from '../src/site-pages.js';

// What check-site-links.mjs checks of the built file (chains, targets, the splats' order and limit) is not repeated here.
const PUBLIC_REDIRECTS = readFileSync(new URL('../public/_redirects', import.meta.url), 'utf8');

test('every moved page leads to a page of the site, which has not moved itself', () => {
    for (const [from, to] of Object.entries(MOVED_PAGES)) {
        assert.equal(findSitePage(from), null, `${from} is still a page`);
        assert.ok(findSitePage(to), `${from} leads to ${to}, which is no page`);
        assert.ok(!Object.hasOwn(MOVED_PAGES, to), `${from} leads to ${to}, which moved too`);
    }
});

test('a moved page has its rules in every language: its address with its slash and without, and its Markdown twin', () => {
    const rules = movedPageRules();
    assert.equal(rules.length, Object.keys(MOVED_PAGES).length * LANGUAGES.length * 3);
    assert.equal(new Set(rules.map((rule) => rule.split(' ')[0])).size, rules.length, 'two rules for one address');
    for (const rule of ['/guide/bindings /guide/cpp/ 301', '/tr/guide/cli/ /tr/reference/cli/ 301', '/zh-TW/guide/runtime-api.md /zh-TW/reference/js/init-native.md 301']) {
        assert.ok(rules.includes(rule), rule);
    }
});

test('every document /api/ served leads to the Markdown of a page of the site, which has not moved itself', () => {
    for (const [file, to] of Object.entries(MOVED_API_DOCUMENTS)) {
        assert.ok(findSitePage(to), `${file} leads to ${to}, which is no page`);
        assert.ok(!Object.hasOwn(MOVED_PAGES, to), `${file} leads to ${to}, which moved`);
    }
    const rules = movedDocumentRules();
    assert.equal(rules.length, 20);
    for (const rule of ['/api/init.md /reference/js/init-native.md 301', '/api/README.md /guide.md 301', '/api/app.md /guide/apps.md 301']) {
        assert.ok(rules.includes(rule), rule);
    }
});

test("the build writes the moved pages' and documents' rules above public/_redirects' first splat, and no hand-written rule repeats one", () => {
    const written = withMovedPages(PUBLIC_REDIRECTS);
    assert.ok(written.indexOf('/guide/bindings /guide/cpp/ 301') < written.indexOf(SPLATS_MARK));
    assert.ok(written.indexOf('/api/init.md /reference/js/init-native.md 301') < written.indexOf(SPLATS_MARK));
    const generated = new Set([...movedPageRules(), ...movedDocumentRules()].map((rule) => rule.split(' ')[0]));
    const handWritten = PUBLIC_REDIRECTS.split('\n').filter((line) => line && !line.startsWith('#')).map((line) => line.split(/\s+/)[0]);
    assert.deepEqual(handWritten.filter((from) => generated.has(from)), []);
    assert.throws(() => withMovedPages('/a /b 301\n'), /Splats, after every exact address/);
});

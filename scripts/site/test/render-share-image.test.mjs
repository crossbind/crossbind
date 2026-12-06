import assert from 'node:assert/strict';
import path from 'node:path';
import { test } from 'node:test';
import { LANGUAGES } from '../../../landing/src/i18n/index.js';
import { argumentsOf, shareImageHtml } from '../render-share-image.mjs';

test('the share images drawn are the languages named, wherever --out stands, or every language when none is named', () => {
    const images = path.resolve('images');
    assert.deepEqual(argumentsOf(['zh-CN']), { codes: ['zh-CN'], outDir: undefined });
    assert.deepEqual(argumentsOf(['tr', 'zh-CN']), { codes: ['tr', 'zh-CN'], outDir: undefined });
    assert.deepEqual(argumentsOf(['--out', 'images', 'zh-CN']), { codes: ['zh-CN'], outDir: images });
    assert.deepEqual(argumentsOf(['zh-CN', '--out', 'images']), { codes: ['zh-CN'], outDir: images });
    assert.deepEqual(argumentsOf([]).codes.toSorted(), LANGUAGES.map(({ code }) => code).toSorted());
});

test("a right-to-left language's share image lays out from the right, and its command reads left to right", () => {
    const copy = { lead: 'Lead', accent: 'Accent', claims: ['One', 'Two', 'Three'], command: 'npm create crossbind@latest' };

    assert.match(shareImageHtml('ar', copy, 'rtl'), /<html lang="ar" dir="rtl">/);
    assert.match(shareImageHtml('ar', copy, 'rtl'), /\.command \{[^}]*direction: ltr;/);
    assert.match(shareImageHtml('en', copy), /<html lang="en">/);
});

test('a share image draws Arabic letters in Readex Pro and every other in Geist', () => {
    const html = shareImageHtml(
        'ar',
        { lead: 'Lead', accent: 'Accent', claims: ['One', 'Two', 'Three'], command: 'npm create crossbind@latest' },
        'rtl',
    );

    assert.match(html, /<link rel="stylesheet" href="file:[^"]*\/@fontsource-variable\/readex-pro\/wght\.css">/);
    assert.match(html, /body \{[^}]*font-family: 'Geist', 'Readex Pro Variable', sans-serif;/);
});

test("an Arabic share image's headline takes none of the site's tracking", () => {
    const html = shareImageHtml(
        'ar',
        { lead: 'Lead', accent: 'Accent', claims: ['One', 'Two', 'Three'], command: 'npm create crossbind@latest' },
        'rtl',
    );
    const rule = html.match(/h1:lang\(ar\) \{([^}]*)\}/)?.[1] ?? '';

    assert.match(rule, /letter-spacing: 0;/);
});

test('a headline that does not fit is drawn at the smaller size asked for', () => {
    const copy = { lead: 'Lead', accent: 'Accent', claims: ['One', 'Two', 'Three'], command: 'npm create crossbind@latest' };

    assert.match(shareImageHtml('de', copy, undefined, 52), /h1 \{[^}]*font-size: 52px;/);
});

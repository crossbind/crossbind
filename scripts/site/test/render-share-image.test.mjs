import assert from 'node:assert/strict';
import path from 'node:path';
import { test } from 'node:test';
import { HERO_CLAIMS } from '../../../landing/src/data.js';
import { LANGUAGES, loadLanguage } from '../../../landing/src/i18n/index.js';
import { argumentsOf, shareCopy, shareImageHtml } from '../render-share-image.mjs';

test('the share images drawn are the languages named, wherever --out stands, or every language when none is named', () => {
    const images = path.resolve('images');
    assert.deepEqual(argumentsOf(['zh-CN']), { codes: ['zh-CN'], outDir: undefined });
    assert.deepEqual(argumentsOf(['tr', 'zh-CN']), { codes: ['tr', 'zh-CN'], outDir: undefined });
    assert.deepEqual(argumentsOf(['--out', 'images', 'zh-CN']), { codes: ['zh-CN'], outDir: images });
    assert.deepEqual(argumentsOf(['zh-CN', '--out', 'images']), { codes: ['zh-CN'], outDir: images });
    assert.deepEqual(argumentsOf([]).codes.toSorted(), LANGUAGES.map(({ code }) => code).toSorted());
});

test('the share image puts a localized one-codebase summary between the headline and badges', async () => {
    await loadLanguage('tr');
    assert.equal(shareCopy('en').summary, 'Build and ship across platforms from one codebase.');
    const html = shareImageHtml('tr', shareCopy('tr'));
    assert.ok(html.includes('</h1>\n<p class="summary">Tek kod tabanıyla farklı platformlar için geliştirin ve yayınlayın.</p>\n<ul'));
});

test('the share image pairs each hero badge with its icon and escapes the label', () => {
    const html = shareImageHtml('en', shareCopy('en'));
    const badges = [...html.matchAll(/<li><svg[^>]+><path d="([^"]+)"\/><\/svg>([^<]+)<\/li>/g)];

    assert.deepEqual(
        badges.map(([, icon]) => icon),
        HERO_CLAIMS.map(({ path }) => path),
    );
    assert.deepEqual(
        badges.map(([, , label]) => label),
        ['Keep your stack', 'Zero-binding C++ &amp; Rust', 'Publish to stores'],
    );
});

test("a right-to-left language's share image lays out from the right, and its command reads left to right", () => {
    const copy = shareCopy('en');

    assert.match(shareImageHtml('ar', copy, 'rtl'), /<html lang="ar" dir="rtl">/);
    assert.match(shareImageHtml('ar', copy, 'rtl'), /\.command \{[^}]*direction: ltr;/);
    assert.match(shareImageHtml('en', copy), /<html lang="en">/);
});

test('a share image draws Arabic letters in Readex Pro and every other in Geist', () => {
    const html = shareImageHtml('ar', shareCopy('en'), 'rtl');

    assert.match(html, /<link rel="stylesheet" href="file:[^"]*\/@fontsource-variable\/readex-pro\/wght\.css">/);
    assert.match(html, /body \{[^}]*font-family: 'Geist', 'Readex Pro Variable', sans-serif;/);
});

test("an Arabic share image's headline and summary take none of the site's tracking", () => {
    const html = shareImageHtml('ar', shareCopy('en'), 'rtl');
    const rule = html.match(/h1:lang\(ar\), \.summary:lang\(ar\) \{([^}]*)\}/)?.[1] ?? '';

    assert.match(rule, /letter-spacing: 0;/);
});

test('a headline that does not fit is drawn at the smaller size asked for', () => {
    const copy = shareCopy('en');

    assert.match(shareImageHtml('de', copy, undefined, 52), /h1 \{[^}]*font-size: 52px;/);
});

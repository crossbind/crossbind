import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import {
    paletteOf, resolveTokens, THEME_KEY, themeStyles,
} from '../src/theme.js';

// The site opens light. Only a visitor's own toggle, which useTheme.js stores, opens it dark; the system preference
// plays no part. useTheme.js imports Preact, so its source is read rather than run.
const SRC = new URL('../src/', import.meta.url);
const PAGE = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const HOOK = readFileSync(new URL('useTheme.js', SRC), 'utf8');
const CONFIG = readFileSync(new URL('../vite.config.js', import.meta.url), 'utf8');

test('neither the pre-paint script nor the theme hook follows the system preference', () => {
    assert.ok(!PAGE.includes('prefers-color-scheme'));
    assert.ok(!HOOK.includes('prefers-color-scheme'));
    assert.ok(!themeStyles().includes('prefers-color-scheme'));
});

test('the pre-paint script reads the choice the hook stores and marks the page dark', () => {
    assert.ok(PAGE.includes(`localStorage.getItem('${THEME_KEY}')`));
    assert.ok(PAGE.includes("document.documentElement.dataset.theme = 'dark'"));
    assert.ok(PAGE.includes(`setAttribute('content', '${paletteOf(false).bg}')`));
});

// A page is prerendered once, for both themes, so its markup may not hold a colour of either.
test('the tokens a page is drawn with are the same in both themes', () => {
    const { isLight: light, ...inLight } = resolveTokens('light', 'en');
    const { isLight: dark, ...inDark } = resolveTokens('dark', 'en');
    assert.deepEqual([light, dark], [true, false]);
    assert.deepEqual(inLight, inDark);
});

test('each theme sets every colour a token names', () => {
    const [light, dark] = themeStyles().split(":root[data-theme='dark']");
    const { isLight, sans, mono, ...colors } = resolveTokens('light', 'en');
    assert.ok(Object.keys(colors).length > 30);
    for (const [token, value] of Object.entries(colors)) {
        const [, name] = value.match(/^var\((--theme-[a-z-]+)\)$/) ?? assert.fail(`${token} is ${value}`);
        assert.ok(light.includes(`${name}:${paletteOf(true)[token]};`), `light has no ${name}`);
        assert.ok(dark.includes(`${name}:${paletteOf(false)[token]};`), `dark has no ${name}`);
    }
});

// Before the rest of the head, the palettes would push <meta charset> past the first 1024 bytes, where it has to be.
test('the palettes go at the end of every page\'s head', () => {
    assert.ok(CONFIG.includes("children: themeStyles(), injectTo: 'head' }"));
});

// Anything else drawn by isLight would be prerendered light and change under a dark visitor's eyes.
test('only a canvas and the toggle read isLight', () => {
    const readers = readdirSync(SRC, { recursive: true })
        .map((file) => file.replaceAll('\\', '/'))
        .filter((file) => /\.jsx?$/.test(file) && !file.startsWith('i18n/') && !['theme.js', 'brand.js'].includes(file))
        .filter((file) => readFileSync(new URL(file, SRC), 'utf8').includes('isLight'));
    assert.deepEqual(readers.sort(), ['apps/gdal/polygons.jsx', 'apps/sqlite3.jsx', 'components/Nav.jsx']);
});

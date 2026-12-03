import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// Arabic's letters come from Readex Pro, a web font whose face holds Arabic alone, so a page fetches it only where it
// shows Arabic and every Latin letter stays Geist's. theme.js imports Preact, so its source is read rather than run.
const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
const FONTS = read('../src/fonts.css');
const THEME = read('../src/theme.js');
const STYLES = read('../src/styles.css');

const covers = (range, codePoint) =>
    range.split(',').some((part) => {
        const [from, to = from] = part
            .trim()
            .replace(/^U\+/i, '')
            .split('-')
            .map((hex) => Number.parseInt(hex, 16));
        return codePoint >= from && codePoint <= to;
    });

test("Arabic letters come from Readex Pro's Arabic face, which holds no Latin letter", () => {
    const face = FONTS.split('@font-face').find((block) => block.includes("'Readex Pro Variable'"));

    assert.ok(face, 'fonts.css has a Readex Pro face');
    assert.match(face, /url\('@fontsource-variable\/readex-pro\/files\/readex-pro-arabic-wght-normal\.woff2'\)/);
    assert.match(face, /font-weight: 160 700;/);
    const [, range] = face.match(/unicode-range: ([^;]+);/);
    for (const letter of ['ا', '؟', '٣', 'ﻻ']) assert.ok(covers(range, letter.codePointAt(0)), `${letter} is in the face`);
    for (const letter of ['A', 'é', 'ğ', '2']) assert.ok(!covers(range, letter.codePointAt(0)), `${letter} is not in it`);
});

test('every font stack names Readex Pro after Geist', () => {
    const sans = THEME.match(/const SANS_FACES = '([^']+)'/)[1];
    const mono = THEME.match(/const MONO_FACES = '([^']+)'/)[1];
    const page = STYLES.match(/html,\s*body \{[^}]*font-family:([^;]+);/)[1];

    for (const stack of [sans, mono, page]) {
        assert.ok(stack.includes('Readex Pro Variable'), stack);
        assert.ok(stack.indexOf('Geist') < stack.indexOf('Readex Pro Variable'), stack);
    }
});

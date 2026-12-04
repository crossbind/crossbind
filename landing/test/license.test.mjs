import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
    LANGUAGES, loadLanguages, localizePage, translate,
} from '../src/i18n/index.js';
import LICENSE_PAGE from '../src/pages/license.js';
import TERMS_PAGE from '../src/pages/terms.js';
import { SITE_ROUTES } from '../src/site-pages.js';

await loadLanguages();

const LICENSE = readFileSync(new URL('../../LICENSE', import.meta.url), 'utf8');
const flat = (text) => text.replace(/\s+/g, ' ').trim();

test('is a page of the site', () => {
    assert.ok(SITE_ROUTES.includes(LICENSE_PAGE.href));
});

test('shows the repository LICENSE word for word', () => {
    const shown = flat(LICENSE_PAGE.blocks.map((block) => block.text).join(' '));
    for (const paragraph of LICENSE.trim().split(/\n\s*\n/).slice(1)) assert.ok(shown.includes(flat(paragraph)), paragraph.slice(0, 40));
});

// In another language the copyright line keeps the notice and the names as LICENSE writes them, and says "and crossbind
// contributors" in the page's words, as the footer below it does.
test('the copyright line reads in each language, its notice and names as LICENSE writes them', () => {
    const line = flat(LICENSE.split(/\n\s*\n/).find((paragraph) => paragraph.startsWith('Copyright')));
    const notice = line.replace(/ and crossbind contributors$/, '');
    assert.notEqual(notice, line, 'the LICENSE copyright line ends in "and crossbind contributors"');
    for (const { code, dir } of LANGUAGES) {
        const shown = localizePage(code, LICENSE_PAGE).blocks.find(({ text }) => text.includes('Copyright')).text;
        // A right-to-left page keeps the notice a run of its own, between U+2068 and U+2069.
        const filled = dir === 'rtl' ? `\u2068${notice}\u2069` : notice;
        assert.equal(shown, `${filled} ${translate(code, 'and crossbind contributors')}`, code);
    }
});

test('the footer and the terms page link the license page, not GitHub', () => {
    const footer = readFileSync(new URL('../src/sections/Closing.jsx', import.meta.url), 'utf8');
    assert.ok(footer.includes('LICENSE_PAGE.href'));
    assert.ok(JSON.stringify(TERMS_PAGE).includes(`](${LICENSE_PAGE.href})`));
});

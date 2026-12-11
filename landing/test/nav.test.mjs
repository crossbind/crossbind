import { test } from 'node:test';
import assert from 'node:assert/strict';
import { EXTENSION_MAP } from '../src/data.js';
import { fitRow } from '../src/components/fitRow.js';
import { DOCS_BOOKS } from '../src/docs/books.js';
import { findGuidePage, GUIDE_PAGES, guideHref } from '../src/guide/nav.js';
import { referenceHref } from '../src/reference/nav.js';
import { findSitePage } from '../src/site-pages.js';

const headingIds = (page) => new Set(page.blocks.filter((block) => block.type === 'h2').map((block) => block.id));

test('the introduction is the guide index', () => {
    assert.equal(findGuidePage('/guide/')?.title, 'Introduction');
});

test("the Docs menu and the section switch open the guide's, the reference's and the tutorial's first pages", () => {
    assert.deepEqual(DOCS_BOOKS.map(({ id }) => id), ['guide', 'reference', 'tutorial']);
    for (const { id, href, prefix } of DOCS_BOOKS) {
        assert.ok(findSitePage(href), `${id}: no page at ${href}`);
        assert.ok(href.startsWith(`${prefix}/`), `${id}: ${href} is not under ${prefix}`);
    }
});

// Three books 60, 90 and 75px wide, 2px apart: 229px in one row.
const BOOK_WIDTHS = [{ id: 'guide', width: 60 }, { id: 'reference', width: 90 }, { id: 'tutorial', width: 75 }];

test("the docs switch beside a page's list shows its three books in one row where they fit", () => {
    assert.deepEqual(fitRow(BOOK_WIDTHS, 'guide', 229, 2), ['guide', 'reference', 'tutorial']);
});

test('a row too short for three leaves out the tutorial on a guide or reference page', () => {
    assert.deepEqual(fitRow(BOOK_WIDTHS, 'guide', 228, 2), ['guide', 'reference']);
    assert.deepEqual(fitRow(BOOK_WIDTHS, 'reference', 228, 2), ['guide', 'reference']);
});

test("a row too short for three leaves out the reference on the tutorial's own page", () => {
    assert.deepEqual(fitRow(BOOK_WIDTHS, 'tutorial', 228, 2), ['guide', 'tutorial']);
});

test('a row too short for two books shows none, and the switch goes', () => {
    assert.deepEqual(fitRow(BOOK_WIDTHS, 'guide', 151, 2), []);
    assert.deepEqual(fitRow(BOOK_WIDTHS, 'tutorial', 136, 2), []);
});

test('no two guide pages share a path', () => {
    const paths = GUIDE_PAGES.map((page) => page.path);
    assert.equal(new Set(paths).size, paths.length);
});

test('every guide and reference link of the home map names a page and one of its headings', () => {
    const rows = [EXTENSION_MAP.sources, EXTENSION_MAP.core, EXTENSION_MAP.outputs].flatMap((panel) => panel.rows);
    const targets = rows.filter((item) => item.guide !== undefined || item.reference !== undefined);

    for (const { guide, reference, anchor } of targets) {
        const href = guide !== undefined ? guideHref(guide) : referenceHref(reference);
        const page = findSitePage(href);
        assert.ok(page, `no page at ${href}`);
        if (anchor) assert.ok(headingIds(page).has(anchor), `${href} has no #${anchor}`);
    }
});

test('every project on the home map lights rows the map has', () => {
    const idsOf = (side) => new Set(EXTENSION_MAP[side].rows.map((row) => row.id));
    const sources = idsOf('sources');
    const outputs = idsOf('outputs');

    for (const preset of EXTENSION_MAP.presets) {
        for (const id of preset.sources) assert.ok(sources.has(id), `${preset.id} lights ${id}, which brings no code in`);
        for (const id of preset.outputs) assert.ok(outputs.has(id), `${preset.id} lights ${id}, which takes nothing out`);
        for (const id of Object.keys(preset.chips ?? {})) assert.ok(preset.outputs.includes(id) || preset.sources.includes(id), `${preset.id} names ${id} unlit`);
    }
});

import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import INTEGRATIONS_PAGE, { INTEGRATION_GROUPS } from '../src/guide/pages/integrations.js';
import { INTEGRATIONS_URL } from '../src/data.js';
import { DEFAULT_LANGUAGE, LANGUAGES } from '../src/i18n/index.js';
import { findSitePage } from '../src/site-pages.js';

const ITEMS = INTEGRATION_GROUPS.flatMap((group) => group.items);
const headingIds = (page) => new Set(page.blocks.filter((block) => block.type === 'h2').map((block) => block.id));
const read = (file) => readFileSync(new URL(`../../${file}`, import.meta.url), 'utf8');
const REDIRECTS = read('landing/public/_redirects');

test('the page is a page of the guide, in Get started, which /integrations/ in every language goes to', () => {
    assert.equal(findSitePage(INTEGRATIONS_URL)?.slug, INTEGRATIONS_PAGE.slug);
    assert.equal(findSitePage(INTEGRATIONS_URL).section, 'Get started');
    const prefixes = ['', ...LANGUAGES.filter(({ code }) => code !== DEFAULT_LANGUAGE).map(({ code }) => `/${code}`)];
    const rules = [...prefixes.flatMap((prefix) => [`${prefix}/integrations/ ${prefix}/guide/integrations/ 301`, `${prefix}/integrations ${prefix}/guide/integrations/ 301`]), '/integrations.md /guide/integrations.md 301'];
    for (const rule of rules) assert.ok(REDIRECTS.split('\n').includes(rule), rule);
});

test('every row opens a page of the site, at a heading that page has', () => {
    for (const item of ITEMS) {
        const [path, anchor] = item.href.split('#');
        const page = findSitePage(path);
        assert.ok(page, `${item.id}: ${path} is not a page of the site`);
        if (anchor) assert.ok(headingIds(page).has(anchor), `${item.id}: ${path} has no #${anchor}`);
    }
});

test("a row is one line of what the tool is, as an extension's is, with no link in it, because the whole row is the link", () => {
    for (const { id, summary } of ITEMS) {
        assert.ok(summary.length <= 110, `${id} is too long for its row`);
        assert.doesNotMatch(summary, /\.$/, id);
        assert.doesNotMatch(summary, /\]\(/, id);
    }
});

test('no two rows share an id, and every group of the page has an anchor of its own', () => {
    assert.equal(new Set(ITEMS.map((item) => item.id)).size, ITEMS.length);
    const anchors = INTEGRATIONS_PAGE.blocks.filter((block) => block.type === 'h2').map((block) => block.id);
    assert.equal(new Set(anchors).size, anchors.length);
    for (const group of INTEGRATION_GROUPS) assert.ok(anchors.includes(group.id), group.id);
});

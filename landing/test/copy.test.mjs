import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { HERO_HEADLINE, HERO_TERMINAL, OG_IMAGE_ALT, SITE_TITLE } from '../src/data.js';
import { GUIDE_PAGES } from '../src/guide/nav.js';
import { DEFAULT_LANGUAGE, loadLanguages, splitLanguage } from '../src/i18n/index.js';
import { markdownPages } from '../src/llms/index.js';

await loadLanguages();

// The site's copy reads as written by hand: periods, commas, colons and parentheses, no em dash. The pages under
// /api/ are docs/api word for word and keep their own style, and a translation its language's: Russian's dash is
// punctuation.
const EM_DASH = '—';

test('no page of the site uses an em dash', () => {
    const english = (entry) => !entry.path.startsWith('/api/') && splitLanguage(entry.path.replace(/\.md$/, '')).lang === DEFAULT_LANGUAGE;
    for (const page of markdownPages().filter(english)) {
        const at = page.markdown.indexOf(EM_DASH);
        assert.equal(at, -1, `${page.path}: …${page.markdown.slice(Math.max(0, at - 40), at + 40)}…`);
    }
});

const blocksOf = (blocks) => blocks.flatMap((block) => [block, ...blocksOf(block.blocks ?? []), ...(block.tabs ?? []).flatMap((tab) => blocksOf(tab.blocks))]);
const GUIDE_BLOCKS = GUIDE_PAGES.flatMap((page) => blocksOf(page.blocks).map((block) => ({ page: page.slug || 'introduction', block })));

// The guide's column is under 600 px wide, so a table with long cells wraps them into narrow strips; a name with a
// description reads as entries instead, at the column's full width.
const MAX_TABLE_COLUMNS = 3;
const MAX_TABLE_CELL = 100;

test('a guide table is short: at most three columns, and no long cell', () => {
    for (const { page, block } of GUIDE_BLOCKS.filter(({ block }) => block.type === 'table')) {
        assert.ok(block.head.length <= MAX_TABLE_COLUMNS, `${page}: ${block.head.join(' | ')}`);
        for (const cell of [...block.head, ...block.rows.flat()]) assert.ok(cell.length <= MAX_TABLE_CELL, `${page}: ${cell}`);
    }
});

// inline() reads `code` and **bold** one at a time, so code inside bold would show its backticks.
const INLINE_TOKEN = /(`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/g;
const textsOf = (block) => {
    switch (block.type) {
        case 'p':
        case 'callout':
            return [block.text];
        case 'ul':
        case 'ol':
            return block.items;
        case 'table':
            return [...block.head, ...block.rows.flat()];
        case 'entries':
            return block.items.flatMap((item) => [item.name, item.text, item.default ?? '']);
        default:
            return [];
    }
};

test('no bold text in the guide holds code', () => {
    for (const { page, block } of GUIDE_BLOCKS) {
        for (const text of textsOf(block)) {
            const bold = String(text).split(INLINE_TOKEN).find((part) => part.startsWith('**') && part.includes('`'));
            assert.equal(bold, undefined, `${page}: ${bold}`);
        }
    }
});

test('the not-found page is titled like every other page', () => {
    const html = readFileSync(new URL('../public/404.html', import.meta.url), 'utf8');
    assert.match(html, /<title>Not found · crossbind<\/title>/);
});

test('the hero headline, the page title, the share image text and the README say the same thing', () => {
    const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
    const page = read('../index.html');
    assert.equal(HERO_HEADLINE, 'Create JavaScript applications\nwith zero-binding C++ and Rust');
    assert.ok(read('../src/sections/Hero.jsx').includes('t(HERO_HEADLINE)'));
    assert.equal(SITE_TITLE, 'crossbind · Create JavaScript applications with zero-binding C++ and Rust');
    assert.ok(page.includes(`<title>${SITE_TITLE}</title>`));
    // Written per page by main.jsx, in the page's language; a copy in the template would sit beside it.
    assert.equal(OG_IMAGE_ALT, 'crossbind: Create JavaScript applications with zero-binding C++ and Rust');
    assert.ok(!page.includes('og:image:alt'));
    // So is the image, which says the headline in the page's language.
    assert.doesNotMatch(page, /property="og:image"|name="twitter:image"/);
    assert.ok(read('../../core/crossbind/README.md').includes('<strong>Create JavaScript applications with zero-binding C++ and Rust</strong>'));
});

test('the hero terminal types only commands docs/api documents, each under the kind of project it is for', () => {
    const api = new URL('../../docs/api/', import.meta.url);
    const docs = readdirSync(api).filter((name) => name.endsWith('.md')).map((name) => readFileSync(new URL(name, api), 'utf8')).join('\n');
    assert.ok(HERO_TERMINAL?.length > 0);
    HERO_TERMINAL.forEach(({ comment, command }) => {
        assert.match(comment, /^For \w+ projects$/);
        assert.ok(docs.includes(`\`${command.replace(/^npx /, '')}\``), command);
    });
});

test('the code window links the playground as "Try in Playground", and as "Try" alone on a phone', () => {
    const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
    assert.match(read('../src/sections/Hero.jsx'), /<TurboMenuLink[^>]*label=\{t\('Try in Playground'\)\}[^>]*short=\{t\('Try'\)\}/);
    assert.match(read('../src/components/turbo.jsx'), /aria-label=\{label\}[\s\S]*<span className="turbo-link-label">\{label\}<\/span>\s*<span className="turbo-link-short" aria-hidden="true">\{short\}<\/span>/);
    assert.match(read('../src/styles.css'), /\.turbo-link-short \{\s*display: none;\s*\}/);
    assert.match(read('../src/styles.css'), /@media \(max-width: 480px\) \{[^@]*\.turbo-link-label \{\s*display: none;\s*\}\s*\.turbo-link-short \{\s*display: inline;\s*\}/);
});

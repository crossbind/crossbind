import {
    DEFAULT_LANGUAGE, catalogOf, isTranslated, localizePage, localizePath,
} from '../i18n/index.js';
import { LIBRARY_ROWS } from '../ports/pages.js';
import { SITE_PAGES } from '../site-pages.js';
import { prepareIndex, rankSearch } from './rank-search.js';

function blockText(block) {
    switch (block.type) {
        case 'p':
        case 'h2':
        case 'h3':
            return block.text;
        case 'ul':
        case 'ol':
            return block.items.join(' ');
        case 'callout':
            return `${block.title || ''} ${block.text}`;
        case 'table':
            return [...block.head, ...block.rows.flat()].join(' ');
        case 'entries':
            return block.items.flatMap((item) => [item.name, item.type, item.text, item.default]).filter(Boolean).join(' ');
        // Code is skipped: matching on snippets buries the prose that explains them.
        default:
            return '';
    }
}

const libraries = new Map(LIBRARY_ROWS.map((row) => [row.id, row]));

// Search and quote the words a visitor reads, without Markdown link destinations or formatting.
const plain = (text) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/`|\*\*/g, '').replace(/\s+/g, ' ').trim();

// Store each paragraph once. A page owns its introduction and any unanchored text.
// Each indexed section owns its own body and keeps the page title for context.
function pageEntries(page, lang) {
    const href = localizePath(lang, page.href);
    const entry = { title: page.title, href, sub: page.description, body: [page.lede] };
    const entries = [entry];
    let current = entry;
    for (const block of page.blocks) {
        if (block.type === 'h2' && block.id && page.shouldIndexSections !== false) {
            current = { title: block.text, href: `${href}#${block.id}`, sub: page.title, body: [] };
            entries.push(current);
        } else {
            current.body.push(blockText(block));
        }
    }
    if (page.kind === 'port') {
        const { platforms, package: name } = libraries.get(page.port.family);
        entry.platforms = platforms;
        entry.keywords = ['libraries', page.port.family, name, ...platforms];
        if (platforms.includes('ios') && platforms.includes('android')) entry.keywords.push('react native');
    }
    return entries.map(({ body, ...item }) => ({ ...item, text: plain(body.join(' ')) }));
}

export function searchIndex(lang) {
    const entries = SITE_PAGES.flatMap((page) => pageEntries(isTranslated(lang, page.href) ? localizePage(lang, page) : page, lang));
    return { entries, rules: lang === DEFAULT_LANGUAGE ? {} : catalogOf(lang).search };
}

// The browser builds an index only when a visitor searches in that language.
const INDEXES = new Map();

export function searchGuide(query, lang = DEFAULT_LANGUAGE) {
    if (!query.trim()) return [];
    if (!INDEXES.has(lang)) INDEXES.set(lang, prepareIndex(searchIndex(lang), lang));
    return rankSearch(INDEXES.get(lang), query, lang);
}

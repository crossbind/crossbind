import {
    DEFAULT_LANGUAGE, isTranslated, localizePage, localizePath,
} from '../i18n/index.js';
import { SITE_PAGES } from '../site-pages.js';
import { fold, rankSearch } from './rank-search.js';

// Search index over every page of the site - guide, reference, Libraries and changelog. The copy
// is already data in this bundle, so the index is derived from it at load: no crawler, no extra
// build step, no index to download. gdal3.js reaches for pagefind
// because its pages are hand-written HTML; here the pages are objects.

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

// One entry per page plus one per h2, so a hit lands on the section that answers the question.
function pageEntries(page, lang) {
    const href = localizePath(lang, page.href);
    const sections = [];
    let current = null;

    page.blocks.forEach((block) => {
        if (block.type === 'h2' && block.id) {
            current = {
                title: block.text, href: `${href}#${block.id}`, sub: page.title, body: [],
            };
            sections.push(current);
            return;
        }
        const text = blockText(block);
        if (text && current) current.body.push(text);
    });

    return [
        {
            title: page.title,
            sub: page.description,
            href,
            body: [page.lede, page.description, ...page.blocks.map(blockText)].join(' '),
        },
        ...(page.shouldIndexSections === false ? [] : sections).map((section) => ({
            title: section.title,
            sub: section.sub,
            href: section.href,
            body: section.body.join(' '),
        })),
    ];
}

// The same entries are written as a static asset per language for the Pages search endpoint.
export function searchIndex(lang) {
    const lower = (text) => fold(text, lang);
    const pages = SITE_PAGES.map((page) => (isTranslated(lang, page.href) ? localizePage(lang, page) : page));
    return pages.flatMap((page) => pageEntries(page, lang)).map(({ title, sub, href, body }) => ({
        title, sub, href,
        haystack: lower(`${title} ${sub} ${body}`),
        lowerTitle: lower(title),
        lowerSub: lower(sub),
    }));
}

// The browser builds an index only when a visitor searches in that language.
const INDEXES = new Map();

export function searchGuide(query, lang = DEFAULT_LANGUAGE) {
    if (!query.trim()) return [];
    if (!INDEXES.has(lang)) INDEXES.set(lang, searchIndex(lang));
    return rankSearch(INDEXES.get(lang), query, lang);
}

import {
    DEFAULT_LANGUAGE, isTranslated, localizePage, localizePath,
} from '../i18n/index.js';
import { SITE_PAGES } from '../site-pages.js';

// Search index over every page of the site - guide, reference, Libraries and changelog. The copy
// is already data in this bundle, so the index is derived from it at load: no crawler, no extra
// build step, no index to download. gdal3.js reaches for pagefind
// because its pages are hand-written HTML; here the pages are objects.

const MAX_RESULTS = 8;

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

// Lower case goes by the language, so Turkish İ and I fold as Turkish does, and ’ reads as ': a page writes one (French
// ’, English ') and a reader types either, as their keyboard gives it.
const fold = (text, lang) => text.toLocaleLowerCase(lang).replaceAll('’', "'");

// One index per language, built the first time it is searched: a page translated into it in its words and under its
// address, every other page in English.
const INDEXES = new Map();

function indexFor(lang) {
    if (!INDEXES.has(lang)) {
        const lower = (text) => fold(text, lang);
        const pages = SITE_PAGES.map((page) => (isTranslated(lang, page.href) ? localizePage(lang, page) : page));
        INDEXES.set(lang, pages.flatMap((page) => pageEntries(page, lang)).map((entry) => ({
            ...entry,
            haystack: lower(`${entry.title} ${entry.sub} ${entry.body}`),
            lowerTitle: lower(entry.title),
            lowerSub: lower(entry.sub),
        })));
    }
    return INDEXES.get(lang);
}

// Capped, because past a handful the count says "this page is about it" and nothing more.
const MAX_FREQUENCY_BONUS = 5;

function countOccurrences(haystack, term) {
    let count = 0;
    let at = haystack.indexOf(term);
    while (at !== -1 && count < MAX_FREQUENCY_BONUS) {
        count += 1;
        at = haystack.indexOf(term, at + term.length);
    }
    return count;
}

function scoreEntry(entry, terms) {
    let score = 0;
    for (const term of terms) {
        if (!entry.haystack.includes(term)) return 0;
        if (entry.lowerTitle.startsWith(term)) score += 100;
        else if (entry.lowerTitle.includes(term)) score += 60;
        else if (entry.lowerSub.includes(term)) score += 25;
        // Frequency separates the page that is about a term from one that mentions it in passing.
        score += countOccurrences(entry.haystack, term);
    }
    return score;
}

export function searchGuide(query, lang = DEFAULT_LANGUAGE) {
    const terms = fold(query, lang).trim().split(/\s+/).filter(Boolean);
    if (terms.length === 0) return [];

    return indexFor(lang)
        .map((entry) => ({ entry, score: scoreEntry(entry, terms) }))
        .filter((hit) => hit.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, MAX_RESULTS)
        .map((hit) => hit.entry);
}

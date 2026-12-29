import {
    DEFAULT_LANGUAGE, LANGUAGES, fillIn, formOf, hasPluralForms, hasTypesetting, isSingular, localeOf, typesetWords,
} from '../../../tooling/learn/src/i18n/languages.js';

export * from '../../../tooling/learn/src/i18n/languages.js';

// English pages sit at the root and every other language under /<code>/. A page joins a language only once all of it is
// translated, and a language joins the site only once every page is in it, so a reader never lands on a half-translated
// page nor follows a link out of their language (test/i18n.test.mjs). Must stay importable from Node with no JSX:
// vite.config.js reads it.

// The hreflang codes a language's pages answer to: its own, and its catch-all for the language's readers in a region the
// site has no pages for, as Google asks of a language with pages for several regions: zh-Hant takes a Traditional
// Chinese reader in Hong Kong to the Taiwanese pages, zh-Hans a Simplified Chinese one in Singapore to the mainland's.
export const hreflangsOf = (lang) => {
    const { code, catchall } = LANGUAGES.find((language) => language.code === lang);
    return catchall ? [code, catchall] : [code];
};

// The words a count takes, filled with `values` as translate's are: its singular's translation or its plural's, by the
// language's rule, or in a language that writes its plural forms, the form of the count's category. Every count picks
// its form here; counted (apps/controls.jsx) fills in the count in the language's digits.
export function translateCount(lang, count, { one, other }, values) {
    if (!hasPluralForms(lang)) return translate(lang, isSingular(lang, count) ? one : other, values);
    const form = formOf(catalogOf(lang).messages[other], localeOf(lang), count);
    return values ? fillIn(form, values, lang) : form;
}

// Each language's catalog is a chunk of its own, so a reader downloads the words of their page's language alone: the
// browser loads it (loadLanguage) before the page renders, and the build and the tests load every one (loadLanguages).
const LOADERS = Object.freeze({
    ar: () => import('./ar/index.js'),
    de: () => import('./de/index.js'),
    es: () => import('./es/index.js'),
    fr: () => import('./fr/index.js'),
    id: () => import('./id/index.js'),
    it: () => import('./it/index.js'),
    ja: () => import('./ja/index.js'),
    ko: () => import('./ko/index.js'),
    pl: () => import('./pl/index.js'),
    'pt-BR': () => import('./pt-BR/index.js'),
    ru: () => import('./ru/index.js'),
    tr: () => import('./tr/index.js'),
    vi: () => import('./vi/index.js'),
    'zh-CN': () => import('./zh-CN/index.js'),
    'zh-TW': () => import('./zh-TW/index.js'),
});
const loaded = new Map();

// A catalog as its pages show it, its words typeset the language's way (typeset): every translation and plural form,
// and the prose of each release note, whose code, ids and file names stay as written.
const typesetBlock = (lang, block) =>
    Object.fromEntries(Object.entries(block).map(([field, value]) => [field, PROSE.has(field) ? typesetWords(lang, value) : value]));
export function typesetCatalog(lang, catalog) {
    if (!hasTypesetting(lang)) return catalog;
    const { releaseNotes, ...words } = catalog;
    const notes = Object.entries(releaseNotes).map(([version, note]) => [version, { ...note, blocks: note.blocks.map((block) => typesetBlock(lang, block)) }]);
    return { ...typesetWords(lang, words), releaseNotes: Object.fromEntries(notes) };
}

export async function loadLanguage(lang) {
    if (lang === DEFAULT_LANGUAGE || loaded.has(lang)) return;
    if (!LOADERS[lang]) throw new Error(`The site has no catalog for the language ${lang}.`);
    loaded.set(lang, typesetCatalog(lang, (await LOADERS[lang]()).default));
}

export const loadLanguages = () => Promise.all(LANGUAGES.map(({ code }) => loadLanguage(code)));

// A language's catalog (tr/index.js): its pages, its messages and the rest.
export function catalogOf(lang) {
    const catalog = loaded.get(lang);
    if (!catalog) throw new Error(`The ${lang} catalog is not loaded: a page in ${lang} awaits loadLanguage('${lang}') before it renders.`);
    return catalog;
}

// A page's address in a language, ending in the slash every page's address has (a page renders from its path without
// it). Every page of the site is in every language (test/i18n.test.mjs), so this needs no catalog: the language menu of
// an English page links the others' without loading them.
export function pathIn(lang, path) {
    const page = path.endsWith('/') ? path : `${path}/`;
    return lang === DEFAULT_LANGUAGE ? page : `/${lang}${page}`;
}

// Marks a string kept in data as one to translate, leaving it as it is: test/i18n.test.mjs finds it by this call.
export const msg = (text) => text;

const pathOf = (url) => String(url).split(/[?#]/)[0].replace(/\/+$/, '') || '/';

// A page of a language's list, or one ending in /* for that page and every page under it, as /packages/* stands for
// the page of every package.
const holds = (page, path) => {
    if (!page.endsWith('/*')) return pathOf(page) === path;
    const base = pathOf(page.slice(0, -1));
    return path === base || path.startsWith(`${base}/`);
};

// '/tr/guide/x/' -> { lang: 'tr', path: '/guide/x/' }; a path without a language prefix is English.
export function splitLanguage(url = '/') {
    const lang = LANGUAGES.find(({ code }) => code !== DEFAULT_LANGUAGE && (url === `/${code}` || url.startsWith(`/${code}/`)))?.code;
    if (!lang) return { lang: DEFAULT_LANGUAGE, path: url };
    return { lang, path: url.slice(lang.length + 1) || '/' };
}

export function isTranslated(lang, url) {
    if (lang === DEFAULT_LANGUAGE) return true;
    const path = pathOf(url);
    return catalogOf(lang).pages.some((page) => holds(page, path));
}

// Whether search engines may list a page in `lang`. A package's page is names and versions, much the same in every
// language, so the English one alone is listed: a translated one says noindex, and neither the sitemap nor an hreflang
// names it.
export const isIndexed = (lang, url) => lang === DEFAULT_LANGUAGE || !holds('/packages/*', pathOf(url));

// Where a link on a page in `lang` goes: the same language where the target is translated, else the English page.
export function localizePath(lang, href) {
    if (lang === DEFAULT_LANGUAGE || !href?.startsWith('/') || !isTranslated(lang, href)) return href;
    return `/${lang}${href}`;
}

export function translate(lang, text, values) {
    const own = (lang === DEFAULT_LANGUAGE ? undefined : catalogOf(lang).messages[text]) ?? text;
    return values ? fillIn(own, values, lang) : own;
}

// A page's sentence with release data in it (a version, a count, a list of what npm serves) is a template the page
// fills, so its translation is keyed by the template and outlasts every release. `prose` names the values that are
// English text themselves, translated in turn. test/i18n.test.mjs finds the template by this call, as it does msg's.
const FILLED = new Map();
export function fill(template, values = {}, prose = []) {
    const text = fillIn(template, values, DEFAULT_LANGUAGE);
    FILLED.set(text, { template, values, prose });
    return text;
}

// A guide sidebar group's name. A table of its own, as a group can share its English with a button: "Get started".
export const sectionLabel = (lang, label) => (lang === DEFAULT_LANGUAGE ? label : (catalogOf(lang).sections[label] ?? label));

// The fields a reader reads, of a page and of its blocks; the rest stay as written: ids, code, file names, an entry's
// name and type. A field in neither list is reported, so a new kind of block cannot reach a page untranslated.
const PROSE = new Set([
    'title', 'headTitle', 'description', 'lede', 'text', 'items', 'head', 'rows', 'summary', 'label', 'default', 'part', 'intro', 'shown', 'note', 'impossible', 'cells',
]);
const AS_WRITTEN = new Set([
    'type', 'id', 'slug', 'path', 'href', 'section', 'book', 'code', 'file', 'tone', 'name', 'kind', 'sample', 'demo', 'native', 'nativeSource', 'usage',
    'expected', 'init', 'version', 'license', 'category', 'marks', 'range', 'role', 'package', 'install', 'includedBy', 'mark',
]);
// A catalog's own entry a page carries for its facts (an extension's package, a port's version and license, a release's
// day and links, a comparison's day of measurement), whose words the page has already, and the page's blocks in another
// language (`blocksIn(lang)`).
const DATA = new Set(['extension', 'port', 'release', 'blocksIn', 'platforms', 'keywords', 'compare']);
// A text of inline code alone, as a table cell's `@crossbind/extension-gdal-darwin`, or of a version alone, as the heading
// v2.0.0-beta.84, reads the same in every language.
const CODE_ONLY = /^(?:`[^`]+`[\s,]*)+$/;
const VERSION_ONLY = /^v?\d+\.\d+\.\d+(?:-[a-z]+\.\d+)?$/;
const localizeLinks = (lang, text) => text.replace(/\]\(([^)\s]+)\)/g, (whole, target) => `](${localizePath(lang, target)})`);

// A page in `lang`: its prose translated and its links kept in the language. A block marked `verbatim` keeps its words
// as written: a package page's commit lines, English on purpose, and a release note already in the language. A page
// that carries its blocks in the language (`blocksIn(lang)`, the changelog's translated notes) shows those. `report` hears of
// a missing translation (`missing`), a field it does not know (`unknown`) and every key it used (`used`), for
// test/i18n.test.mjs.
export function localizePage(lang, page, report = {}) {
    if (!page || lang === DEFAULT_LANGUAGE) return page;
    const { messages } = catalogOf(lang);
    // A sentence, or a filled one by its template, whose prose values are sentences in turn: filled ones too.
    const sentence = (text) => {
        if (CODE_ONLY.test(text) || VERSION_ONLY.test(text)) return text;
        const filled = FILLED.get(text);
        const key = filled?.template ?? text;
        report.used?.(key);
        if (!Object.hasOwn(messages, key)) report.missing?.(key);
        if (!filled) return translate(lang, text);
        const values = { ...filled.values };
        for (const name of filled.prose) values[name] = Array.isArray(values[name]) ? values[name].map(sentence) : sentence(values[name]);
        return translate(lang, key, values);
    };
    const walk = (value, field, isVerbatim) => {
        if (DATA.has(field)) return value;
        if (Array.isArray(value)) return value.map((item) => walk(item, field, isVerbatim));
        if (value && typeof value === 'object') {
            const inner = isVerbatim || value.verbatim === true;
            // A prompt's code is the reader's own words to their coding agent, so it reads in the language like text.
            const fieldOf = (key) => (key === 'code' && value.file === 'prompt' ? 'text' : key);
            return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, walk(item, fieldOf(key), inner)]));
        }
        if (typeof value !== 'string' || !value || AS_WRITTEN.has(field)) return value;
        // The names in a comparison's table, which link their own comparisons.
        if (field === 'tools') return localizeLinks(lang, value);
        if (!PROSE.has(field)) {
            report.unknown?.(field, value);
            return value;
        }
        return localizeLinks(lang, isVerbatim ? value : sentence(value));
    };
    const own = page.blocksIn?.(lang);
    return walk(own ? { ...page, blocks: own } : page, '', false);
}

// The translated pages the prerenderer adds to the English routes, out of the site's `routes`: /tr/,
// then /tr/<page>/.
export const translatedRoutes = (routes) => LANGUAGES
    .filter(({ code }) => code !== DEFAULT_LANGUAGE)
    .flatMap(({ code }) => [...new Set(['/', ...routes])].filter((route) => isTranslated(code, route)).map((route) => pathIn(code, route)));

// The pages the sitemap lists: the home page, the site's `routes` and their translations, but for those kept from search.
export const sitemapRoutes = (routes) => ['/', ...routes, ...translatedRoutes(routes)].filter((route) => {
    const { lang, path } = splitLanguage(route);
    return isIndexed(lang, path);
});

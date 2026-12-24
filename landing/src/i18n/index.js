// The site's languages. English pages sit at the root and every other language under /<code>/. A page joins a
// language only once all of it is translated, and a language joins the site only once every page is in it, so a reader
// never lands on a half-translated page nor follows a link out of their language (test/i18n.test.mjs). `locale` writes
// a date the language's way; `dir: 'rtl'` lays out from the right a language whose script runs from the right;
// `catchall` is a further hreflang its pages answer to (hreflangsOf). Must stay importable from Node with no JSX:
// vite.config.js reads it.
export const LANGUAGES = Object.freeze([
    { code: 'en', name: 'English', locale: 'en-GB' },
    { code: 'id', name: 'Bahasa Indonesia', locale: 'id' },
    { code: 'de', name: 'Deutsch', locale: 'de' },
    { code: 'es', name: 'Español', locale: 'es' },
    { code: 'fr', name: 'Français', locale: 'fr' },
    { code: 'it', name: 'Italiano', locale: 'it' },
    { code: 'pl', name: 'Polski', locale: 'pl' },
    { code: 'pt-BR', name: 'Português (Brasil)', locale: 'pt-BR' },
    { code: 'vi', name: 'Tiếng Việt', locale: 'vi' },
    { code: 'tr', name: 'Türkçe', locale: 'tr-TR' },
    { code: 'ru', name: 'Русский', locale: 'ru' },
    { code: 'ar', name: 'العربية', locale: 'ar', dir: 'rtl' },
    { code: 'ko', name: '한국어', locale: 'ko-KR' },
    { code: 'ja', name: '日本語', locale: 'ja-JP' },
    { code: 'zh-CN', name: '简体中文', locale: 'zh-CN', catchall: 'zh-Hans' },
    { code: 'zh-TW', name: '繁體中文', locale: 'zh-TW', catchall: 'zh-Hant' },
]);
export const DEFAULT_LANGUAGE = 'en';

// How a language writes numbers and dates: 1,234 in English, 1.234 in Turkish.
export const localeOf = (lang) => LANGUAGES.find(({ code }) => code === lang).locale;
export const directionOf = (lang) => LANGUAGES.find(({ code }) => code === lang)?.dir;

// The hreflang codes a language's pages answer to: its own, and its catch-all for the language's readers in a region the
// site has no pages for, as Google asks of a language with pages for several regions: zh-Hant takes a Traditional
// Chinese reader in Hong Kong to the Taiwanese pages, zh-Hans a Simplified Chinese one in Singapore to the mainland's.
export const hreflangsOf = (lang) => {
    const { code, catchall } = LANGUAGES.find((language) => language.code === lang);
    return catchall ? [code, catchall] : [code];
};

// Whether a count takes a noun's singular, by the language's own rule: 1 alone in English and Turkish, 0 and 1 in French,
// 1 and 1,5 in Brazilian Portuguese. A noun shown with a count picks its form by this, never by `count === 1`. CLDR files
// a Brazilian Portuguese 0 under "one" with 1, and usage is split; the site writes "0 arquivos", as a singular after a
// count reads as a missing plural.
const ZERO_IS_PLURAL = new Set(['pt-BR']);
export const isSingular = (lang, count) =>
    !(count === 0 && ZERO_IS_PLURAL.has(lang)) && new Intl.PluralRules(localeOf(lang)).select(count) === 'one';

// A language whose count's noun takes a form for each of its CLDR plural categories, where a singular and a plural are
// too few: Arabic's zero, one, two, few, many and other, Russian's and Polish's one, few, many and other. Its catalog
// holds a count's forms under the English plural. A language opts in here before its first string, so
// scripts/site/i18n.mjs asks for the forms. French, Spanish, Italian and Brazilian Portuguese have CLDR's "many" too, for
// round millions, and keep their two.
const PLURAL_FORMS = new Set(['ar', 'pl', 'ru']);
export const hasPluralForms = (lang) => PLURAL_FORMS.has(lang);
export const pluralCategoriesOf = (locale) => new Intl.PluralRules(locale).resolvedOptions().pluralCategories;

// A count's noun as a page marks it, its English singular and plural: plural('{count} file', '{count} files').
// test/i18n.test.mjs and scripts/site/i18n.mjs find the pair by this call.
export const plural = (one, other) => Object.freeze({ one, other });

// A count's form in a language that writes its plural forms: its category's, never another's, so a missing one throws.
export function formOf(forms, locale, count) {
    const category = new Intl.PluralRules(locale).select(count);
    if (typeof forms?.[category] !== 'string') throw new Error(`${JSON.stringify(forms)} has no "${category}" form, which ${count} takes.`);
    return forms[category];
}

// The words a count takes, filled with `values` as translate's are: its singular's translation or its plural's, by the
// language's rule, or in a language that writes its plural forms, the form of the count's category. Every count picks
// its form here; counted (apps/controls.jsx) fills in the count in the language's digits.
export function translateCount(lang, count, { one, other }, values) {
    if (!PLURAL_FORMS.has(lang)) return translate(lang, isSingular(lang, count) ? one : other, values);
    const form = formOf(catalogOf(lang).messages[other], localeOf(lang), count);
    return values ? fillIn(form, values, lang) : form;
}

// What a language writes where the code joins what it shows: between a list's items, "Web and Node.js, Android, iOS";
// between the parts of one description, "photo.jpg, 640×480"; where English puts a semicolon; between a label and its
// value, "repaired: Polygon"; after a sentence that another follows; and between two words. Chinese writes 、，；：。 and
// nothing; Japanese 、 between items and parts, 。 where English puts a semicolon, which Japanese keeps for English text
// alone, and ： after a label. French sets a narrow no-break space (U+202F) before its semicolon and a no-break space
// (U+00A0) before its colon. Arabic writes its own comma ، and semicolon ؛.
const SEPARATORS = Object.freeze({
    ar: Object.freeze({ list: '، ', clause: '، ', semicolon: '؛ ', colon: ': ', stop: '. ', word: ' ' }),
    fr: Object.freeze({ list: ', ', clause: ', ', semicolon: '\u202f; ', colon: '\u00a0: ', stop: '. ', word: ' ' }),
    ja: Object.freeze({ list: '、', clause: '、', semicolon: '。', colon: '：', stop: '。', word: '' }),
    'zh-CN': Object.freeze({ list: '、', clause: '，', semicolon: '；', colon: '：', stop: '。', word: '' }),
    'zh-TW': Object.freeze({ list: '、', clause: '，', semicolon: '；', colon: '：', stop: '。', word: '' }),
});
const SPACED = Object.freeze({ list: ', ', clause: ', ', semicolon: '; ', colon: ': ', stop: '. ', word: ' ' });
export const separatorsOf = (lang) => SEPARATORS[lang] ?? SPACED;

// What a language's typesetting asks of its words beyond the words themselves. Polish keeps a one-letter word (a, i, o,
// u, w, z) off the end of a line, as Polish typesetting and Microsoft's Polish style guide (4.2.11) do, joining it to
// the word after it with a no-break space (U+00A0). The catalogs keep plain spaces: loadLanguage sets them as a page
// shows them. Inline code and a link's address keep their characters, and a placeholder stays whole.
const KEPT_OR_ONE_LETTER_WORD = /(`[^`]*`|\]\([^)\s]*\))|([aiouwz]) (?=\S)/giu;
const OPENS_A_WORD = /[\s(\[„«"]/u;
const TYPESETTING = Object.freeze({
    pl: (text) => text.replace(KEPT_OR_ONE_LETTER_WORD, (whole, kept, letter, offset) => {
        if (kept) return kept;
        return offset === 0 || OPENS_A_WORD.test(text[offset - 1]) ? `${letter}\u00a0` : whole;
    }),
});
export const typeset = (lang, text) => (Object.hasOwn(TYPESETTING, lang) && typeof text === 'string' ? TYPESETTING[lang](text) : text);
// A line a reader copies for a terminal or a coding agent: plain spaces, as the catalog writes it.
export const untypeset = (text) => text.replaceAll('\u00a0', ' ');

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
const typesetWords = (lang, value) => {
    if (typeof value === 'string') return typeset(lang, value);
    if (Array.isArray(value)) return value.map((item) => typesetWords(lang, item));
    if (!value || typeof value !== 'object') return value;
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, typesetWords(lang, item)]));
};
const typesetBlock = (lang, block) =>
    Object.fromEntries(Object.entries(block).map(([field, value]) => [field, PROSE.has(field) ? typesetWords(lang, value) : value]));
export function typesetCatalog(lang, catalog) {
    if (!Object.hasOwn(TYPESETTING, lang)) return catalog;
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

// Where a link on a page in `lang` goes: the same language where the target is translated, else the English page.
export function localizePath(lang, href) {
    if (lang === DEFAULT_LANGUAGE || !href?.startsWith('/') || !isTranslated(lang, href)) return href;
    return `/${lang}${href}`;
}

// A list fills its place as items separated the language's way (separatorsOf). A value that is a function of the
// language, as a date is, gives its words in the language of the text it fills.
const shown = (value, lang) => {
    if (typeof value === 'function') return value(lang);
    return Array.isArray(value) ? value.join(separatorsOf(lang).list) : String(value);
};
// On a right-to-left page a filled-in value, and each item of a list, is a run of its own between U+2068 and U+2069, so
// a number, a name or an English word keeps its order and leaves the sentence's alone. In inline code or a link's
// address it stays bare: a copied command or a followed link carries no marks.
const [FSI, PDI] = ['\u2068', '\u2069'];
const KEPT_OR_PLACEHOLDER = /(`[^`]*`|\]\([^)\s]*\))|\{(\w+)\}/g;
export function fillIn(text, values, lang, direction = directionOf(lang)) {
    const bare = (part) => part.replace(/\{(\w+)\}/g, (whole, name) => (name in values ? shown(values[name], lang) : whole));
    if (direction !== 'rtl') return bare(text);
    const isolated = (value) => `${FSI}${shown(value, lang)}${PDI}`;
    return text.replace(KEPT_OR_PLACEHOLDER, (whole, kept, name) => {
        if (kept) return bare(kept);
        if (!(name in values)) return whole;
        return Array.isArray(values[name]) ? values[name].map(isolated).join(separatorsOf(lang).list) : isolated(values[name]);
    });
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

// The translated pages the prerenderer and the sitemap add to the English routes, out of the site's `routes`: /tr/,
// then /tr/<page>/.
export const translatedRoutes = (routes) => LANGUAGES
    .filter(({ code }) => code !== DEFAULT_LANGUAGE)
    .flatMap(({ code }) => [...new Set(['/', ...routes])].filter((route) => isTranslated(code, route)).map((route) => pathIn(code, route)));

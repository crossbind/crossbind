// The languages crossbind.dev and the crossbind app read in, and what each writes its own way. `locale` writes a date the
// language's way; `dir: 'rtl'` lays out from the right a language whose script runs from the right; `catchall` is a
// further hreflang the site's pages answer to. Must stay importable from Node with no JSX.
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
export const hasTypesetting = (lang) => Object.hasOwn(TYPESETTING, lang);
// Every string of a catalog's, a count's forms among them, typeset.
export const typesetWords = (lang, value) => {
    if (typeof value === 'string') return typeset(lang, value);
    if (Array.isArray(value)) return value.map((item) => typesetWords(lang, item));
    if (!value || typeof value !== 'object') return value;
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, typesetWords(lang, item)]));
};
// A line a reader copies for a terminal or a coding agent: plain spaces, as the catalog writes it.
export const untypeset = (text) => text.replaceAll('\u00a0', ' ');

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

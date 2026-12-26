import {
    DEFAULT_LANGUAGE, fillIn, formOf, hasPluralForms, isSingular, localeOf, typesetWords,
} from '@crossbind/learn/src/i18n/languages.js';

// The page's words in the language it shows, keyed by their English, which stands where a language has none. Each
// language's catalog (tr/index.js) is a chunk of its own, loaded as the page comes to show it: the page renders again
// after setLanguage(). Must stay importable from Node with no JSX.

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

let shown = { lang: DEFAULT_LANGUAGE, messages: {} };
let asked = DEFAULT_LANGUAGE;

export async function setLanguage(code) {
    asked = code;
    const messages = code === DEFAULT_LANGUAGE ? {} : typesetWords(code, (await LOADERS[code]()).default);
    if (asked === code) shown = { lang: code, messages };
}

export function t(text, values) {
    const own = Object.hasOwn(shown.messages, text) ? shown.messages[text] : text;
    return values ? fillIn(own, values, shown.lang) : own;
}

// Marks a string kept in data as one to translate: test/i18n.test.mjs finds it by this call.
export const msg = (text) => text;

// The words a count takes, plural('{count} file', '{count} files'), by the language's own rule.
export function counted(count, { one, other }) {
    const { lang, messages } = shown;
    const form = hasPluralForms(lang) ? formOf(messages[other], localeOf(lang), count) : t(isSingular(lang, count) ? one : other);
    return fillIn(form, { count }, lang);
}

// A text with elements in the places of its {placeholders}.
export const rich = (text, elements) => t(text).split(/\{(\w+)\}/).map((part, at) => (at % 2 ? elements[part] : part));

// What @crossbind/learn takes to say its own words in the page's language.
export const i18n = Object.freeze({ get lang() { return shown.lang; }, t });

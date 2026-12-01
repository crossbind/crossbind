import { DEFAULT_LANGUAGE, LANGUAGES, msg } from '../i18n/index.js';

// Fixed locales and zone: these render during prerender in Node and again on hydration in the browser, and the two
// must agree byte for byte. Each language writes a date its own way (its locale in LANGUAGES): 30 November 2026,
// 30 Kasım 2026.
const formats = (month) =>
    Object.fromEntries(
        LANGUAGES.map(({ code, locale }) => [code, new Intl.DateTimeFormat(locale, { day: 'numeric', month, year: 'numeric', timeZone: 'UTC' })]),
    );
const LONG = formats('long');
const SHORT = formats('short');

export const formatPublishedAt = (iso, lang = DEFAULT_LANGUAGE) => LONG[lang].format(new Date(iso));
export const formatPublishedAtShort = (iso, lang = DEFAULT_LANGUAGE) => SHORT[lang].format(new Date(iso));

export const CHANNEL_LABEL = { beta: msg('Beta'), rc: msg('Release candidate'), stable: msg('Stable') };

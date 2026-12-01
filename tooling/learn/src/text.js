// The words @crossbind/learn shows are English, each passed through `t(text, values)` with the English as its key. A
// caller in another language hands in its own { lang, t } (crossbind.dev's src/i18n); without one, English only fills
// in the {placeholders}.
export const english = (text, values = {}) => text.replace(/\{(\w+)\}/g, (whole, name) => (name in values ? String(values[name]) : whole));

export const ENGLISH = Object.freeze({ lang: 'en', t: english });

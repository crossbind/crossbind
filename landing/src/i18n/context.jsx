import { createContext, useContext } from 'react';
import { DEFAULT_LANGUAGE, localizePath, translate } from './index.js';

const Language = createContext(DEFAULT_LANGUAGE);

export function LanguageProvider({ lang, children }) {
    return <Language.Provider value={lang}>{children}</Language.Provider>;
}

// The page's language and its two helpers: t() gives a string in it, href() keeps a link in it where the target is
// translated.
export function useI18n() {
    const lang = useContext(Language);
    return {
        lang,
        t: (text, values) => translate(lang, text, values),
        href: (path) => localizePath(lang, path),
    };
}

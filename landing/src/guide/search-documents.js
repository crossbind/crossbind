// One document per guide page, published library or catalog. The language is
// both a metadata filter and part of the identifier checked on every response.
export const SEARCH_INSTANCE = 'crossbind-docs';
export const SEARCH_PATH = '/.well-known/search';
export const QUERY_LIMIT = 256;

export function documentKey(entry, lang) {
    const prefix = lang === 'en' ? '' : '/' + lang;
    if (!entry.href.startsWith(prefix + '/')) return null;
    const path = entry.href.slice(prefix.length);
    if (!/^\/(?:guide|extensions)\/(?:[a-z0-9-]+\/)*$/.test(path)) return null;
    if (!entry.platforms && !path.startsWith('/guide/') && path !== '/extensions/') return null;
    return lang + path.slice(0, -1).replaceAll('/', '_') + '.md';
}

import { rankSearch } from './guide/rank-search.js';
import { twinPath } from './llms/twin.js';

export const SEARCH_PATH = '/.well-known/search';
export const QUERY_LIMIT = 256;
export const indexPath = (lang) => `/search-index/${lang}.json`;

// Queries and titles are plain text, including any Markdown or HTML in them.
const escapeText = (text) => text.replace(/([\\\x60*_[\]<>!])/g, '\\$1');

export async function agentSearch(request, assets) {
    const url = new URL(request.url);
    const headers = {
        'Content-Type': 'text/markdown; charset=utf-8',
        'Access-Control-Allow-Origin': '*',
        'X-Content-Type-Options': 'nosniff',
        'X-Robots-Tag': 'noindex',
        Link: '</openapi.json>; rel="service-desc"; type="application/json"',
    };
    const respond = (body, status = 200) => new Response(request.method === 'HEAD' ? null : body, { status, headers });
    if (request.method !== 'GET' && request.method !== 'HEAD') {
        headers.Allow = 'GET, HEAD';
        return respond('Use GET or HEAD.\n', 405);
    }

    const query = url.searchParams.get('q') ?? '';
    const lang = url.searchParams.get('lang') ?? 'en';
    if (!query.trim() || query.length > QUERY_LIMIT) return respond(`Supply a non-empty q of at most ${QUERY_LIMIT} characters.\n`, 400);
    if (!/^[a-z]{2}(-[A-Z]{2})?$/.test(lang)) return respond('Unsupported language.\n', 400);

    // Fetch just one built index. Pages can return the HTML fallback for a missing asset.
    const asset = await assets.fetch(new URL(indexPath(lang), url));
    const type = asset.headers.get('content-type') ?? '';
    if (asset.status === 404 || (asset.ok && type.startsWith('text/html'))) return respond('Unsupported language.\n', 400);
    if (!asset.ok || !type.startsWith('application/json')) return respond('Search unavailable.\n', 503);
    const terms = query.trim().replace(/\s+/g, ' ');
    const hits = rankSearch(await asset.json(), terms, lang);
    const results = hits.map(({ title, href, sub }) => {
        const link = new URL(href, url);
        link.pathname = twinPath(link.pathname);
        return `- [${escapeText(title)}](${link.href}) ${escapeText(sub)}`;
    });
    return respond(`# Search results for: "${escapeText(terms)}"\n\n${results.join('\n') || 'No results.'}\n`);
}

import { LIBRARIES_PATH } from './agent-libraries.js';
import { planSearch, prepareIndex } from './guide/rank-search.js';
import { QUERY_LIMIT } from './guide/search-documents.js';
import { semanticSearch } from './semantic-search.js';
import { twinPath } from './llms/twin.js';

export { SEARCH_PATH, QUERY_LIMIT } from './guide/search-documents.js';
export const indexPath = (lang) => `/search-index/${lang}.json`;

// Queries and titles are plain text, including any Markdown or HTML in them.
const escapeText = (text) => text.replace(/([\\\x60*_[\]<>!])/g, '\\$1');

// Keep only parsed public data, never requests, responses or queries. Each Pages binding
// holds at most two languages and rechecks the deployment after a minute.
const indexes = new WeakMap();
const INDEX_TTL_MS = 60_000;
async function loadIndex(assets, url, lang) {
    const cache = indexes.get(assets) ?? new Map();
    const cached = cache.get(lang);
    if (cached && cached.expires > Date.now()) return cached;
    const asset = await assets.fetch(new URL(indexPath(lang), url));
    const type = asset.headers.get('content-type') ?? '';
    if (asset.status === 404 || (asset.ok && type.startsWith('text/html'))) return { status: 400 };
    if (!asset.ok || !type.startsWith('application/json')) return { status: 503 };
    const loaded = { index: prepareIndex(await asset.json(), lang), expires: Date.now() + INDEX_TTL_MS };
    cache.set(lang, loaded);
    if (cache.size > 2) cache.delete(cache.keys().next().value);
    indexes.set(assets, cache);
    return loaded;
}

export async function agentSearch(request, assets, ai) {
    const url = new URL(request.url);
    const headers = {
        'Content-Type': 'text/markdown; charset=utf-8',
        'Cache-Control': 'no-store',
        Vary: 'Accept',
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

    const { index, status } = await loadIndex(assets, url, lang);
    if (!index) return respond(status === 400 ? 'Unsupported language.\n' : 'Search unavailable.\n', status);
    const terms = query.trim().replace(/\s+/g, ' ');
    const plan = planSearch(index, query, lang);
    const hits = plan.semantic ? await semanticSearch(ai, request, lang, terms, index, plan.hits) : plan.hits;
    if (request.headers.get('Accept') === 'application/json') {
        headers['Content-Type'] = 'application/json; charset=utf-8';
        return respond(JSON.stringify({ results: hits }));
    }
    const results = hits.map(({ title, href, sub, snippet, platforms }) => {
        const link = new URL(href, url);
        link.pathname = twinPath(link.pathname);
        const label = link.hash ? `${sub} / ${title}` : title;
        const result = `- [${escapeText(label)}](${link.href}) ${escapeText(snippet)}`;
        if (!platforms) return result;
        const catalog = new URL(LIBRARIES_PATH, url);
        for (const id of platforms) catalog.searchParams.append('platform', id);
        return `${result} [JSON](${catalog.href})`;
    });
    return respond(`# Search results for: "${escapeText(terms)}"\n\n${results.join('\n') || 'No results.'}\n`);
}

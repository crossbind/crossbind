import { MAX_RESULTS } from './guide/rank-search.js';
import { documentKey, SEARCH_INSTANCE } from './guide/search-documents.js';

const TIMEOUT = 3200;
const WINDOW = 60_000;
const MAX_CALLS = 60;
const MAX_PER_CLIENT = 10;
const states = new WeakMap();

// A short-lived, per-isolate budget. Keep hashes instead of raw client addresses
// and queries. Never share a pending request's promise across Workers requests.
async function hash(text) {
    const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
    return new Uint8Array(bytes).join('.');
}

async function lookup(ai, request, lang, query, threshold) {
    const [key, client] = await Promise.all([
        hash(lang + '\n' + threshold + '\n' + query), hash(request.headers.get('CF-Connecting-IP') || 'local'),
    ]);
    let state = states.get(ai);
    if (!state || state.until <= Date.now()) {
        state = { until: Date.now() + WINDOW, clients: new Map(), calls: 0, results: new Map() };
        states.set(ai, state);
    }
    if (state.results.has(key)) return state.results.get(key);
    const used = state.clients.get(client) ?? 0;
    if (state.calls >= MAX_CALLS || used >= MAX_PER_CLIENT) return [];
    state.clients.set(client, used + 1);
    state.calls++;

    // Pages exposes the Workers AI binding, but not standalone ai_search bindings.
    // Only retrieve document IDs. No generation or query rewriting.
    let timer;
    try {
        const result = await Promise.race([
            ai.autorag(SEARCH_INSTANCE).search({
                query, rewrite_query: false, max_num_results: 10,
                ranking_options: { score_threshold: threshold },
                filters: { type: 'eq', key: 'lang', value: lang },
            }),
            new Promise((resolve) => { timer = setTimeout(() => resolve(null), TIMEOUT); }),
        ]);
        if (!Array.isArray(result?.data)) return [];
        const keys = result.data.slice(0, 10)
            .filter((item) => item && (!item.attributes?.lang || item.attributes.lang === lang))
            .map((item) => item.filename);
        state.results.set(key, keys);
        return keys;
    } finally {
        clearTimeout(timer);
    }
}

// Never serve remote text, links or package metadata. Resolve every match against
// this deployment's language index and keep the remaining local results in order.
export function mergeResults(index, lang, local, keys) {
    if (!keys.length) return local;
    const pages = new Map();
    for (const entry of index.index) {
        const key = documentKey(entry, lang);
        if (key) pages.set(key, entry);
    }
    const hits = [];
    for (const key of new Set(keys)) {
        const page = pages.get(key);
        if (!page) continue;
        const match = local.find((hit) => hit.href.split('#')[0] === page.href);
        hits.push(match ?? { href: page.href, title: page.title, sub: page.sub, snippet: page.sub || page.title });
    }
    const seen = new Set(hits.map((hit) => hit.href));
    return [...hits, ...local.filter((hit) => !seen.has(hit.href))].slice(0, MAX_RESULTS);
}

export async function semanticSearch(ai, request, lang, query, index, local) {
    if (!ai || request.method !== 'GET' || request.signal.aborted) return local;
    try {
        // Some translated paraphrases fall just below 0.4. Widen retrieval
        // only when the local index has no answer beyond release history.
        const weak = local.every((hit) => hit.href.includes('/changelog/'));
        const keys = await lookup(ai, request, lang, query, weak ? 0.34 : 0.4);
        return mergeResults(index, lang, local, keys);
    } catch {
        // A failed or unavailable binding must never take down local search.
        return local;
    }
}

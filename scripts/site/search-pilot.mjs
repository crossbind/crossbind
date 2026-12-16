// Run after building landing. The default run is offline. With --compare, supply
// CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN for read-only searches against the pilot.
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { prepareIndex, rankSearch } from '../../landing/src/guide/rank-search.js';
import { documents } from './search-documents.mjs';
import { queries, questions } from './search-pilot-queries.mjs';

export const instance = 'crossbind-docs-pilot-736';

// A section or chunk from a page already seen cannot occupy another top-three slot.
export function score(paths, expected) {
    const pages = [...new Set(paths.map((path) => path.split('#')[0]))].slice(0, 3);
    const rank = pages.indexOf(expected) + 1;
    return { pages, rank: rank || null };
}

export function cloudPaths(chunks, paths, lang) {
    return chunks.map(({ item }) => {
        if (item.metadata?.lang !== lang || !paths.has(item.key)) {
            throw new Error('Unexpected language or document for ' + lang + ': ' + item.key);
        }
        return paths.get(item.key);
    });
}

export function searchBody(query, lang) {
    return {
        messages: [{ role: 'user', content: query }],
        ai_search_options: { retrieval: { filters: { lang }, max_num_results: 10 } },
    };
}

async function search(query, lang) {
    const { CLOUDFLARE_ACCOUNT_ID: account, CLOUDFLARE_API_TOKEN: token } = process.env;
    if (!/^[a-f0-9]{32}$/.test(account) || !token) throw new Error('Supply a Cloudflare account ID and AI Search Run token.');
    const url = 'https://api.cloudflare.com/client/v4/accounts/' + account + '/ai-search/namespaces/default/instances/' + instance + '/search';
    const response = await fetch(url, {
        method: 'POST',
        redirect: 'error',
        signal: AbortSignal.timeout(30000),
        headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
        body: JSON.stringify(searchBody(query, lang)),
    });
    if (!response.ok) throw new Error('AI Search returned HTTP ' + response.status);
    const { result } = await response.json();
    if (!Array.isArray(result?.chunks)) throw new Error('Missing result chunks');
    return result.chunks;
}

export async function compare(lang, index, retrieve) {
    const docs = documents(index.entries, lang);
    const paths = new Map(docs.map((page) => [page.key, page.href]));
    const local = prepareIndex({ entries: docs.flatMap((doc) => doc.entries), rules: index.rules }, lang);
    const rows = [];
    for (const example of queries(lang)) {
        const { query, expected } = example;
        if (!docs.some((doc) => doc.href === expected)) throw new Error('Missing target ' + expected);
        const hits = rankSearch(local, query, lang);
        const row = {
            ...example,
            local: score(
                hits.map((hit) => hit.href),
                expected,
            ),
        };
        if (retrieve) {
            const start = performance.now();
            const chunks = await retrieve(query, lang);
            row.requestMs = Math.round(performance.now() - start);
            row.cloud = score(cloudPaths(chunks, paths, lang), expected);
        }
        rows.push(row);
    }
    return rows;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    const remote = process.argv.includes('--compare');
    for (const lang of Object.keys(questions)) {
        const file = new URL('../../landing/dist/search-index/' + lang + '.json', import.meta.url);
        const rows = await compare(lang, JSON.parse(readFileSync(file, 'utf8')), remote ? search : undefined);
        for (const row of rows) console.log(JSON.stringify(row));
    }
}

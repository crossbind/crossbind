import { filteredLibraries, LIBRARIES_PATH } from '../src/agent-libraries.js';
import { agentSearch, SEARCH_PATH } from '../src/agent-search.js';
import { twinPath } from '../src/llms/twin.js';

// A client that asks for Markdown (Accept: text/markdown, at least as high as text/html), as coding agents do, gets a
// page's Markdown twin at the page's own address; everyone else gets the page. Both answers vary by Accept, so no cache
// hands one to a client that asked for the other. A page without a twin answers with the page. next() is Pages' static
// server, which applies _redirects and _headers; public/_routes.json keeps the fingerprinted
// /assets/* out of this function.

const MARKDOWN = 'text/markdown';
const HTML = 'text/html';
const READS = new Set(['GET', 'HEAD']);

// 'text/markdown;q=0.8, */*' -> [['text/markdown', 0.8], ['*/*', 1]]; a weight that is no number accepts nothing.
const rangesOf = (accept) => accept.split(',').map((part) => {
    const [type, ...params] = part.split(';').map((piece) => piece.trim().toLowerCase());
    const q = params.find((param) => param.startsWith('q='));
    const weight = q === undefined ? 1 : Number(q.slice(2));
    return [type, Number.isFinite(weight) ? weight : 0];
}).filter(([type]) => type);

// How much a client takes a type: by its own range, else its type/*, else */*.
function weightOf(ranges, type) {
    const candidates = [type, `${type.split('/')[0]}/*`, '*/*'];
    const range = candidates.map((candidate) => ranges.find(([name]) => name === candidate)).find(Boolean);
    return range ? range[1] : 0;
}

// Markdown only when named: */* and text/* are a browser's or a script's, which read the page.
export function prefersMarkdown(accept) {
    const ranges = rangesOf(accept ?? '');
    const markdown = ranges.find(([type]) => type === MARKDOWN)?.[1] ?? 0;
    return markdown > 0 && markdown >= weightOf(ranges, HTML);
}

function varyByAccept(response) {
    const varied = new Response(response.body, response);
    varied.headers.append('Vary', 'Accept');
    return varied;
}

// A twin that moved (public/_redirects) is not followed: the page's own answer, its redirect, gives the new address.
async function twinOf(request, env) {
    const url = new URL(twinPath(new URL(request.url).pathname), request.url);
    const twin = await env.ASSETS.fetch(new Request(url, { method: request.method, redirect: 'manual' }));
    return twin.ok && twin.headers.get('content-type')?.startsWith(MARKDOWN) ? twin : null;
}

export async function onRequest({ request, env, next }) {
    const { pathname, searchParams } = new URL(request.url);
    if (pathname === LIBRARIES_PATH && searchParams.has('platform')) return filteredLibraries(request, env.ASSETS);
    if (pathname === SEARCH_PATH) return agentSearch(request, env.ASSETS, env.AI);
    if (!pathname.endsWith('/')) return next();
    const twin = READS.has(request.method) && prefersMarkdown(request.headers.get('accept')) ? await twinOf(request, env) : null;
    const response = varyByAccept(twin ?? await next());
    if (twin) response.headers.append('Link', '</openapi.json>; rel="service-desc"; type="application/json"');
    if (twin && pathname === '/') {
        response.headers.append('Link', '</.well-known/api-catalog>; rel="api-catalog"; type="application/linkset+json"');
        response.headers.append('Link', '</.well-known/ai-catalog.json>; rel="ai-catalog"; type="application/ai-catalog+json"');
    }
    return response;
}

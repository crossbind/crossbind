import { PLATFORMS } from './extensions/platforms.js';

export const LIBRARIES_PATH = '/libraries.json';
export const PLATFORM_IDS = PLATFORMS.map(({ id }) => id);

// A query-free request still goes straight to the static file. Like the Extensions page,
// multiple platform filters select libraries published for every platform requested.
export async function filteredLibraries(request, assets) {
    const url = new URL(request.url);
    const headers = {
        'Content-Type': 'application/json; charset=utf-8',
        'Access-Control-Allow-Origin': '*',
        Link: '</openapi.json>; rel="service-desc"; type="application/json"',
    };
    const respond = (data, status = 200) => new Response(request.method === 'HEAD' ? null : JSON.stringify(data), { status, headers });
    if (request.method !== 'GET' && request.method !== 'HEAD') {
        headers.Allow = 'GET, HEAD';
        return respond({ error: 'Use GET or HEAD.' }, 405);
    }
    const ids = [...new Set(url.searchParams.getAll('platform'))];
    if (!ids.every((id) => PLATFORM_IDS.includes(id))) {
        return respond({ error: 'Unknown platform.', platforms: PLATFORM_IDS }, 400);
    }

    const asset = await assets.fetch(new URL(LIBRARIES_PATH, url));
    if (!asset.ok || !asset.headers.get('content-type')?.startsWith('application/json')) {
        return respond({ error: 'Library catalog unavailable.' }, 503);
    }
    const catalog = await asset.json();
    const libraries = catalog.libraries.filter((library) => ids.every((id) => library.platforms.includes(id)));
    return respond({ ...catalog, libraries });
}

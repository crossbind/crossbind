import { openApi } from '../../cloud-contracts/openapi.js';
import { apiOrigin } from './origins.js';
import { jsonResponse, SECURITY_HEADERS } from './http.js';

// The API's description, and the address of the panel before this one, which leads to this one.
export async function dashboard({ request }) {
    const { pathname, origin } = new URL(request.url);
    if (request.method !== 'GET') return jsonResponse(405, { error: 'Use GET.' });
    if (pathname === '/dashboard/openapi.json') return jsonResponse(200, openApi(apiOrigin(origin)));
    if (!['/dashboard', '/dashboard/'].includes(pathname)) return jsonResponse(404, { error: 'Not found.' });
    return new Response(null, { status: 302, headers: { ...SECURITY_HEADERS, location: '/' } });
}

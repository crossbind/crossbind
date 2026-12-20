import { matchRoute } from '../panel/src/routes.js';
import { frameUrl } from './app-frame.js';
import { requireCloud } from './cloud-http.js';
import { SECURITY_HEADERS } from './http.js';

// The panel: a page built from panel/ (vite.config.js there) and served by the Worker, which writes its policy, at each
// address panel/src/routes.js lists.
const ASSETS = '/assets/';
const PROJECTS = '/p/';
const POLICY = "default-src 'none'; connect-src 'self'; script-src 'self'; style-src 'self'; font-src 'self'; img-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'";
// The one page it frames is the snapshot host's, where an app runs (worker/app-frame.js).
const policyOf = (context) => POLICY + (frameUrl(context) ? `; frame-src ${frameUrl(context)}` : '');
const A_YEAR = 'public, max-age=31536000, immutable';

export const isPanelPath = (pathname) => pathname.startsWith(ASSETS) || pathname.startsWith(PROJECTS) || matchRoute(pathname) !== null;

const built = (context, pathname) => context.env.PANEL.fetch(new Request(new URL(pathname, context.request.url)));

// A built file's name holds its content's hash, so a browser keeps it; a name of an older build is gone.
async function asset(context, pathname) {
    const file = await built(context, pathname);
    requireCloud(file.ok, 404, 'Not found.');
    return new Response(file.body, { headers: { ...SECURITY_HEADERS, 'content-type': file.headers.get('content-type'), 'cache-control': A_YEAR } });
}

export async function panel(context) {
    const { request, env } = context;
    const { pathname } = new URL(request.url);
    requireCloud(request.method === 'GET', matchRoute(pathname) ? 405 : 404, 'Not found.');
    requireCloud(env.PANEL, 503, 'The panel is not built.');
    if (pathname.startsWith(ASSETS)) return asset(context, pathname);
    const page = await built(context, '/index.html');
    requireCloud(page.ok, 503, 'The panel is not built.');
    return new Response(page.body, {
        status: matchRoute(pathname) ? 200 : 404,
        headers: { ...SECURITY_HEADERS, 'content-type': 'text/html; charset=utf-8', 'content-security-policy': policyOf(context), 'referrer-policy': 'same-origin' },
    });
}

import { isAccountPath } from './account-page.js';
import { cloudResponse } from './cloud-http.js';
import { jsonResponse, SECURITY_HEADERS } from './http.js';
import { siteFor } from './origins.js';
import { isPanelPath, panel } from './panel.js';

// What a browser asks for with its cookie: the pages, what their forms and scripts post to, and the panel's data.
const BROWSER_PATHS = new Set(['/connect', '/connect/consent', '/oauth/authorize', '/dashboard']);
const BROWSER_FOLDERS = ['/handoff/', '/dashboard/'];
const CALLBACK = /^\/playground\/callback\/(?:apple|google|github)$/;
const isBrowserPath = (pathname) => BROWSER_PATHS.has(pathname) || isAccountPath(pathname) || CALLBACK.test(pathname) || BROWSER_FOLDERS.some((folder) => pathname.startsWith(folder));
const isPanelData = (pathname) => pathname.startsWith('/dashboard/api/');

const moved = (location) => new Response(null, { status: 302, headers: { ...SECURITY_HEADERS, location } });
const notFound = () => jsonResponse(404, { error: 'Not found.' });

// The answer a request gets for its host alone, or null for api.js to go on with. The API host hands a browser's page to
// the Cloud host, where its cookies are: a provider's callback among them, whose state only that browser holds. The Cloud
// host answers those, the playground and the panel, and nothing a token opens. One origin, as a local run has, is both. The
// snapshots' host serves what people upload, so no page of the account ever answers there.
export function answerForHost(context, url) {
    const { origin, hostname, pathname, search } = url;
    if (hostname === context.settings.snapshotsHost) return null;
    const api = siteFor('api', origin);
    // Only this deployment's Cloud origin can ask a browser for credentials issued on its former sign-in host.
    if (api && pathname === '/.well-known/webauthn') {
        return context.request.method === 'GET' ? jsonResponse(200, { origins: [api.cloud] }) : notFound();
    }
    if (api && isBrowserPath(pathname)) {
        if (context.request.method !== 'GET' || isPanelData(pathname)) return notFound();
        return moved(pathname === '/dashboard' ? `${api.cloud}/` : api.cloud + pathname + search);
    }
    if (api) return null;
    const isCloudHost = Boolean(siteFor('cloud', origin));
    const isElsewhere = isCloudHost && !isBrowserPath(pathname) && !pathname.startsWith('/playground/');
    return isElsewhere || isPanelPath(pathname) ? cloudResponse(context, panel) : null;
}

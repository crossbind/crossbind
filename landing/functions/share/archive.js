import { ORIGIN, isId, isKey } from '../../src/share/access.js';
import { MAX_ARCHIVE } from '../../../core/account/snapshotFiles.js';

// The Playground cookie has no workspace authority. Cloud checks the recipient's
// project key on every download. No cookies, redirects or upstream response
// headers pass through to the site.
export async function archive(request, fetcher = fetch) {
    const respond = (status, body = null) => new Response(body, { status, headers: {
        'Crossbind-Share': '1', 'Cache-Control': 'no-store', 'Content-Type': 'application/octet-stream',
        'Content-Disposition': 'attachment', 'Cross-Origin-Resource-Policy': 'same-origin',
        'X-Content-Type-Options': 'nosniff', 'Content-Security-Policy': "sandbox; default-src 'none'; frame-ancestors 'none'",
    } });
    if (request.url !== ORIGIN + '/share/archive') return respond(404);
    if (request.method === 'HEAD') return respond(204);
    const { headers } = request;
    if (request.method !== 'POST' || headers.get('Origin') !== ORIGIN) return respond(403);
    const authorization = headers.get('Authorization');
    if (!authorization?.startsWith('Bearer ') || !isKey(authorization.slice(7))) return respond(401);
    const [workspace, project, snapshot] = ['Workspace', 'Project', 'Snapshot'].map(name => headers.get('Crossbind-' + name));
    if (![workspace, project, snapshot].every(isId)) return respond(400);
    const route = 'https://api.crossbind.dev/v1/workspaces/' + workspace + '/projects/' + project + '/snapshots/' + snapshot;
    const response = await fetcher(route, {
        headers: { Authorization: authorization }, redirect: 'error', cache: 'no-store', signal: AbortSignal.timeout(60_000),
    }).catch(() => null);
    if (!response) return respond(502);
    if (response.status !== 200 || !response.body || Number(response.headers.get('content-length')) > MAX_ARCHIVE) {
        await response.body?.cancel();
        return respond([401, 403, 404].includes(response.status) ? response.status : 502);
    }
    return respond(200, response.body);
}

export const onRequest = ({ request }) => archive(request);

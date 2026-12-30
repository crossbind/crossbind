import { randomUUID } from 'node:crypto';
import { cloudCredentials, cloudUrl, issuerFor, DEFAULT_CLOUD_URL } from './credentials.js';
import {
    archiveLength, archiveParts, archiveStream, readSnapshot, webBuildFiles,
} from './snapshotArchive.js';
import { MAX_BYTES } from './snapshotFiles.js';

const part = (value, label) => {
    if (typeof value !== 'string' || !/^[\w-]{1,128}$/.test(value)) throw new Error(`crossbind: supply a valid ${label}.`);
    return value;
};

async function resultOf(response) {
    const body = await response.json().catch(() => null);
    if (!response.ok || !body) {
        const detail = String(body?.error || 'request failed').replace(/\p{Cc}/gu, '');
        throw new Error(`crossbind: cloud returned ${response.status} (${detail}).`);
    }
    return body;
}

// A job bound to a workflow needs no credentials file or long-lived API key.
// Only the GitHub Actions identity endpoint receives the runner's request token.
async function exchange(url, env, fetcher) {
    const grant = part(env.CROSSBIND_OIDC_GRANT, 'OIDC grant ID');
    const endpoint = URL.parse(env.ACTIONS_ID_TOKEN_REQUEST_URL);
    if (env.GITHUB_ACTIONS !== 'true' || !env.ACTIONS_ID_TOKEN_REQUEST_TOKEN || endpoint?.protocol !== 'https:'
        || !endpoint.hostname.endsWith('.actions.githubusercontent.com') || endpoint.username || endpoint.password || endpoint.port) {
        throw new Error('crossbind: OIDC needs a GitHub Actions job with id-token write permission.');
    }
    const audience = url + '/v1/oidc/' + grant;
    endpoint.searchParams.set('audience', audience);
    const issued = await resultOf(await fetcher(endpoint.href, {
        redirect: 'error', headers: { authorization: 'Bearer ' + env.ACTIONS_ID_TOKEN_REQUEST_TOKEN },
    }));
    if (typeof issued.value !== 'string') throw new Error('crossbind: GitHub did not issue a job identity.');
    const issuer = issuerFor(url);
    const answer = await resultOf(await fetcher(issuer ? issuer + '/oauth/token' : audience, issuer ? {
        method: 'POST', redirect: 'error', headers: { 'content-type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
            grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', grant_id: grant, resource: url, assertion: issued.value,
        }).toString(),
    } : {
        method: 'POST', redirect: 'error', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ assertion: issued.value }),
    }));
    if (!/^cbo_[\w-]{43}$/.test(answer.access_token)) throw new Error('crossbind: OIDC exchange failed.');
    return answer.access_token;
}

export async function cloudClient({ system, env = process.env, fetcher = fetch, file } = {}) {
    const url = cloudUrl(system, env);
    const key = env.CROSSBIND_API_KEY;
    if (key && env.CROSSBIND_OIDC_GRANT) throw new Error('crossbind: choose one CI identity.');
    if ((key || env.CROSSBIND_OIDC_GRANT) && url !== DEFAULT_CLOUD_URL && env.CROSSBIND_CLOUD_URL !== url) {
        throw new Error('crossbind: explicitly name the CI origin with CROSSBIND_CLOUD_URL.');
    }
    if (key && !/^cbk_[\w-]{43}$/.test(key)) throw new Error('crossbind: invalid project API key.');
    const token = env.CROSSBIND_OIDC_GRANT ? await exchange(url, env, fetcher) : key || cloudCredentials(url, file)?.token;
    if (!token) throw new Error('crossbind: sign in with crossbind login or configure a CI identity.');
    const request = (path, { headers, ...init } = {}) => fetcher(url + '/v1/workspaces' + path, {
        ...init, redirect: 'error', headers: { ...headers, authorization: 'Bearer ' + token },
    });
    const send = (path, init) => request(path, init).then(resultOf);
    const workspace = (id) => '/' + part(id ?? env.CROSSBIND_WORKSPACE, 'workspace ID');
    const project = (id, pid) => workspace(id) + '/projects/' + part(pid ?? env.CROSSBIND_PROJECT, 'project ID');
    const post = (body, headers) => ({ method: 'POST', headers: { 'content-type': 'application/json', ...headers }, body: JSON.stringify(body) });
    return {
        workspaces: () => send(''),
        usage: (id) => send(workspace(id) + '/usage'),
        projects: (id) => send(workspace(id) + '/projects'),
        createProject: (id, name) => send(workspace(id) + '/projects', post({ name })),
        builds: (id, pid) => send(project(id, pid) + '/builds'),
        compile: (id, pid, source, key = randomUUID()) => send(project(id, pid) + '/builds', post(source, { 'idempotency-key': key })),
        logs: (id, pid, build) => send(project(id, pid) + '/builds/' + part(build, 'build ID') + '/logs'),
        artifact: (id, pid, build) => send(project(id, pid) + '/builds/' + part(build, 'build ID') + '/artifact'),
        previews: (id, pid) => send(project(id, pid) + '/snapshots'),
        async previewLink(id, pid, session) {
            if (url !== DEFAULT_CLOUD_URL) throw new Error('crossbind: --link needs the production Cloud API. Omit --link for a local preview.');
            const ids = {
                workspace: part(id ?? env.CROSSBIND_WORKSPACE, 'workspace ID'),
                project: part(pid ?? env.CROSSBIND_PROJECT, 'project ID'),
                snapshot: part(session, 'snapshot ID'),
            };
            if (Object.values(ids).some(value => /^cb[akto]_[\w-]{43}$/.test(value)))
                throw new Error('crossbind: use IDs only in a shared preview link.');
            const { snapshots } = await send(project(ids.workspace, ids.project) + '/snapshots');
            if (!Array.isArray(snapshots) || !snapshots.some(item => item.id === session))
                throw new Error('crossbind: no such shared snapshot. Check crossbind cloud previews.');
            // Check the web receiver separately. Never forward a Cloud credential or
            // project identifier to the site when generating a link.
            const site = 'https://crossbind.dev/share/';
            const ready = await fetcher(site + 'archive', {
                method: 'HEAD', credentials: 'omit', redirect: 'error', cache: 'no-store', signal: AbortSignal.timeout(10_000),
            }).catch(() => null);
            if (ready?.status !== 204 || ready.headers.get('Crossbind-Share') !== '1')
                throw new Error('crossbind: the shared preview page is unavailable. Omit --link for a local preview.');
            return site + '#' + new URLSearchParams(ids);
        },
        async download(id, pid, session) {
            const response = await request(project(id, pid) + '/snapshots/' + part(session, 'snapshot ID'), {
                signal: AbortSignal.timeout(60_000),
            });
            if (!response.ok) return resultOf(response);
            return readSnapshot(response);
        },
        async upload(id, pid, directory) {
            const files = webBuildFiles(directory);
            const snapshots = project(id, pid) + '/snapshots';
            const type = { 'content-type': 'application/x-tar' };
            const bytes = archiveLength(files);
            if (files.reduce((total, { size }) => total + size, 0) <= MAX_BYTES) {
                return send(snapshots, {
                    method: 'PUT', duplex: 'half', body: archiveStream(files), headers: { ...type, 'content-length': String(bytes) },
                });
            }
            const { partBytes, ...upload } = await send(snapshots + '/parts', post({ bytes }));
            const etags = [];
            for await (const body of archiveParts(files, partBytes)) {
                const query = new URLSearchParams({ ...upload, part: etags.length + 1 });
                const { etag } = await send(`${snapshots}/parts?${query}`, {
                    method: 'PUT', body, headers: { ...type, 'content-length': String(body.length) },
                });
                etags.push(etag);
            }
            return send(snapshots + '/parts', post({ ...upload, etags }));
        },
    };
}

export const ORIGIN = 'https://crossbind.dev';
export const isKey = value => /^cbk_[\w-]{43}$/.test(value);
export const isId = value => typeof value === 'string' && /^[\w-]{1,128}$/.test(value) && !/^cb[akto]_[\w-]{43}$/.test(value);

export function parseLink(hash) {
    if (hash.length > 500) return null;
    const params = new URLSearchParams(hash.slice(1));
    const ids = Object.fromEntries(['workspace', 'project', 'snapshot'].map(name => [name, params.get(name)]));
    return params.size === 3 && Object.values(ids).every(isId) ? ids : null;
}

export async function openShared({ workspace, project, snapshot }, key, fetcher = fetch) {
    if (![workspace, project, snapshot].every(isId)) throw new Error('Invalid preview link.');
    if (!isKey(key)) throw new Error('Use a project key beginning with cbk_.');
    const response = await fetcher('/share/archive', {
        method: 'POST', mode: 'same-origin', credentials: 'omit', redirect: 'error', cache: 'no-store', referrerPolicy: 'origin',
        signal: AbortSignal.timeout(60_000), headers: {
            Authorization: 'Bearer ' + key, 'Crossbind-Workspace': workspace, 'Crossbind-Project': project, 'Crossbind-Snapshot': snapshot,
        },
    });
    if (response.status === 401 || response.status === 403) throw new Error('This key cannot read the project. Check its snapshots:read permission.');
    if (response.status === 404) throw new Error('This snapshot is unavailable or has expired.');
    if (response.status !== 200 || response.headers.get('Crossbind-Share') !== '1')
        throw new Error('Cloud preview is unavailable. Try again or open the build locally.');
    return response;
}

export function sendBuild(event, frame, files) {
    if (frame && event.origin === ORIGIN && event.source === frame && event.data?.type === 'crossbind:share-ready')
        frame.postMessage({ type: 'crossbind:share-files', files }, ORIGIN);
}

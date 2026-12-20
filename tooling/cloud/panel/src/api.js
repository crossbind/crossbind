import { session } from './storage.js';
import { setClock } from './clock.js';
import { keepAddress } from './return-address.js';

export class RequestFailed extends Error {
    constructor(status, message, requestId) {
        super(message);
        this.status = status;
        this.requestId = requestId;
    }
}

// Signed out, or the session ended: sign in, then come back to this address.
function signIn() {
    keepAddress(session(), window.location.pathname);
    window.location.assign('/login?next=dashboard');
    return new Promise(() => {});
}

// An action that needs a recent sign-in (worker/cloud-http.js) waits while the person confirms it's them, then goes once
// more, as it was. Actions refused at once wait for the same confirmation.
let confirming = async () => false;
let asking = null;
export const whenConfirmNeeded = (confirm) => {
    confirming = confirm;
};
const confirmed = () => {
    asking ??= confirming().finally(() => {
        asking = null;
    });
    return asking;
};

async function answerOf(response, again) {
    setClock(response.headers.get('date'));
    const body = await response.json().catch(() => ({}));
    if (response.ok) return body;
    if (response.status === 401) return signIn();
    if (response.status === 403 && body.confirm && again && (await confirmed())) return again();
    throw new RequestFailed(response.status, body.error ?? '', response.headers.get('x-request-id'));
}

// A read that needs a recent sign-in, as Operations, is read once more after the person confirms it.
async function read(path, signal) {
    const go = () => fetch(`/dashboard/api/${path}`, { signal });
    return answerOf(await go(), async () => answerOf(await go()));
}

export function readPage(name, query, signal) {
    return read(`page/${name}?${new URLSearchParams(Object.entries(query).filter(([, value]) => value))}`, signal);
}
export const readSource = (project, version, signal) => read(`source/${project}/${version}`, signal);
export const readCovers = (workspace, refs, signal) => read(`covers/${workspace}?${new URLSearchParams(refs.map((ref) => ['v', ref]))}`, signal);
export const readHead = (project, signal) => read(`head/${project}`, signal);
export const readLog = (workspace, project, build, signal) => read(`workspaces/${workspace}/projects/${project}/builds/${build}/logs`, signal);

async function call(path, data, method = 'POST', headers = {}) {
    const go = () => fetch(`/dashboard/api/${path}`, {
        method, ...(data && { headers: { 'content-type': 'application/json', ...headers }, body: JSON.stringify(data) }),
    });
    return answerOf(await go(), async () => answerOf(await go()));
}
export const send = (workspace, path, data, method = 'POST', headers = {}) => call(`workspaces/${workspace}${path && `/${path}`}`, data, method, headers);
// What belongs to no workspace yet: an invitation, a new team.
export const post = (path, data) => call(path, data);
export const studio = (workspace, operation, data) => send(workspace, `studio/${operation}`, data);

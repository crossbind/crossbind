import { BodyTooLarge, jsonResponse, readLimited } from './http.js';
import { FRESH_MS, readSignedIn } from './session.js';

// `details` go into the answer beside its error, for a client to act on.
export class CloudError extends Error {
    constructor(status, message, details = {}) {
        super(message);
        this.status = status;
        this.details = details;
    }
}

export function requireCloud(ok, status = 400, message = 'Check the fields and try again.') {
    if (!ok) throw new CloudError(status, message);
}

export const nowOf = ({ deps }) => (deps.now ?? Date.now)();

export async function bodyOf(request, bytes = 16384) {
    requireCloud(request.headers.get('content-type')?.split(';')[0].trim() === 'application/json', 415, 'Send JSON.');
    let body;
    try {
        body = JSON.parse(await readLimited(request, bytes));
    } catch (error) {
        if (error instanceof BodyTooLarge) throw error;
        throw new CloudError(400, 'Send valid JSON.');
    }
    requireCloud(body && typeof body === 'object' && !Array.isArray(body));
    return body;
}

export async function browser(context, { fresh = false, optional = false } = {}) {
    const { request, env, deps } = context;
    const { origin } = new URL(request.url);
    if (request.method !== 'GET') requireCloud(request.headers.get('origin') === origin, 403, 'Open the account page and try again.');
    const at = nowOf(context);
    const { session, user } = await readSignedIn(request, env.SESSION_SECRET, deps.accounts, at);
    requireCloud(optional || user, 401, 'Sign in to crossbind Cloud.');
    if (fresh && !(user && at - session.madeAt <= FRESH_MS)) {
        throw new CloudError(403, 'Confirm it’s you: this needs a sign-in within the last 15 minutes.', { confirm: true });
    }
    return user;
}

export async function cloudResponse(context, route) {
    const id = crypto.randomUUID();
    const started = Date.now();
    const path = new URL(context.request.url).pathname;
    const surface = path.startsWith('/handoff/') ? 'handoff' : path.includes('/studio/') ? 'studio'
        : path === '/mcp' ? 'mcp' : path.startsWith('/app-preview/') ? 'preview' : 'cloud';
    let result;
    try {
        result = await route(context);
    } catch (error) {
        if (error instanceof CloudError) result = jsonResponse(error.status, { ...error.details, error: error.message });
        else if (error instanceof BodyTooLarge) result = jsonResponse(413, { error: 'Request too large.' });
        else {
            console.error(JSON.stringify({ event: 'cloud-request-failed', id, surface, type: error.name }));
            result = jsonResponse(503, { error: 'Cloud is temporarily unavailable.', requestId: id });
        }
    }
    const elapsed = Date.now() - started;
    if (result.status >= 500 || result.status === 429 || elapsed > 2500) {
        console.warn(JSON.stringify({ event: 'cloud-request', id, surface, status: result.status, elapsed }));
    }
    result.headers.set('x-request-id', id);
    return result;
}

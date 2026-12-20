import { designAsset } from './design.js';
import { connect } from './connect.js';
import { appFrame, FRAME_PATH } from './app-frame.js';
import { isOpenRead } from './app-pages.js';
import { appPreview } from './studio.js';
import { handoff } from './delivery.js';
import { validateRequest, InvalidRequest, MAX_BODY_BYTES } from '../compiler/validate.js';
import { authenticate, handleAccountRequest } from './account-api.js';
import { handleAccountPage, isAccountPath } from './account-page.js';
import { userKey } from './accounts.js';
import { cloudResponse } from './cloud-http.js';
import { dashboard } from './dashboard.js';
import { answerForHost } from './hosts.js';
import { mcp } from './mcp.js';
import { exchange } from './grants.js';
import { passwordless } from './passwordless.js';
import { personalLimits } from './plans.js';
import { workspaceRoutes } from './workspaces.js';
import {
    BodyTooLarge, SECURITY_HEADERS, jsonResponse, log, networkOf, readLimited,
} from './http.js';
import { finishLogin, signInProviders } from './oauth.js';
import { verifyIdToken } from './id-token.js';
import { handleRunnerRequest } from './runner-api.js';
import { emailReady, readSignedIn, clearCookie, SESSION_COOKIE } from './session.js';
import { settingsOf } from './settings.js';
import { handleSnapshotHost } from './snapshots.js';

const PREFIX = 'playground';
const MAX_TURNSTILE_TOKEN_LENGTH = 2048;
const SITEVERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
const CACHE_ORIGIN = 'https://playground-cache.invalid';
const CACHE_SECONDS = 7 * 24 * 3600;
// A container that started badly fails compiles too, so a failure is kept only long enough to spare a visitor who
// runs the same code again.
const FAILURE_CACHE_SECONDS = 10 * 60;
// The tokens that compile: the crossbind app's, whose extension sends its token by the host's own fetch, never a page.
const COMPILING_KINDS = Object.freeze(['app']);
// The compiler caps its outputs well below this (compiler/compile.js OUTPUT_LIMITS).
const MAX_COMPILER_ANSWER_BYTES = 12 * 1024 * 1024;
// The hosts of the local run (test/local/run.mjs) and of scripts/local.mjs, which answer plain http on this machine alone.
const LOOPBACK_HOSTS = new Set(['localhost', '127.0.0.1', '[::1]']);

// Results that the same sources always give again; a timeout depends on the load at the time.
const isCacheable = (result) => result.ok === true || result.reason === 'compile';

function withCors(response, origin) {
    if (!origin) return response;
    const headers = new Headers(response.headers);
    headers.set('access-control-allow-origin', origin);
    headers.set('access-control-allow-credentials', 'true');
    headers.append('vary', 'Origin');
    return new Response(response.body, { status: response.status, headers });
}

async function verifyTurnstile(token, { secret, ip, hostnames, fetcher }) {
    if (!secret || typeof token !== 'string' || token.length === 0 || token.length > MAX_TURNSTILE_TOKEN_LENGTH) return false;
    const response = await fetcher(SITEVERIFY_URL, { method: 'POST', body: new URLSearchParams({ secret, response: token, remoteip: ip }) });
    if (!response.ok) return false;
    const outcome = await response.json();
    // Cloudflare's test secret, staging's, answers for example.com and with no action; only a test secret answers so.
    const isTestAnswer = outcome.metadata?.result_with_testing_key === true;
    return outcome.success === true && (outcome.action === 'compile' || isTestAnswer) && hostnames.includes(outcome.hostname);
}

// project is validateRequest's answer, its files and packages sorted, so one project always gives one key.
async function cacheUrl(version, project) {
    const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(JSON.stringify([version, project])));
    return `${CACHE_ORIGIN}/${[...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, '0')).join('')}`;
}

// `session` is the account the cookie names, with `standing` its row; `user` is the account it signs in, if any. A new
// account compiles as itself, on a day's count of its own.
async function callerOf({
    request, env, deps, settings, ip, network,
}) {
    const at = (deps.now ?? Date.now)();
    const { session, standing, user } = await readSignedIn(request, env.SESSION_SECRET, deps.accounts, at);
    const limit = user ? personalLimits(env, standing, at).daily : settings.anonymousDaily;
    return {
        session,
        standing,
        user,
        ip,
        key: user ? userKey(user.id) : `ip:${network}`,
        limit,
    };
}

// The crossbind app's compile: held to its token and not to the Origin, and counted for its account as the cookie's is,
// without the browser check. Any other kind of token compiles nothing.
async function tokenCallerOf({
    request, env, deps,
}) {
    const { user, answer } = await authenticate(request, deps.accounts, { kinds: COMPILING_KINDS });
    if (answer) return { answer };
    const { daily } = personalLimits(env, user, (deps.now ?? Date.now)());
    return { caller: { user, key: userKey(user.id), limit: daily } };
}

async function readCompileBody(request, respond) {
    if (!(request.headers.get('content-type') ?? '').startsWith('application/json')) return { error: respond(415, { error: 'Send JSON.' }) };
    try {
        const body = JSON.parse(await readLimited(request, MAX_BODY_BYTES));
        return { project: validateRequest({ files: body?.files, packages: body?.packages }), turnstile: body?.turnstile };
    } catch (error) {
        if (error instanceof BodyTooLarge) return { error: respond(413, { error: `The body is over ${MAX_BODY_BYTES} bytes.` }) };
        if (error instanceof SyntaxError) return { error: respond(400, { error: 'The body is not JSON.' }) };
        if (error instanceof InvalidRequest) return { error: respond(400, { error: error.message }) };
        throw error;
    }
}

async function runCompile({ project, caller, cacheRequest, reservation }, { deps, respond }) {
    let response;
    try {
        response = await deps.compiler.fetch(new Request('http://compiler/compile', {
            method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(project),
        }));
    } catch (error) {
        // The container went away during the compile, which the compile itself may have caused: it stays counted.
        log({ event: 'compiler-lost', who: caller.key, message: error.message });
        return respond(503, { error: 'The compiler is restarting; try again in a moment.' });
    }
    if (response.status === 503) {
        // Turned away before it started (busy, or the container not up yet): the compile is given back.
        await deps.quota.refund({ key: caller.key });
        return respond(503, { error: 'The compiler is busy; try again in a moment.' });
    }
    const failed = (event) => {
        log({ ...event, who: caller.key });
        return respond(502, { error: 'The compiler failed; try again later.' });
    };
    if (!response.ok) return failed({ event: 'compiler-error', status: response.status });
    if (Number(response.headers.get('content-length')) > MAX_COMPILER_ANSWER_BYTES) return failed({ event: 'compiler-answer-too-large' });
    let result;
    try {
        result = await response.json();
    } catch (error) {
        return failed({ event: 'compiler-answer-unreadable', message: error.message });
    }
    log({ event: 'compile', who: caller.key, ok: result.ok, reason: result.reason, ms: result.ms });
    if (deps.cache && isCacheable(result)) {
        const seconds = result.ok ? CACHE_SECONDS : FAILURE_CACHE_SECONDS;
        deps.waitUntil(deps.cache?.put(cacheRequest, Response.json(result, { headers: { 'cache-control': `public, max-age=${seconds}` } })));
    }
    return respond(200, { ...result, remaining: reservation.remaining });
}

// A compile seen before comes from the cache without counting; any other is counted for its caller, then run.
async function countAndCompile(project, caller, context) {
    const { deps, settings, respond } = context;
    const cacheRequest = new Request(await cacheUrl(settings.compilerVersion, project));
    const cached = await deps.cache?.match(cacheRequest);
    if (cached) return respond(200, { ...(await cached.json()), cached: true, remaining: await deps.quota.remaining({ key: caller.key, limit: caller.limit }) });
    const reservation = await deps.quota.reserve({ key: caller.key, limit: caller.limit, globalLimit: settings.globalDaily });
    if (!reservation.ok) {
        const ownLimit = reservation.reason === 'quota';
        return respond(429, {
            error: ownLimit ? `That was today's last compile (${caller.limit} a day).` : 'The playground has run out of compiles for today; it opens again tomorrow.',
            reason: reservation.reason,
            login: ownLimit && !caller.user,
        });
    }
    return runCompile({ project, caller, cacheRequest, reservation }, context);
}

// Cheap checks first: nothing reaches the browser check, the quota or the compiler before the body is sound. A page
// compiles from the playground's origin alone, signed in by its cookie or as a visitor; the crossbind app by its token.
async function compileRoute(context) {
    const { request, env, deps, settings, corsOrigin, respond } = context;
    if (!settings.enabled) return respond(503, { error: 'The playground is paused; the examples on this page still run.' });
    const byToken = request.headers.has('authorization');
    if (!byToken && !corsOrigin) return respond(403, { error: 'Compiles are accepted from the playground page only.' });
    const { project, turnstile, error } = await readCompileBody(request, respond);
    if (error) return error;
    if (byToken) {
        const { caller, answer } = await tokenCallerOf(context);
        return answer ?? countAndCompile(project, caller, context);
    }
    const caller = await callerOf(context);
    // Accounts are blocked in D1; a blocked network still compiles for whoever signs in, who can be blocked in turn.
    const standing = caller.session ? caller.standing : { exists: true, blocked: settings.blockedNetworks.has(context.network) };
    if (!standing.exists) return respond(401, { error: 'This account was deleted; sign in again to make a new one.', login: true });
    if (standing.blocked) return respond(403, { error: 'This account or network may not compile here.' });
    if (caller.session && !caller.user) return respond(401, { error: 'This account was signed out everywhere; sign in again.', login: true });
    if (!caller.user && !(await verifyTurnstile(turnstile, { secret: env.TURNSTILE_SECRET, ip: caller.ip, hostnames: settings.turnstileHostnames, fetcher: deps.fetcher }))) {
        return respond(403, { error: 'The browser check did not pass; reload the page and try again.', turnstile: true });
    }
    return countAndCompile(project, caller, context);
}

async function sessionRoute(context) {
    const {
        env, deps, settings, respond,
    } = context;
    const caller = await callerOf(context);
    return respond(200, {
        enabled: settings.enabled,
        user: caller.user ? { name: caller.user.name } : null,
        limit: caller.limit,
        remaining: await deps.quota.remaining({ key: caller.key, limit: caller.limit }),
        canSignIn: signInProviders(env).length > 0 || emailReady(env),
        turnstileSiteKey: env.TURNSTILE_SITE_KEY ?? null,
    });
}

const signedOut = (corsOrigin) => withCors(new Response(null, { status: 204, headers: { ...SECURITY_HEADERS, 'set-cookie': clearCookie(SESSION_COOKIE) } }), corsOrigin);

function logoutRoute({ corsOrigin, respond }) {
    if (!corsOrigin) return respond(403, { error: 'Sign out from the playground page.' });
    return signedOut(corsOrigin);
}

// A provider sends the browser back here, to the callback it lists for this origin.
const callback = (provider) => ({ request, env, deps }) => finishLogin(request, env, {
    verifyToken: (token) => verifyIdToken(provider, token, (deps.now ?? Date.now)(), deps.providerKeys),
    provider, fetcher: deps.fetcher, accounts: deps.accounts, appCodes: deps.appCodes, now: (deps.now ?? Date.now)(),
});

function preflight({ corsOrigin }) {
    if (!corsOrigin) return new Response(null, { status: 403, headers: SECURITY_HEADERS });
    return withCors(new Response(null, {
        status: 204,
        headers: { 'access-control-allow-methods': 'GET, POST', 'access-control-allow-headers': 'content-type', 'access-control-max-age': '600' },
    }), corsOrigin);
}

// An account signs in and changes on the cloud's own pages (worker/account-page.js), and the providers send a sign-in
// back to the callbacks here, which they list.
const PLAYGROUND_ROUTES = Object.freeze({
    'GET /session': sessionRoute,
    'POST /compile': compileRoute,
    'POST /logout': logoutRoute,
    'GET /callback/github': callback('github'),
    'GET /callback/apple': callback('apple'),
    'GET /callback/google': callback('google'),
});

// deps: the rate limiters, the accounts, the devices' and the app's sign-in codes, the quota and compiler Durable Object
// stubs, the cache, fetch and waitUntil, so tests can stand in for them.
export async function handleRequest(request, env, deps) {
    const url = new URL(request.url);
    // Over plain http a token, or the gate's, and its answer cross in the clear: refused before anything else, the local
    // run's loopback hosts apart, where wrangler dev answers on this machine alone.
    if (url.protocol === 'http:' && !LOOPBACK_HOSTS.has(url.hostname)) return jsonResponse(403, { error: 'crossbind cloud answers over https alone.' });
    if (request.method === 'GET' && url.pathname.startsWith('/ui/')) return designAsset(url.pathname.slice(4), deps.fonts, deps.favicon);
    const settings = settingsOf(env);
    const { hostname, pathname } = url;
    const ip = request.headers.get('cf-connecting-ip') ?? 'unknown';
    const network = networkOf(ip);
    const origin = request.headers.get('origin');
    const corsOrigin = origin !== null && settings.origins.includes(origin) ? origin : null;
    const respond = (status, body) => withCors(jsonResponse(status, body), corsOrigin);
    const context = {
        request, env, deps, settings, corsOrigin, respond, ip, network,
    };
    const hosted = answerForHost(context, url);
    if (hosted) return hosted;
    // The snapshot host answers snapshots alone, under a limiter of its own, and the API's host none (worker/snapshots.js).
    if (settings.snapshotsHost && hostname === settings.snapshotsHost) {
        if (pathname === FRAME_PATH && request.method === 'GET') return appFrame(context);
        return pathname.startsWith('/app-preview/') ? cloudResponse(context, appPreview) : handleSnapshotHost(context);
    }
    // A build talks to its runner far more often than a person to the rest; worker/runner-api.js picks its limiter.
    if (pathname.startsWith('/runner/')) return handleRunnerRequest(context);
    // Before anything that costs: a session, an account, the quota, GitHub or the compiler. The small reads an open panel
    // goes on making have a limiter of their own, so that they never use up what a save needs.
    const limiter = request.method === 'GET' && isOpenRead(pathname) ? deps.limits.panel : deps.limits.api;
    if (!(await limiter.limit({ key: network })).success) return respond(429, { error: 'Too many requests from this network; try again in a minute.' });
    if (pathname.startsWith('/account/auth/')) return cloudResponse(context, passwordless);
    if (pathname.startsWith('/oauth/') || pathname.startsWith('/.well-known/oauth-') || ['/connect', '/connect/consent'].includes(pathname)) {
        return cloudResponse(context, connect);
    }
    if (pathname.startsWith('/handoff/')) return cloudResponse(context, handoff);
    if (pathname === '/mcp') return cloudResponse({ ...context, compile: countAndCompile, respond: jsonResponse }, mcp);
    if (pathname.startsWith('/v1/oidc/')) return cloudResponse(context, (ctx) => exchange(ctx, pathname.slice(9)));
    if (pathname.startsWith('/dashboard/api/') || /^\/v1\/workspaces(?:\/|$)/.test(pathname)) {
        return cloudResponse({ ...context, compile: countAndCompile, respond: jsonResponse }, workspaceRoutes);
    }
    if (pathname === '/dashboard' || pathname.startsWith('/dashboard/')) return cloudResponse(context, dashboard);
    if (pathname.startsWith('/v1/')) return handleAccountRequest(context);
    if (isAccountPath(pathname)) return handleAccountPage(context);
    if (!pathname.startsWith(`/${PREFIX}/`)) return respond(404, { error: 'Not found.' });
    if (request.method === 'OPTIONS') return preflight(context);
    const route = PLAYGROUND_ROUTES[`${request.method} ${pathname.slice(PREFIX.length + 1)}`];
    return route ? route(context) : respond(404, { error: 'Not found.' });
}

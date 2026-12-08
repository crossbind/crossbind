import { hashOf } from './accounts.js';
import { jsonResponse } from './http.js';
import {
    clearCookie, fromBase64Url, randomToken, readCookie, sessionCookie, toBase64Url,
} from './session.js';

// The crossbind app's sign-in in one pass (RFC 8252): the app opens /app/sign-in in the system's browser sheet, with the
// S256 challenge of a verifier it keeps (RFC 7636), a state, and its way back: its own scheme, or on Windows and Linux,
// whose zip and tar.gz register none, a port of its own on 127.0.0.1. Its person signs in on the account's page, or
// continues as the account the browser is signed in to, with a form only that page can post (RFC 8252 8.6). Then the
// browser goes back to the app with a code and the state, and the app trades the code and its verifier for a token of
// its own (POST /v1/app/token, worker/account-api.js).

export const APP_COOKIE = '__Host-pg_app';
// Long enough for the page, then a provider's ten minutes, then a first sign-in's question's ten.
export const APP_SIGN_IN_SECONDS = 1800;
export const APP_CODE_SECONDS = 120;
// A challenge is the S256 of a verifier, and the state as many random bytes, in base64url.
const DRAWN = /^[A-Za-z0-9_-]{43}$/;
const APP_SCHEME = 'dev.crossbind.app';
const SCHEME_RETURN = `${APP_SCHEME}://signed-in`;
const LOOPBACK_RETURN = /^http:\/\/127\.0\.0\.1:([1-9]\d{3,4})\/signed-in$/;
// The ways back as the app's page's form-action lists them (account-page.js).
export const WAYS_BACK = Object.freeze([`${APP_SCHEME}:`, 'http://127.0.0.1:*']);
const MIN_PORT = 1024;
const MAX_PORT = 65535;
const ASK_FROM_THE_APP = 'Open the sign-in from the crossbind app: it names the S256 challenge of its verifier, its state and its way back.';
const utf8 = new TextEncoder();

const s256 = async (text) => toBase64Url(await crypto.subtle.digest('SHA-256', utf8.encode(text)));

function isWayBack(redirect) {
    if (redirect === SCHEME_RETURN) return true;
    const port = Number(LOOPBACK_RETURN.exec(redirect)?.[1]);
    return port >= MIN_PORT && port <= MAX_PORT;
}

// What the app asked, or null when any of it is out of its form.
function appSignInOf(asked) {
    const { challenge, state, redirect } = asked ?? {};
    const fits = [challenge, state].every((value) => typeof value === 'string' && DRAWN.test(value)) && typeof redirect === 'string' && isWayBack(redirect);
    return fits ? { challenge, state, redirect } : null;
}

// GET /app/sign-in: a navigation the app opens, which changes nothing but this browser's cookie of the app's sign-in,
// then the page that signs it in.
export function startAppSignIn({ request }) {
    const params = new URL(request.url).searchParams;
    const asked = params.get('code_challenge_method') === 'S256'
        ? appSignInOf({ challenge: params.get('code_challenge'), state: params.get('state'), redirect: params.get('redirect_uri') }) : null;
    if (!asked) return jsonResponse(400, { error: ASK_FROM_THE_APP });
    const headers = new Headers({ location: `${new URL(request.url).origin}/login?next=app`, 'cache-control': 'no-store' });
    headers.append('set-cookie', sessionCookie(APP_COOKIE, toBase64Url(utf8.encode(JSON.stringify(asked))), APP_SIGN_IN_SECONDS));
    return new Response(null, { status: 302, headers });
}

// The app's sign-in this browser holds, checked again as the start checked it, or null.
export function readAppSignIn(request) {
    try {
        return appSignInOf(JSON.parse(new TextDecoder().decode(fromBase64Url(readCookie(request, APP_COOKIE) ?? ''))));
    } catch {
        return null;
    }
}

// The way back to the app with a code for the account and the state, the cookie of its sign-in gone; null when this
// browser holds none, as after its half hour.
export async function backToTheApp(request, appCodes, userId) {
    const asked = readAppSignIn(request);
    if (!asked) return null;
    const back = new URL(asked.redirect);
    back.searchParams.set('code', await appCodes.issue(userId, asked.challenge));
    back.searchParams.set('state', asked.state);
    return { location: back.href, cookies: [clearCookie(APP_COOKIE)] };
}

// The codes in D1 (migrations/0005), each found by its hash: the browser carries the code to the app alone. An account
// has one at a time, so a new one takes the place of the last, and the table holds no more rows than accounts.
export function createAppCodes(db, now = () => Date.now()) {
    const timestamp = (at = now()) => new Date(at).toISOString();

    return {
        async issue(userId, challenge) {
            const code = randomToken();
            await db.prepare(`INSERT INTO app_codes (user_id, hash, challenge, expires_at) VALUES (?1, ?2, ?3, ?4)
                ON CONFLICT (user_id) DO UPDATE SET hash = excluded.hash, challenge = excluded.challenge, expires_at = excluded.expires_at`)
                .bind(userId, await hashOf(code), challenge, timestamp(now() + APP_CODE_SECONDS * 1000)).run();
            return code;
        },

        // The account a code signs in, once, and for the verifier of its challenge alone: one statement finds and ends
        // it, so codes sent at once get one token, and a wrong verifier leaves it as it was. Null for anything else.
        async redeem(code, verifier) {
            const row = await db.prepare('DELETE FROM app_codes WHERE hash = ?1 AND challenge = ?2 AND expires_at > ?3 RETURNING user_id')
                .bind(await hashOf(code), await s256(verifier), timestamp()).first();
            return row ? String(row.user_id) : null;
        },

        async prune() {
            await db.prepare('DELETE FROM app_codes WHERE expires_at <= ?').bind(timestamp()).run();
        },
    };
}

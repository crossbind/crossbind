import { toBase64Url } from './session.js';

// Sign in with Google, as Google's OpenID Connect has it for a web server: the scopes `openid` and `profile`, so Google
// hands over its id for the person, `sub`, and the name its person goes by, which names an account that has none: no
// email, no picture, and no token kept. Its two values
// are secrets, as GitHub's are: the OAuth client's id and secret.

const AUTHORIZE_URL = 'https://accounts.google.com/o/oauth2/v2/auth';
const TOKEN_URL = 'https://oauth2.googleapis.com/token';
// Google's issuer, which an id_token names with its scheme or without it.
const ISSUERS = Object.freeze(['https://accounts.google.com', 'accounts.google.com']);
const MAX_SUBJECT_LENGTH = 255;
const utf8 = new TextEncoder();

export const isGoogleConfigured = (env) => Boolean(env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET && env.SESSION_SECRET);

// PKCE (S256) binds Google's code to this browser, as GitHub's: the verifier waits in the HttpOnly state cookie. The
// account chooser comes up each time, for a browser signed in to more than one Google account.
export async function googleAuthorizeUrl(env, redirectUri, state, verifier) {
    const url = new URL(AUTHORIZE_URL);
    Object.entries({
        client_id: env.GOOGLE_CLIENT_ID,
        redirect_uri: redirectUri,
        response_type: 'code',
        scope: 'openid profile',
        state,
        code_challenge: toBase64Url(await crypto.subtle.digest('SHA-256', utf8.encode(verifier))),
        code_challenge_method: 'S256',
        prompt: 'select_account',
    }).forEach(([key, value]) => url.searchParams.set(key, value));
    return url.href;
}

// Nothing of Google's answer reaches a log line: a message here never quotes it.
// In addition to the signature, verify issuer, audience and expiry for this client.
export async function googleIdentity(env, {
    code, secret, redirectUri, fetcher, now, verifyToken,
}) {
    const response = await fetcher(TOKEN_URL, {
        method: 'POST',
        headers: { 'content-type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
            client_id: env.GOOGLE_CLIENT_ID, client_secret: env.GOOGLE_CLIENT_SECRET, code, code_verifier: secret, grant_type: 'authorization_code', redirect_uri: redirectUri,
        }).toString(),
    });
    if (!response.ok) throw new Error(`Google answered ${response.status}`);
    const claims = await verifyToken((await response.json().catch(() => ({}))).id_token);
    if ((claims.azp && claims.azp !== env.GOOGLE_CLIENT_ID) || !ISSUERS.includes(claims.iss) || claims.aud !== env.GOOGLE_CLIENT_ID || !(claims.exp * 1000 > now)) throw new Error('Google\'s id_token is not for this sign-in');
    if (typeof claims.sub !== 'string' || claims.sub.length === 0 || claims.sub.length > MAX_SUBJECT_LENGTH) throw new Error('Google sent no user');
    return { identity: { provider: 'google', subject: claims.sub, login: '', ...(typeof claims.name === 'string' ? { name: claims.name } : {}) } };
}

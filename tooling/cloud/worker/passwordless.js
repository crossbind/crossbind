import {
    generateAuthenticationOptions, generateRegistrationOptions, verifyAuthenticationResponse, verifyRegistrationResponse,
} from '@simplewebauthn/server';
import { hashOf, nameOf } from './accounts.js';
import { bodyOf, browser, CloudError, nowOf, requireCloud } from './cloud-http.js';
import { jsonResponse } from './http.js';
import { signedInPage } from './oauth.js';
import { siteFor } from './origins.js';
import { isReturn } from './returns.js';
import {
    clearCookie, emailReady, fromBase64Url, pendingCookie, PENDING_COOKIE, randomToken, readCookie, SESSION_COOKIE, SESSION_TTL_MS, sessionCookie, signSession, toBase64Url,
} from './session.js';

export const FLOW = '__Host-cb_verify';
const encoder = new TextEncoder();
const minutes = 60000;
const invalidPasskey = 'Cloud could not verify this passkey. Try again or use another sign-in method.';
const invalid = 'This verification has ended or the code is wrong. Try again.';
export const emailPattern = /^[a-z0-9_+%-]+(?:\.[a-z0-9_+%-]+)*@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+$/;


function answer(data, cookies = []) {
    const response = jsonResponse(200, data);
    for (const cookie of cookies) response.headers.append('set-cookie', cookie);
    return response;
}

export async function issue(context, purpose, userId, subject, proof, lifetime, options) {
    const secret = randomToken();
    await context.env.DB.prepare('INSERT INTO challenges (hash,purpose,user_id,subject,proof,expires) VALUES (?,?,?,?,?,?)')
        .bind(await hashOf(secret), purpose, userId, subject, proof, nowOf(context) + lifetime).run();
    return answer({ options }, [sessionCookie(FLOW, secret, lifetime / 1000)]);
}

// The code is bound to a browser secret. A database export cannot be used to test guesses offline.
async function codeProof(secret, ref, code) {
    const key = await crypto.subtle.importKey('raw', encoder.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
    return toBase64Url(new Uint8Array(await crypto.subtle.sign('HMAC', key, encoder.encode('mail.' + ref + '.' + code))));
}

export async function mailBudget(context, key, duration, max) {
    const at = nowOf(context);
    const row = await context.env.DB.prepare(`INSERT INTO mail_budgets VALUES(?,1,?)
        ON CONFLICT(id) DO UPDATE SET used=CASE WHEN expires<=?3 THEN 1 ELSE used+1 END,
        expires=CASE WHEN expires<=?3 THEN excluded.expires ELSE expires END
        WHERE expires<=?3 OR used<?4 RETURNING used`).bind(await hashOf(key), at + duration, at, max).first();
    requireCloud(row, 429, 'Wait before requesting another email.');
}

// A code for this email, bound to this browser: what the cookie the answer sets holds. `purpose` keeps a code to its flow.
async function sendCode(context, email, user, purpose) {
    const { env } = context;
    requireCloud(emailReady(env), 503, 'Email delivery is not configured.');
    await mailBudget(context, 'network.' + context.network, 10 * minutes, 12);
    await mailBudget(context, 'wait.' + email, minutes, 1);
    await mailBudget(context, 'address.' + email, 60 * minutes, 6);
    await mailBudget(context, 'all', 60 * minutes, 500);
    const bytes = crypto.getRandomValues(new Uint8Array(8));
    const code = Array.from(bytes, (byte) => byte % 10).join('');
    const ref = randomToken();
    const hash = await hashOf(ref);
    const proof = await codeProof(env.SESSION_SECRET, ref, code);
    await env.DB.prepare('INSERT INTO challenges (hash,purpose,user_id,subject,proof,expires) VALUES (?,?,?,?,?,?)')
        .bind(hash, purpose, user?.id ?? null, email, proof, nowOf(context) + 10 * minutes).run();
    const text = 'Your crossbind Cloud verification code is ' + code + '. It expires in 10 minutes. Never share it. If you did not request this email, ignore it.';
    try {
        await env.EMAIL.send({ from: env.EMAIL_FROM, to: email, subject: 'Your crossbind Cloud code', text, html: '<p>' + text + '</p>' });
    } catch {
        await env.DB.prepare('DELETE FROM challenges WHERE hash=?').bind(hash).run();
        throw new CloudError(503, 'Email delivery failed. Please try again later.');
    }
    return sessionCookie(FLOW, ref, 600);
}

async function requestEmail(context, body, user) {
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    requireCloud(email.length <= 254 && emailPattern.test(email), 400, 'Enter a valid email address.');
    return answer({ sent: true }, [await sendCode(context, email, user, 'email')]);
}

// The code of this browser's flow for this purpose and account, used once and guessed five times at most; its email.
async function takeCode(context, code, purpose, user) {
    const { env, request } = context;
    const ref = readCookie(request, FLOW);
    requireCloud(ref && typeof code === 'string' && /^\d{8}$/.test(code), 400, invalid);
    const hash = await hashOf(ref);
    const proof = await codeProof(env.SESSION_SECRET, ref, code);
    const [, result] = await env.DB.batch([
        env.DB.prepare('UPDATE challenges SET attempts=attempts+1 WHERE hash=? AND purpose=? AND attempts<6').bind(hash, purpose),
        env.DB.prepare(`DELETE FROM challenges WHERE hash=? AND purpose=? AND attempts<=5 AND expires>?
            AND user_id IS ? AND proof=? RETURNING subject`).bind(hash, purpose, nowOf(context), user?.id ?? null, proof),
    ]);
    const row = result.results[0];
    requireCloud(row, 400, invalid);
    return row.subject;
}

async function signIn(context, user, next) {
    requireCloud(user && !user.blocked, 403, 'This account is unavailable.');
    const { env, request } = context;
    const token = await signSession({ id: user.id, name: nameOf(user) }, env.SESSION_SECRET, nowOf(context));
    return answer({ location: signedInPage(new URL(request.url).origin, next, env) }, [
        clearCookie(FLOW), clearCookie(PENDING_COOKIE), sessionCookie(SESSION_COOKIE, token, SESSION_TTL_MS / 1000),
    ]);
}

async function confirmEmail(context, body, user, next) {
    const { env, deps } = context;
    const identity = { provider: 'email', subject: await takeCode(context, body.code, 'email', user), login: '' };
    if (user) {
        const { outcome } = await deps.accounts.link(user.id, identity);
        requireCloud(['linked', 'already'].includes(outcome), 409, 'This email cannot be linked.');
        return answer({ location: '/login' }, [clearCookie(FLOW)]);
    }
    const found = await deps.accounts.signIn(identity, { create: false });
    if (found.unknown) {
        const pending = await pendingCookie(identity, next, env.SESSION_SECRET, nowOf(context));
        return answer({ location: '/login?next=' + next }, [clearCookie(FLOW), pending]);
    }
    return signIn(context, found.user, next);
}

const handle = (id) => encoder.encode('crossbind-' + id);
const algorithms = [-7, -257];
async function passkeyOptions(context, user, rpID, purpose) {
    if (purpose !== 'register') {
        const options = await generateAuthenticationOptions({ rpID, userVerification: 'required' });
        return issue(context, purpose, null, '', options.challenge, 5 * minutes, options);
    }
    const { results } = await context.env.DB.prepare('SELECT id FROM passkeys WHERE user_id=?').bind(user.id).all();
    requireCloud(results.length < 10, 409, 'Remove an old passkey first.');
    const options = await generateRegistrationOptions({
        rpName: 'crossbind Cloud', rpID, userID: handle(user.id), userName: user.name, userDisplayName: user.name,
        attestationType: 'none', supportedAlgorithmIDs: algorithms, excludeCredentials: results,
        authenticatorSelection: { residentKey: 'required', userVerification: 'required' },
    });
    return issue(context, 'register', user.id, '', options.challenge, 5 * minutes, options);
}

async function passkeyFinish(context, body, user, origin, rpID, purpose, next) {
    const register = purpose === 'register';
    const { request, env } = context;
    const db = env.DB;
    const at = nowOf(context);
    const row = await db.prepare('DELETE FROM challenges WHERE hash=? AND expires>? AND purpose=? AND user_id IS ? RETURNING proof')
        .bind(await hashOf(readCookie(request, FLOW) ?? ''), at, purpose, register ? user.id : null).first();
    const response = body.credential;
    requireCloud(row && typeof response?.id === 'string', 400, invalidPasskey);
    const expected = {
        expectedOrigin: origin.origin, expectedRPID: rpID, expectedChallenge: row.proof, requireUserVerification: true, response,
    };
    if (register) {
        const result = await verifyRegistrationResponse({ ...expected, supportedAlgorithmIDs: algorithms }).catch(() => null);
        requireCloud(result?.verified, 400, invalidPasskey);
        const { credential } = result.registrationInfo;
        const label = String(body.label || 'Passkey').trim().slice(0, 60);
        const added = await db.prepare(`INSERT OR IGNORE INTO passkeys
            SELECT ?1,?2,?3,?4,?5,?6,NULL WHERE (SELECT count(*) FROM passkeys WHERE user_id=?2)<10`)
            .bind(credential.id, user.id, toBase64Url(credential.publicKey), credential.counter, label, at).run();
        requireCloud(added.meta.changes, 409, 'This passkey cannot be added.');
        return answer({ location: '/login' }, [clearCookie(FLOW)]);
    }
    const saved = await verifyPasskey(db, expected, at);
    const account = await db.prepare('UPDATE users SET last_login_at=? WHERE id=? AND blocked=0 RETURNING id,login,name')
        .bind(new Date(at).toISOString(), saved.user_id).first();
    return signIn(context, account && { ...account, id: String(account.id) }, next);
}

export async function verifyPasskey(db, expected, at, owner) {
    const { response } = expected;
    const saved = await db.prepare('SELECT * FROM passkeys WHERE id=?').bind(response.id).first();
    requireCloud(saved && (!owner || String(saved.user_id) === owner) && response.response?.userHandle === toBase64Url(handle(saved.user_id)), 400, invalidPasskey);
    const result = await verifyAuthenticationResponse({
        ...expected, credential: { id: saved.id, publicKey: fromBase64Url(saved.public_key), counter: saved.counter },
    }).catch(() => null);
    requireCloud(result?.verified, 400, invalidPasskey);
    const updated = await db.prepare('UPDATE passkeys SET counter=?,last_used=? WHERE id=? AND counter=?')
        .bind(result.authenticationInfo.newCounter, at, saved.id, saved.counter).run();
    requireCloud(updated.meta.changes, 400, invalidPasskey);
    return saved;
}

// "Confirm it's you": a recent sign-in again without leaving the page, by the same account alone, with one of its own
// passkeys or a code sent to its own email; a browser without its passkey at hand asks for the code. An account with
// neither signs in again with a provider it has.
const masked = (email) => `${email[0]}•••${email.slice(email.indexOf('@'))}`;

async function confirmStart(context, user, rpID, body) {
    const db = context.env.DB;
    const { results: keys } = await db.prepare('SELECT id FROM passkeys WHERE user_id=?').bind(user.id).all();
    if (keys.length && body.passkey !== false) {
        const options = await generateAuthenticationOptions({ rpID, userVerification: 'required', allowCredentials: keys });
        return issue(context, 'confirm', user.id, '', options.challenge, 5 * minutes, options);
    }
    const { results: identities } = await db.prepare('SELECT provider,subject FROM identities WHERE user_id=? AND unlinked_at IS NULL ORDER BY provider')
        .bind(user.id).all();
    const email = identities.find(({ provider }) => provider === 'email')?.subject;
    if (!email) return answer({ signIn: identities.map(({ provider }) => provider) });
    return answer({ sent: true, to: masked(email) }, [await sendCode(context, email, user, 'confirm-email')]);
}

async function confirmFinish(context, body, user, origin) {
    const { request, env } = context;
    const at = nowOf(context);
    if (body.code !== undefined) await takeCode(context, body.code, 'confirm-email', user);
    else {
        const row = await env.DB.prepare("DELETE FROM challenges WHERE hash=? AND expires>? AND purpose='confirm' AND user_id IS ? RETURNING proof")
            .bind(await hashOf(readCookie(request, FLOW) ?? ''), at, user.id).first();
        requireCloud(row && typeof body.credential?.id === 'string', 400, invalidPasskey);
        await verifyPasskey(env.DB, {
            expectedOrigin: origin.origin, expectedRPID: origin.hostname, expectedChallenge: row.proof, requireUserVerification: true, response: body.credential,
        }, at, user.id);
    }
    const token = await signSession({ id: user.id, name: user.name }, env.SESSION_SECRET, at);
    return answer({ confirmed: true }, [clearCookie(FLOW), sessionCookie(SESSION_COOKIE, token, SESSION_TTL_MS / 1000)]);
}

export async function passwordless(context) {
    const { request, env } = context;
    const origin = new URL(request.url);
    requireCloud(request.method === 'POST' && env.DB && env.SESSION_SECRET?.length >= 32, 404, 'Unavailable.');
    const op = origin.pathname.slice('/account/auth/'.length);
    const body = await bodyOf(request, 65536);
    const next = isReturn(body.next) ? body.next : 'account';
    const link = op.startsWith('link-email/');
    const register = op.startsWith('register/');
    const fresh = link || register || op === 'remove';
    const confirm = op.startsWith('confirm/');
    const user = await browser(context, { fresh, optional: !fresh && !confirm });
    if (op === 'confirm/start') return confirmStart(context, user, origin.hostname, body);
    if (op === 'confirm/finish') return confirmFinish(context, body, user, origin);
    if (['email/start', 'link-email/start'].includes(op)) return requestEmail(context, body, link ? user : null);
    if (['email/finish', 'link-email/finish'].includes(op)) return confirmEmail(context, body, link ? user : null, next);
    if (op === 'remove') {
        requireCloud(typeof body.id === 'string');
        await env.DB.prepare('DELETE FROM passkeys WHERE id=? AND user_id=?').bind(body.id, user.id).run();
        return answer({ location: '/login' });
    }
    const match = /^(authenticate|register|legacy)\/(start|finish)$/.exec(op);
    if (match) {
        const [, purpose, phase] = match;
        const site = siteFor('cloud', origin.origin);
        requireCloud(purpose !== 'legacy' || site, 404, 'Unknown sign-in method.');
        const rpID = purpose === 'legacy' ? new URL(site.api).hostname : origin.hostname;
        if (phase === 'start') return passkeyOptions(context, user, rpID, purpose);
        return passkeyFinish(context, body, user, origin, rpID, purpose, next);
    }
    throw new CloudError(404, 'Unknown sign-in method.');
}

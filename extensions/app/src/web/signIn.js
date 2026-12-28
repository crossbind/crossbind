import { createHash, randomBytes } from 'node:crypto';
import http from 'node:http';
import { issuerFor } from '@crossbind/core-account';

const drawn = () => randomBytes(32).toString('base64url');
const failed = 'crossbind cloud did not finish the sign-in: start again.';
const ended = 'This sign-in has ended. Start again in crossbind.';

// The same public client and one-use loopback return as Lab on Windows and Linux.
// A separate, ephemeral port keeps the authorization code out of the project's
// dev server, including its service workers and any request logging middleware.
export async function signIn({ api, version, platform, language, signal, page, revoke, fetcher = fetch }) {
    const issuer = issuerFor(api);
    if (!issuer && !/^http:\/\/(?:127\.0\.0\.1|localhost):[1-9]\d{0,4}$/.test(api))
        throw new Error('crossbind: unknown Lab sign-in server.');
    const verifier = drawn();
    const state = drawn();
    const result = Promise.withResolvers();
    let trading = false;
    let redirect;
    async function trade(code) {
        const fields = { code, code_verifier: verifier, version, platform, os: 'Web preview' };
        const response = await fetcher(issuer ? issuer + '/oauth/token' : api + '/v1/app/token', {
            method: 'POST', redirect: 'error', signal: AbortSignal.timeout(20000),
            headers: { 'content-type': issuer ? 'application/x-www-form-urlencoded' : 'application/json' },
            body: issuer ? new URLSearchParams({
                grant_type: 'authorization_code', client_id: 'crossbind-app', resource: api, redirect_uri: redirect, ...fields,
            }) : JSON.stringify({ client: 'app', ...fields }),
        });
        if (!response.ok) throw new Error(failed);
        const { account, access_token: token } = await response.json();
        if (typeof token !== 'string' || !token || typeof account?.name !== 'string' || !account.name
            || typeof account.id !== 'string' || !account.id) throw new Error(failed);
        if (signal.aborted) {
            await revoke(token);
            throw new Error(ended);
        }
        return { account: { id: account.id, name: account.name }, token };
    }
    const callback = http.createServer(async (req, res) => {
        const reply = (status, message) => res.writeHead(status, {
            'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer',
            'Content-Security-Policy': "default-src 'none'; frame-ancestors 'none'", Connection: 'close',
        }).end(message);
        if (req.method !== 'GET' || !req.url.startsWith('/signed-in?') || req.headers.host !== new URL(redirect).host)
            return reply(404, ended);
        const query = new URL(req.url, redirect).searchParams;
        const one = name => query.getAll(name).length === 1 ? query.get(name) : null;
        if (trading || one('state') !== state) return reply(400, ended);
        if (one('error') === 'access_denied' && !query.has('code')) {
            reply(200, 'The sign-in was cancelled. You can close this tab.');
            result.resolve(null);
            return;
        }
        if (query.has('error') || (issuer ? one('iss') !== issuer : query.has('iss'))
            || !/^[\w-]{43}$/.test(one('code') ?? '')) return reply(400, ended);
        trading = true;
        try {
            const signed = await trade(one('code'));
            reply(200, 'Signed in to crossbind. You can close this tab.');
            result.resolve(signed);
        } catch {
            reply(400, failed);
            result.reject(new Error(failed));
        }
    });
    const abort = () => result.reject(signal.reason);
    try {
        await new Promise((resolve, reject) => {
            callback.once('error', reject);
            callback.listen(0, '127.0.0.1', resolve);
        });
        signal.throwIfAborted();
        redirect = `http://127.0.0.1:${callback.address().port}/signed-in`;
        const url = new URL(issuer ? issuer + '/oauth/authorize' : api + '/app/sign-in');
        url.search = new URLSearchParams({
            ...(issuer && { client_id: 'crossbind-app', response_type: 'code', resource: api }),
            code_challenge_method: 'S256', code_challenge: createHash('sha256').update(verifier).digest('base64url'),
            state, redirect_uri: redirect, ui_locales: language,
        });
        signal.addEventListener('abort', abort, { once: true });
        page(url.href);
        return await result.promise;
    } finally {
        signal.removeEventListener('abort', abort);
        callback.close();
        callback.closeAllConnections();
    }
}

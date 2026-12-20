import { accountNavigation, frame } from './account-page.js';
import { hashOf } from './accounts.js';
import { row as section } from './design.js';
import { bodyOf, browser, nowOf, requireCloud } from './cloud-http.js';
import { bearerToken, jsonResponse, readLimited, SECURITY_HEADERS } from './http.js';
import { apiOrigin, cloudOrigin } from './origins.js';
import {
    clearCookie, FRESH_MS, randomToken, readCookie, readSession, SESSION_COOKIE, sessionCookie, toBase64Url,
} from './session.js';

const flow = '__Host-cb_connect';
const callback = 'https://chatgpt.com/connector_platform_oauth_redirect';
const client = 'crossbind-chatgpt';
export const studioScopes = ['apps:read', 'apps:write', 'apps:create', 'apps:build'];
const grants = ['authorization_code', 'refresh_token'];
const redirect = (location, cookie) => new Response(null, {
    status: 303, headers: { ...SECURITY_HEADERS, location, ...cookie && { 'set-cookie': cookie } },
});
// What a connection may do, in the words of the panel's Settings (panel/src/words.js).
const SCOPE_WORDS = Object.freeze({
    'apps:read': 'Reads apps and their source', 'apps:write': 'Edits apps and shares previews', 'apps:create': 'Makes projects', 'apps:build': 'Prepares Android packages',
});
const permissionsOf = (scope) => scope.split(' ').map((name) => SCOPE_WORDS[name] ?? name).join(', ');
const escape = (s) => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
// In the panel's frame, as the account's page is.
const page = (title, main, navigation) => new Response(frame({ title, main, wide: true, navigation }), { headers: {
    ...SECURITY_HEADERS, 'referrer-policy': 'same-origin', 'content-type': 'text/html; charset=utf-8',
    'content-security-policy': "default-src 'none'; style-src 'self'; font-src 'self'; img-src 'self'; script-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self' https://chatgpt.com",
} });

async function form(request) {
    requireCloud(request.headers.get('content-type')?.split(';')[0] === 'application/x-www-form-urlencoded', 415);
    const params = new URLSearchParams(await readLimited(request, 8192));
    requireCloud(new Set(params.keys()).size === params.size);
    return Object.fromEntries(params);
}

async function consent(context, path, origin) {
    const { request, env: { DB: db } } = context;
    const post = request.method === 'POST';
    requireCloud(post || request.method === 'GET', 405);
    const user = await browser(context, { optional: !post });
    if (!user) return redirect('/login?next=' + (path === '/connect' ? 'assistants' : 'connect'));
    const at = nowOf(context);
    // Connecting takes a sign-in of the last 15 minutes, as approving a device does; the request waits meanwhile.
    if (path === '/connect/consent' && at - (await readSession(request, context.env.SESSION_SECRET, at)).madeAt > FRESH_MS) {
        return redirect('/account/confirm?next=connect');
    }
    if (path === '/connect') {
        if (post) {
            const { id } = await form(request);
            requireCloud(id);
            await db.prepare('DELETE FROM studio_connections WHERE id=? AND user_id=?').bind(id, user.id).run();
            return redirect('/connect');
        }
        const { results } = await db.prepare(`SELECT c.id,w.name,c.scope FROM studio_connections c JOIN workspaces w ON w.id=c.workspace
            WHERE user_id=? AND expires>? AND code IS NULL`).bind(user.id, at).all();
        const rows = results.map((r) => section(`ChatGPT · ${escape(r.name)}`, escape(permissionsOf(r.scope)),
            `<form method="post"><button type="submit" name="id" value="${escape(r.id)}">Disconnect</button></form>`));
        return page('Connected assistants', `<p class="lead">Connections to your personal account and organizations. Disconnecting an assistant revokes its access to the selected account.</p>
${rows.join('\n') || section('No active connections', 'Connect crossbind Cloud from ChatGPT to get started.', '<p>Choose an account and review the permissions in ChatGPT. You can revoke access here at any time.</p>')}`, await accountNavigation(context, user, 'assistants'));
    }
    const hash = await hashOf(readCookie(request, flow) || '');
    const row = await db.prepare('SELECT * FROM studio_requests WHERE hash=? AND expires>?').bind(hash, at).first();
    requireCloud(row, 400, 'Connection expired. Restart from ChatGPT.');
    const proof = await hashOf(hash + readCookie(request, SESSION_COOKIE));
    const choices = (await db.prepare(`SELECT w.id,w.name,w.kind FROM memberships m JOIN workspaces w ON w.id=m.workspace
        JOIN users u ON u.id=w.owner WHERE m.user_id=? AND u.blocked=0 AND role IN ('owner','admin','developer')`).bind(user.id).all()).results;
    const descriptions = {
        'apps:write': 'Edit apps, restore versions and create shareable previews',
        'apps:create': 'Create new projects', 'apps:build': 'Prepare Android packages for local signing',
    };
    const scopes = row.scope.split(' ');
    if (!post) {
        const asked = scopes.filter((s) => descriptions[s]).map((s) => `<label><input type="checkbox" name="${s}"> ${descriptions[s]}</label>`);
        return page('Connect ChatGPT?', `<p class="lead">Signed in as <strong>${escape(user.name)}</strong>. Only continue if you started this connection in ChatGPT.</p>
<form method="post"><input type="hidden" name="proof" value="${proof}">
${section('Account', 'ChatGPT can read every app and its source in the selected account.',
        `<label><select name="workspace" aria-label="Account">${choices.map((w) => `<option value="${escape(w.id)}">${w.kind === 'team' ? `Organization · ${escape(w.name)}` : 'Personal account'}</option>`).join('')}</select></label>`)}
${asked.length === 0 ? '' : section('What else it may do', 'These permissions apply to the selected account. Sending an app to a store always waits for your approval.', asked.join('\n'))}
<div class="line"><button type="submit" name="decision" value="allow" class="primary">Connect</button><button type="submit" name="decision" value="deny">Cancel</button></div>
</form>`, await accountNavigation(context, user, 'consent'));
    }
    const data = await form(request);
    requireCloud(data.proof === proof && ['allow', 'deny'].includes(data.decision), 403);
    const allowed = scopes.filter((s) => s === 'apps:read' || data[s] === 'on').join(' ');
    const url = new URL(callback);
    url.searchParams.set('iss', origin);
    url.searchParams.set('state', row.state);
    requireCloud(await db.prepare('DELETE FROM studio_requests WHERE hash=? RETURNING hash').bind(hash).first(), 409);
    if (data.decision === 'deny') url.searchParams.set('error', 'access_denied');
    else {
        requireCloud(choices.some((w) => w.id === data.workspace), 403);
        const code = randomToken();
        await db.prepare(`INSERT INTO studio_connections(id,client,user_id,workspace,scope,code,challenge,expires)
            VALUES(?,?,?,?,?,?,?,?)`).bind(crypto.randomUUID(), client, user.id, data.workspace, allowed, await hashOf(code), row.challenge, at + 90000).run();
        url.searchParams.set('code', code);
    }
    return redirect(url.href, clearCookie(flow));
}

export async function connect(context) {
    const { request, env: { DB: db } } = context;
    const { origin: host, pathname: path, searchParams } = new URL(request.url);
    const origin = apiOrigin(host);
    const resource = origin + '/mcp';
    const at = nowOf(context);
    const get = request.method === 'GET';
    const post = request.method === 'POST';
    if (get && ['/.well-known/oauth-protected-resource/mcp', '/.well-known/oauth-protected-resource'].includes(path)) {
        return jsonResponse(200, { resource, authorization_servers: [origin], scopes_supported: studioScopes, bearer_methods_supported: ['header'] });
    }
    if (get && path === '/.well-known/oauth-authorization-server') return jsonResponse(200, {
        issuer: origin, authorization_endpoint: cloudOrigin(host) + '/oauth/authorize', token_endpoint: origin + '/oauth/token',
        registration_endpoint: origin + '/oauth/register', revocation_endpoint: origin + '/oauth/revoke',
        response_types_supported: ['code'], grant_types_supported: grants, scopes_supported: studioScopes,
        code_challenge_methods_supported: ['S256'], token_endpoint_auth_methods_supported: ['none'], authorization_response_iss_parameter_supported: true,
    });
    if (post && path === '/oauth/register') {
        const data = await bodyOf(request);
        // Public client. Registration is idempotent and cannot add redirect destinations.
        if (!Array.isArray(data.redirect_uris) || data.redirect_uris.length !== 1 || data.redirect_uris[0] !== callback) {
            return jsonResponse(400, { error: 'invalid_redirect_uri' });
        }
        return jsonResponse(201, { client_id: client, redirect_uris: [callback], token_endpoint_auth_method: 'none', grant_types: grants, response_types: ['code'], scope: studioScopes.join(' ') });
    }
    if (get && path === '/oauth/authorize') {
        const p = Object.fromEntries(searchParams);
        const scope = (p.scope || studioScopes.join(' ')).split(' ');
        requireCloud(searchParams.size === Object.keys(p).length && p.client_id === client && p.redirect_uri === callback
            && p.response_type === 'code' && p.code_challenge_method === 'S256' && /^[\w-]{43}$/.test(p.code_challenge)
            && p.state && p.state.length <= 1024 && (p.resource ?? resource) === resource
            && scope.includes('apps:read') && scope.every((s) => studioScopes.includes(s)), 400, 'Invalid connection request.');
        const key = randomToken();
        await db.prepare('INSERT INTO studio_requests VALUES(?,?,?,?,?,?)').bind(await hashOf(key), client, p.code_challenge,
            p.state, [...new Set(scope)].join(' '), at + 600000).run();
        return redirect('/connect/consent', sessionCookie(flow, key, 600));
    }
    if (['/connect', '/connect/consent'].includes(path)) return consent(context, path, origin);
    requireCloud(post && ['/oauth/token', '/oauth/revoke'].includes(path), 404);
    const data = await form(request);
    if (path === '/oauth/revoke') {
        const hash = await hashOf(data.token || '');
        await db.prepare('DELETE FROM studio_connections WHERE refresh_hash=? OR access_hash=?').bind(hash, hash).run();
        return jsonResponse(200, {});
    }
    const invalid = () => jsonResponse(400, { error: 'invalid_grant' });
    if (data.client_id !== client || (data.resource ?? resource) !== resource || !grants.includes(data.grant_type)) return invalid();
    const access = 'cbs_' + randomToken();
    const refresh = 'cbr_' + randomToken();
    const condition = data.grant_type === 'authorization_code' ? 'code=? AND challenge=?' : 'refresh_hash=?';
    const params = [];
    if (data.grant_type === 'authorization_code') {
        if (!data.code || data.redirect_uri !== callback || !/^[\w.~-]{43,128}$/.test(data.code_verifier)) return invalid();
        params.push(await hashOf(data.code), toBase64Url(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(data.code_verifier))));
    } else params.push(await hashOf(data.refresh_token || ''));
    const row = await db.prepare(`UPDATE studio_connections SET code=NULL, challenge=NULL, access_hash=?, refresh_hash=?, access_until=?,
        expires=CASE WHEN code IS NULL THEN expires ELSE ? END WHERE client=? AND expires>? AND ${condition} RETURNING scope`)
        .bind(await hashOf(access), await hashOf(refresh), at + 3600000, at + 30 * 86400000, client, at, ...params).first();
    return row ? jsonResponse(200, { access_token: access, token_type: 'Bearer', expires_in: 3600, refresh_token: refresh, scope: row.scope }) : invalid();
}

export async function studioGrant(context) {
    const token = bearerToken(context.request);
    if (!token?.startsWith('cbs_')) return null;
    const at = nowOf(context);
    const row = await context.env.DB.prepare(`SELECT c.* FROM studio_connections c JOIN users u ON c.user_id=u.id
        WHERE c.access_hash=? AND c.access_until>? AND c.expires>? AND u.blocked=0`).bind(await hashOf(token), at, at).first();
    requireCloud(row, 401, 'Reconnect to crossbind Cloud.');
    return { id: String(row.user_id), studio: row.id, workspace: row.workspace, scopes: row.scope.split(' ') };
}

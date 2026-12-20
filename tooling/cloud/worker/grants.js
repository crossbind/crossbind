import { createRemoteJWKSet, jwtVerify } from 'jose';
import { hashOf } from './accounts.js';
import { bodyOf, nowOf, requireCloud } from './cloud-http.js';
import { bearerToken, jsonResponse } from './http.js';
import { apiOrigin } from './origins.js';
import { DAY } from './plans.js';
import { randomToken } from './session.js';

const issuer = 'https://token.actions.githubusercontent.com';
const signingKeys = createRemoteJWKSet(new URL(issuer + '/.well-known/jwks'));
export const scopes = ['usage:read', 'builds:read', 'builds:write', 'artifacts:read', 'snapshots:read', 'snapshots:write'];

const WORKFLOW = /^[\w.-]+\/[\w.-]+\/\.github\/workflows\/[\w.-]+\.ya?ml@refs\/heads\/[\w./-]+$/;

// A public repository's numeric ID and its name as GitHub writes it, which the workflow's token carries. Read with the
// OAuth app's own credentials, at its 5,000 requests an hour; a private repository's ID is typed instead.
async function repositoryOf(context, name) {
    const { env, deps } = context;
    const headers = { accept: 'application/vnd.github+json', 'user-agent': 'crossbind-cloud', 'x-github-api-version': '2022-11-28' };
    const credentials = env.GITHUB_CLIENT_ID && env.GITHUB_CLIENT_SECRET && btoa(`${env.GITHUB_CLIENT_ID}:${env.GITHUB_CLIENT_SECRET}`);
    const response = await (deps?.fetcher ?? fetch)(`https://api.github.com/repos/${name}`, {
        headers: credentials ? { ...headers, authorization: `Basic ${credentials}` } : headers,
    }).catch(() => null);
    requireCloud(response?.status !== 404, 400, `GitHub shows no public repository ${name}. For a private one, enter its ID: gh api repos/${name} --jq .id`);
    requireCloud(response?.ok, 503, 'GitHub did not answer. Try again, or enter the repository ID.');
    const { id, full_name: full } = await response.json();
    requireCloud(Number.isSafeInteger(id) && typeof full === 'string', 503, 'GitHub did not answer. Try again, or enter the repository ID.');
    return { repositoryId: String(id), name: full };
}

// The repository and the workflow a GitHub Actions key trusts: its ID as typed, or as GitHub gives it for its address.
async function trustedOf(context, { repositoryId, workflow }) {
    requireCloud(typeof workflow === 'string' && workflow.length <= 300 && WORKFLOW.test(workflow), 400, 'Enter the repository, the workflow file and the branch.');
    if (repositoryId !== undefined) {
        requireCloud(typeof repositoryId === 'string' && /^[1-9]\d{0,19}$/.test(repositoryId), 400, 'A repository ID is a number.');
        return { repositoryId, workflow };
    }
    const [named, rest] = workflow.split('/.github/');
    requireCloud(named.split('/').every((part) => !/^\.+$/.test(part)), 400, 'Enter the repository, the workflow file and the branch.');
    const { repositoryId: found, name } = await repositoryOf(context, named);
    return { repositoryId: found, workflow: `${name}/.github/${rest}` };
}

export async function createGrant(context, user, project, body) {
    requireCloud(Array.isArray(body.scopes) && body.scopes.length && body.scopes.every((s) => scopes.includes(s)));
    requireCloud(typeof body.label === 'string' && /^[\w .-]{1,64}$/.test(body.label));
    requireCloud(['key', 'github'].includes(body.kind));
    const oidc = body.kind === 'github';
    const days = body.days ?? (oidc ? 365 : 90);
    requireCloud(Number.isInteger(days) && days >= 1 && days <= (oidc ? 365 : 90));
    const trusted = oidc ? await trustedOf(context, body) : {};
    const id = crypto.randomUUID();
    const token = oidc ? null : 'cbk_' + randomToken();
    const at = nowOf(context);
    const result = await context.env.DB.prepare(`INSERT INTO api_grants SELECT ?1,?2,?3,?4,?5,?6,?7,?8,?9,?10,NULL
        WHERE (SELECT count(*) FROM api_grants WHERE project=?2 AND expires>?9)<50`)
        .bind(id, project, user.id, body.label, JSON.stringify([...new Set(body.scopes)]), token ? await hashOf(token) : null,
            oidc ? trusted.repositoryId : null, oidc ? trusted.workflow : null, at, at + days * DAY).run();
    requireCloud(result.meta.changes, 409, 'Remove an old grant first.');
    return { id, token, audience: oidc ? apiOrigin(new URL(context.request.url).origin) + '/v1/oidc/' + id : null, ...(oidc && { workflow: trusted.workflow }) };
}

const validGrant = `SELECT g.*,p.workspace FROM api_grants g JOIN projects p ON p.id=g.project
    JOIN memberships m ON m.workspace=p.workspace AND m.user_id=g.creator
    JOIN users u ON u.id=g.creator WHERE m.role IN ('admin','owner') AND u.blocked=0 AND g.expires>?`;

export async function exchange(context, id) {
    const { request, env, deps } = context;
    requireCloud(request.method === 'POST', 405);
    const body = await bodyOf(request, 32768);
    const at = nowOf(context);
    const grant = await env.DB.prepare(validGrant + ' AND g.id=? AND g.hash IS NULL').bind(at, id).first();
    requireCloud(grant && typeof body.assertion === 'string', 401, 'Invalid workload identity.');
    const verified = await jwtVerify(body.assertion, deps.githubKeys ?? signingKeys, {
        issuer, audience: apiOrigin(new URL(request.url).origin) + '/v1/oidc/' + id, algorithms: ['RS256'], currentDate: new Date(at),
        requiredClaims: ['sub', 'jti', 'iat', 'exp', 'nbf'], maxTokenAge: '5m',
    }).catch(() => null);
    const claims = verified?.payload;
    requireCloud(claims && claims.repository_id === grant.repository_id && claims.workflow_ref === grant.workflow
        && claims.repository === grant.workflow.split('/.github/')[0] && claims.ref === grant.workflow.split('@')[1]
        && ['push', 'workflow_dispatch'].includes(claims.event_name) && typeof claims.jti === 'string',
    401, 'The workflow does not match this grant.');
    const token = 'cbo_' + randomToken();
    const expires = Math.min(grant.expires, at + 10 * 60000);
    const issued = await env.DB.prepare('INSERT OR IGNORE INTO ci_sessions VALUES(?,?,?,?)')
        .bind(await hashOf(token), id, await hashOf(claims.jti), expires).run();
    requireCloud(issued.meta.changes, 401, 'This assertion has already been used.');
    return jsonResponse(200, { access_token: token, token_type: 'Bearer', expires_in: Math.floor((expires - at) / 1000), project: grant.project });
}

export async function machine(context) {
    const token = bearerToken(context.request);
    if (!/^cb[ko]_[a-zA-Z0-9_-]{43}$/.test(token ?? '')) return null;
    const at = nowOf(context);
    const db = context.env.DB;
    const condition = token.startsWith('cbk_') ? 'g.hash=?2' : 'g.id=(SELECT grant_id FROM ci_sessions WHERE hash=?2 AND expires>?1)';
    const row = await db.prepare(validGrant + ' AND ' + condition).bind(at, await hashOf(token)).first();
    requireCloud(row, 401, 'Expired or revoked access.');
    if (!row.last_used || row.last_used < at - 60000) await db.prepare('UPDATE api_grants SET last_used=? WHERE id=?').bind(at, row.id).run();
    return { id: String(row.creator), grant: row.id, project: row.project, workspace: row.workspace, scopes: JSON.parse(row.scopes) };
}

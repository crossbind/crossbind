// The Worker in memory with one signed-in owner, for the tests of the panel's data: workspaces, projects and roles.
import assert from 'node:assert/strict';
import { memoryStorage } from '../../scripts/memory-storage.mjs';
import { sqliteD1 } from '../../scripts/sqlite-d1.mjs';
import { createAccounts, hashOf } from '../../worker/accounts.js';
import { handleRequest } from '../../worker/api.js';
import { createQuota } from '../../worker/quota.js';
import { SESSION_COOKIE, signSession } from '../../worker/session.js';
import { createSnapshots } from '../../worker/snapshots.js';
import { memoryBucket } from './bucket.mjs';

const ORIGIN = 'https://cloud.example.test';
const SECRET = 's'.repeat(48);
const DAY = 86400000;

export async function cloudHarness(extra = {}, { limits } = {}) {
    let at = Date.parse('2026-03-12T01:30:00Z');
    const now = () => at;
    const db = sqliteD1();
    const bucket = memoryBucket(now);
    const accounts = createAccounts(db, now);
    const email = [];
    const unlimited = { limit: async () => ({ success: true }) };
    const env = {
        SESSION_SECRET: SECRET, DB: db, SNAPSHOTS: bucket, PLAYGROUND_ENABLED: 'true', SNAPSHOTS_ENABLED: 'true', SNAPSHOTS_HOST: 'snapshots.example.test',
        EMAIL_FROM: 'test@example.test', EMAIL: { send: async (message) => { email.push(message); } }, ...extra,
    };
    const deps = {
        accounts, now, snapshots: createSnapshots(db, bucket, now), limits: { api: unlimited, snapshot: unlimited, upload: unlimited, panel: unlimited, ...limits }, quota: createQuota(memoryStorage(), now), waitUntil: () => {},
        compiler: { fetch: async () => Response.json({ ok: true, wasm: 'AGFzbQ==', log: 'ok' }) },
    };
    async function member(subject) {
        const { user } = await accounts.signIn({ provider: 'github', subject, login: `dev${subject}` });
        const cookie = `${SESSION_COOKIE}=${await signSession({ id: user.id, name: user.login }, SECRET, at)}`;
        return { user, cookie, id: await db.prepare('SELECT id FROM workspaces WHERE owner=?').bind(user.id).first('id') };
    }
    const owner = await member('1');
    const request = (path, { method, data, token, cookie = token ? '' : owner.cookie, origin = ORIGIN, headers } = {}) => handleRequest(new Request(ORIGIN + path, {
        method: method ?? (data ? 'POST' : 'GET'),
        headers: { origin, cookie, 'content-type': 'application/json', ...(token && { authorization: `Bearer ${token}` }), ...headers },
        body: data && JSON.stringify(data),
    }), env, deps);
    const ask = (url, vars = {}) => handleRequest(new Request(url), { ...env, ...vars }, deps);
    async function json(path, options, status = 200) {
        const response = await request(path, options);
        const body = await response.json();
        assert.equal(response.status, status, `${path} ${JSON.stringify(body)}`);
        return body;
    }
    const page = (name, query = {}, { cookie } = owner, status = 200) => json(`/dashboard/api/page/${name}?${new URLSearchParams(query)}`, { cookie }, status);
    const studio = (op, data, workspace = owner.id, options = {}, status = 200) => json(`/dashboard/api/workspaces/${workspace}/studio/${op}`, { data, ...options }, status);
    async function team(name, { cookie }) {
        const { id } = await json('/dashboard/api/workspaces', { data: { name }, cookie }, 201);
        return id;
    }
    const join = (workspace, { user }, role) => db.prepare('INSERT INTO memberships VALUES(?,?,?)').bind(workspace, user.id, role).run();
    // A tool called by the assistant the owner connected, as ChatGPT calls one (worker/connect.js, worker/mcp.js).
    async function assistant(name, args, workspace = owner.id) {
        const token = `cbs_${'a'.repeat(43)}`;
        await db.prepare('INSERT OR REPLACE INTO studio_connections(id,client,user_id,workspace,scope,access_hash,access_until,expires) VALUES(?,?,?,?,?,?,?,?)')
            .bind('connection', 'crossbind-chatgpt', owner.user.id, workspace, 'apps:read apps:create apps:write apps:build', await hashOf(token), at + DAY, at + DAY).run();
        const response = await handleRequest(new Request(`${ORIGIN}/mcp`, {
            method: 'POST', headers: { authorization: `Bearer ${token}`, accept: 'application/json, text/event-stream', 'content-type': 'application/json' },
            body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name, arguments: args } }),
        }), env, deps);
        return (await response.json()).result;
    }
    return {
        db, env, deps, bucket, email, now, advance: (ms) => { at += ms; }, owner, member, request, ask, json, page, studio, team, join, assistant,
    };
}

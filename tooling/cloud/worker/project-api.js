import { InvalidRequest, MAX_BODY_BYTES, validateRequest } from '../../playground/compiler/validate.js';
import { hashOf } from './accounts.js';
import { bodyOf, CloudError, nowOf, requireCloud } from './cloud-http.js';
import { jsonResponse, SECURITY_HEADERS } from './http.js';
import { DAY } from './plans.js';
import { startSnapshotRoute, uploadSnapshotRoute } from './snapshots.js';

const columns = 'id, state, created_at, finished, duration, bytes, expires';
const artifactKey = (id) => 'artifacts/' + id;
const attachment = (object, name) => {
    requireCloud(object, 404, 'This download has expired.');
    return new Response(object.body, { headers: {
        ...SECURITY_HEADERS, 'content-type': 'application/octet-stream', 'content-disposition': 'attachment; filename="' + name + '"',
    } });
};

// This endpoint builds the same validated source tree as the Playground. Source stays in flight.
async function compile(context, access) {
    const { env, request, settings } = context;
    const { user, project, plan, workspace } = access;
    requireCloud(settings.enabled, 503, 'The compiler is paused.');
    const key = request.headers.get('idempotency-key') ?? '';
    requireCloud(/^[a-zA-Z0-9._-]{8,128}$/.test(key), 400, 'Supply an Idempotency-Key of 8 to 128 characters.');
    const input = await bodyOf(request, MAX_BODY_BYTES);
    let source;
    try {
        source = validateRequest(input);
    } catch (error) {
        if (error instanceof InvalidRequest) throw new CloudError(400, error.message);
        throw error;
    }
    const db = env.DB;
    const at = nowOf(context);
    const digest = await hashOf(JSON.stringify(source));
    const id = crypto.randomUUID();
    const inserted = await db.prepare(`INSERT OR IGNORE INTO project_builds
        (id, project, request_id, digest, actor, via, state, created_at, expires) VALUES(?,?,?,?,?,?,'running',?,?)`)
        .bind(id, project.id, key, digest, user.id, user.grant ?? null, at, at + plan.retention * DAY).run();
    if (!inserted.meta.changes) {
        const row = await db.prepare('SELECT ' + columns + ',digest FROM project_builds WHERE project=? AND request_id=?').bind(project.id, key).first();
        requireCloud(row?.digest === digest, 409, 'This key already identifies different source.');
        delete row.digest;
        return jsonResponse(200, row);
    }
    let state = 'interrupted';
    let bytes = 0;
    let finished;
    try {
        const result = await context.compile(source, {
            key: workspace.kind === 'team' ? 'team:' + workspace.id : 'user:' + workspace.owner, limit: plan.daily,
        }, { ...context, deps: { ...context.deps, cache: null } });
        if (!result.ok) {
            await db.prepare('DELETE FROM project_builds WHERE id=?').bind(id).run();
            return result;
        }
        const data = await result.json();
        const output = JSON.stringify({ ...data, remaining: undefined });
        const stored = await env.SNAPSHOTS.put(artifactKey(id), output);
        bytes = stored.size;
        state = data.ok ? 'succeeded' : 'failed';
    } finally {
        const end = nowOf(context);
        finished = await db.prepare('UPDATE project_builds SET state=?,finished=?,duration=?,bytes=? WHERE id=? RETURNING ' + columns)
            .bind(state, end, end - at, bytes, id).first();
        // A project deleted meanwhile took the build's row: its output goes too.
        if (!finished && bytes) await env.SNAPSHOTS.delete(artifactKey(id));
    }
    requireCloud(finished, 404, 'The project was deleted while it built.');
    return jsonResponse(201, finished);
}

export async function buildsOf(context, { project, allow }) {
    allow('builds:read');
    const { request, env: { DB: db } } = context;
    const at = nowOf(context);
    const before = Number(new URL(request.url).searchParams.get('before') || Number.MAX_SAFE_INTEGER);
    requireCloud(Number.isSafeInteger(before));
    const rows = await db.prepare('SELECT rowid AS cursor,' + columns + ' FROM project_builds WHERE project=? AND expires>? AND rowid<? ORDER BY rowid DESC LIMIT 50')
        .bind(project.id, at, before).all();
    return rows.results;
}

export async function buildRoutes(context, access, id, section) {
    const { request, env } = context;
    const { project, allow } = access;
    const db = env.DB;
    if (request.method === 'POST' && !id) {
        allow('builds:write');
        return compile(context, access);
    }
    requireCloud(request.method === 'GET', 405);
    if (!id) return jsonResponse(200, { builds: await buildsOf(context, access) });
    allow(section === 'artifact' ? 'artifacts:read' : 'builds:read');
    const at = nowOf(context);
    const row = await db.prepare('SELECT ' + columns + ' FROM project_builds WHERE project=? AND id=? AND expires>?').bind(project.id, id, at).first();
    requireCloud(row, 404, 'No build found.');
    if (!section) return jsonResponse(200, row);
    const file = await env.SNAPSHOTS.get(artifactKey(id));
    if (section === 'artifact') return attachment(file, 'crossbind-' + id + '.json');
    requireCloud(file && section === 'logs', 404, 'No build log.');
    return jsonResponse(200, { log: (await file.json()).log ?? '' });
}

const live = `FROM shared_previews h JOIN sessions s ON h.session=s.id AND h.version=s.version
        JOIN users u ON u.id=s.user_id WHERE h.project=? AND s.source='snapshot' AND s.upload IS NOT NULL
        AND s.expires_at>? AND u.blocked=0`;

export async function sharedOf(context, { project, allow }) {
    requireCloud(context.settings.snapshotsEnabled, 503, 'Snapshots are paused.');
    allow('snapshots:read');
    const at = new Date(nowOf(context)).toISOString();
    const rows = await context.env.DB.prepare('SELECT s.id,s.project_name,s.version,s.bytes,s.expires_at ' + live + ' LIMIT 100').bind(project.id, at).all();
    return rows.results;
}

// A person's own previews, which one of them shares with a project's members.
export const snapshotsOf = async (db, userId, at) => (await db.prepare(`SELECT id,version,project_name,expires_at FROM sessions WHERE source='snapshot'
            AND user_id=? AND upload IS NOT NULL AND expires_at>?`).bind(userId, new Date(at).toISOString()).all()).results;

// Publishing requires an explicit version. Replacing a personal preview invalidates the share.
// No pairing key or local dev server address is exposed to project members.
export async function previewRoutes(context, access, sessionId) {
    const { env, request, settings } = context;
    const { user, project, workspace, allow } = access;
    const db = env.DB;
    if (request.method === 'GET' && !sessionId) return jsonResponse(200, { snapshots: await sharedOf(context, access) });
    requireCloud(settings.snapshotsEnabled, 503, 'Snapshots are paused.');
    const at = new Date(nowOf(context)).toISOString();
    if (request.method === 'GET') {
        allow('snapshots:read');
        const row = await db.prepare('SELECT s.upload ' + live + ' AND s.id=?').bind(project.id, at, sessionId).first();
        requireCloud(row, 404, 'No shared version found.');
        return attachment(await env.SNAPSHOTS.get('snapshots/' + sessionId + '/' + row.upload + '/archive.tar'), 'preview.tar');
    }
    allow('snapshots:write');
    if (request.method === 'DELETE' && sessionId) {
        const gone = await db.prepare('DELETE FROM shared_previews WHERE project=? AND session=? RETURNING session').bind(project.id, sessionId).first();
        requireCloud(gone, 404, 'No shared version found.');
        return jsonResponse(200, { removed: true });
    }
    const projectId = project.id;
    if (request.method === 'PUT' && !sessionId) {
        // The project's own upload slot cannot overwrite an unrelated personal snapshot.
        const start = await startSnapshotRoute({ ...context, managed: true, request: new Request(request.url, {
            method: 'POST', body: JSON.stringify({ project: { id: projectId, name: project.name }, protocol: 1 }),
        }) }, user);
        if (!start.ok) return start;
        const { id } = await start.json();
        const uploaded = await uploadSnapshotRoute({ ...context, sessionId: id }, user);
        if (!uploaded.ok) return uploaded;
        const result = await uploaded.json();
        await publish(db, projectId, user.id, id, result.version, at);
        return jsonResponse(201, result);
    }
    requireCloud(request.method === 'POST' && !sessionId && !user.grant && workspace, 403, 'Share a personal version from the dashboard.');
    const body = await bodyOf(request);
    requireCloud(typeof body.id === 'string' && Number.isSafeInteger(body.version));
    await publish(db, projectId, user.id, body.id, body.version, at);
    return jsonResponse(200, { shared: true });
}

async function publish(db, project, userId, id, version, at) {
    const shared = await db.prepare(`INSERT INTO shared_previews SELECT ?,id,version FROM sessions
        WHERE id=? AND user_id=? AND version=? AND source='snapshot' AND upload IS NOT NULL AND expires_at>?
        ON CONFLICT(project,session) DO UPDATE SET version=excluded.version`).bind(project, id, userId, version, at).run();
    requireCloud(shared.meta.changes, 404, 'This version is no longer available.');
}

export async function pruneArtifacts(env, at) {
    const db = env.DB;
    await db.prepare("UPDATE project_builds SET state='interrupted',finished=? WHERE state='running' AND created_at<?").bind(at, at - 15 * 60000).run();
    await db.prepare('DELETE FROM project_builds WHERE id IN (SELECT id FROM project_builds WHERE expires<=? LIMIT 500)').bind(at).run();
    const rows = await db.prepare('SELECT id FROM discarded_builds LIMIT 500').all();
    if (rows.results.length) {
        await env.SNAPSHOTS.delete(rows.results.map(({ id }) => artifactKey(id)));
        await db.prepare('DELETE FROM discarded_builds WHERE id IN (SELECT value FROM json_each(?))')
            .bind(JSON.stringify(rows.results.map((row) => row.id))).run();
    }
}

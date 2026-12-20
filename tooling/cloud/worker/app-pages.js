import { accessOf, list, missing } from './access.js';
import { nameOf } from './accounts.js';
import { nowOf } from './cloud-http.js';
import { jsonResponse } from './http.js';
import { listingOf } from '../../signing-kit/shared/listing.js';
import { studioUsage } from './plans.js';
import { sourceOf } from './studio.js';

// An app's part of the panel: its page, a saved version's source and the number of its last one.
// A day, as what a person may no longer open should not stay with them for long.
const IMMUTABLE = { 'cache-control': 'private, max-age=86400, immutable', vary: 'cookie' };

export const projectFor = (db, userId, id) => db.prepare(`SELECT p.id,p.name,p.workspace,p.created_at FROM projects p
    JOIN memberships m ON m.workspace=p.workspace WHERE p.id=? AND m.user_id=?`).bind(id, userId).first();

const VERSIONS = `SELECT v.version,v.created,v.via,v.note,CAST(v.actor AS TEXT) AS actor,COALESCE(u.name,u.login) AS login FROM app_versions v
    LEFT JOIN users u ON u.id=v.actor WHERE v.project=? ORDER BY v.version DESC LIMIT 30`;

export async function appPage(context, { workspace, user, plan }, project) {
    const db = context.env.DB;
    const at = nowOf(context);
    const [versions, last, shared, usage] = await Promise.all([
        list(db, VERSIONS, project.id),
        db.prepare('SELECT files,version,digest FROM app_versions WHERE project=? ORDER BY version DESC LIMIT 1').bind(project.id).first(),
        db.prepare('SELECT version,expires FROM app_previews WHERE project=? AND expires>?').bind(project.id, at).first(),
        studioUsage(db, workspace.id, at, plan),
    ]);
    if (!last) return null;
    const all = JSON.parse(last.files);
    const { files, digest, version, listing: stored } = sourceOf({ ...last, files: all });
    return {
        version, files, digest, stored, shared,
        listing: listingOf(all, project.name, version),
        versions: versions.map(({ actor, login, ...row }) => ({ ...row, editor: actor === user.id ? 'you' : (login === null ? null : nameOf({ id: actor, login })) })),
        revisions: { used: usage.used.revisions, limit: usage.limits.revisions, resets: usage.resets },
    };
}

export const isOpenRead = (pathname) => /^\/dashboard\/api\/(?:source|head|covers)\//.test(pathname);

// One request for a group of visible tiles. Keep the workspace check in the query as well as in the permission check.
export async function coversOf(context, user, workspaceId) {
    const refs = new URL(context.request.url).searchParams.getAll('v');
    missing(refs.length && refs.length <= 12 && refs.every((ref) => /^[\w-]{1,128}\.[1-9]\d{0,8}$/.test(ref)));
    const { allow } = await accessOf(context, user, workspaceId, null, { buildLimits: false });
    allow('apps:read');
    const pairs = refs.flatMap((ref) => {
        const [id, version] = ref.split('.');
        return [id, Number(version)];
    });
    const rows = await list(context.env.DB, `SELECT v.project,v.version,v.files FROM app_versions v
        JOIN projects p ON p.id=v.project WHERE p.workspace=? AND (v.project,v.version) IN (VALUES ${refs.map(() => '(?,?)').join(',')})`, workspaceId, ...pairs);
    return { covers: rows.map(({ project, version, files }) => ({ id: project, version, files: sourceOf({ files: JSON.parse(files) }).files })) };
}

// `/dashboard/api/source/<project>/<version>` and `/dashboard/api/head/<project>`. A saved version never changes, so its
// reader's browser keeps it, under the session it was read with.
export async function appRoute(context, user, root, id, version) {
    const db = context.env.DB;
    const project = await projectFor(db, user.id, id);
    missing(project);
    const { allow } = await accessOf(context, user, project.workspace, project.id, { buildLimits: false });
    allow('apps:read');
    if (root === 'head') {
        return jsonResponse(200, await db.prepare('SELECT coalesce(max(version),0) AS version FROM app_versions WHERE project=?').bind(id).first());
    }
    const row = await db.prepare('SELECT files,version,digest FROM app_versions WHERE project=? AND version=?').bind(id, Number(version)).first();
    missing(row);
    return jsonResponse(200, sourceOf({ ...row, files: JSON.parse(row.files) }), IMMUTABLE);
}

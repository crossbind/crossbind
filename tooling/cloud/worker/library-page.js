import { list } from './access.js';
import { nameOf } from './accounts.js';
import { nowOf } from './cloud-http.js';
import { apiOrigin } from './origins.js';
import { sharedOf, snapshotsOf } from './project-api.js';

// A library's page: its builds, each with who or which key made it, its previews, and, for an admin, its project keys.
const BUILDS = `SELECT b.id,b.state,b.created_at AS at,b.duration,b.bytes,CAST(b.actor AS TEXT) AS actor,COALESCE(u.name,u.login) AS login,b.via,g.label,g.workflow
    FROM project_builds b LEFT JOIN users u ON u.id=b.actor LEFT JOIN api_grants g ON g.id=b.via
    WHERE b.project=? AND b.expires>? ORDER BY b.created_at DESC,b.rowid DESC LIMIT 50`;
const KEYS = 'SELECT id,label,scopes,workflow,expires,last_used FROM api_grants WHERE project=? AND expires>? ORDER BY expires DESC';

function madeBy(row, user) {
    if (!row.via) return { person: row.actor === user.id ? 'you' : (row.login === null ? null : nameOf({ id: row.actor, login: row.login })) };
    if (row.label === null) return { key: 'removed' };
    return { key: row.workflow ? 'github' : 'key', label: row.label };
}

const keyOf = ({ scopes, workflow, ...rest }) => ({
    ...rest, kind: workflow ? 'github' : 'key', scopes: JSON.parse(scopes), ...(workflow && { workflow }),
});

export async function libraryOf(context, { workspace, user, admin, allow }, project) {
    const db = context.env.DB;
    const at = nowOf(context);
    const previews = context.settings?.snapshotsEnabled;
    const [builds, shared, mine, keys] = await Promise.all([
        list(db, BUILDS, project.id, at),
        previews ? sharedOf(context, { project, allow }) : null,
        previews && workspace.role !== 'viewer' ? snapshotsOf(db, user.id, at) : [],
        admin ? list(db, KEYS, project.id, at) : null,
    ]);
    return {
        builds: builds.map(({ id, state, at: started, duration, bytes, ...row }) => ({ id, state, at: started, duration, bytes, by: madeBy(row, user) })),
        previews: shared && { shared, mine },
        keys: keys?.map(keyOf) ?? null,
        api: apiOrigin(new URL(context.request.url).origin),
    };
}

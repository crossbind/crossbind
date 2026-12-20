import { nameOf } from './accounts.js';
import { list } from './access.js';

// What was done in a workspace, newest first, by who and to what, by the names they go by now: a project or key deleted
// since, or an account, is named by nothing.
export async function activityOf(db, wid) {
    const rows = await list(db, `SELECT a.action,a.target,a.at,CAST(a.actor AS TEXT) AS actor,COALESCE(actor.name,actor.login) AS actorLogin,COALESCE(member.name,member.login) AS memberLogin,
            p.name AS project,g.label AS grant
        FROM audit_events a LEFT JOIN users actor ON actor.id=a.actor
        LEFT JOIN users member ON a.action LIKE 'member.%' AND member.id=CAST(a.target AS INTEGER)
        LEFT JOIN projects p ON (a.action LIKE 'project.%' OR a.action='app.created') AND p.id=a.target
        LEFT JOIN api_grants g ON a.action LIKE 'grant.%' AND g.id=a.target
        WHERE a.workspace=? ORDER BY a.id DESC LIMIT 100`, wid);
    return rows.map((row) => ({
        action: row.action,
        at: row.at,
        by: row.actor && row.actorLogin !== null ? nameOf({ id: row.actor, login: row.actorLogin }) : null,
        about: aboutOf(row),
    }));
}

function aboutOf(row) {
    if (row.action.startsWith('member.')) return row.memberLogin === null ? null : nameOf({ id: row.target, login: row.memberLogin });
    if (['invite.created', 'invite.sent'].includes(row.action)) return row.target;
    return row.project ?? row.grant ?? null;
}

// The assistants a person connected to one workspace.
export const connectionsOf = async (db, userId, wid, at) => (await list(db, `SELECT id,client,scope FROM studio_connections
    WHERE user_id=? AND workspace=? AND expires>? AND code IS NULL ORDER BY id`, userId, wid, at))
    .map(({ id, client, scope }) => ({ id, client, scopes: scope.split(' ') }));

import { nowOf, requireCloud } from './cloud-http.js';
import { freePlan, withEligibility } from './plans.js';

// Who may do what in a workspace, the same rules for the API's routes and the panel's pages.
export const missing = (value) => requireCloud(value, 404, 'Not found.');
export const forbidden = (value) => requireCloud(value, 403, 'This action is outside your permissions.');
export const list = async (db, sql, ...args) => (await db.prepare(sql).bind(...args).all()).results;

export const isOperator = (env, user) => !user.grant && (env.CLOUD_ADMINS ?? '').split(',').map((one) => one.trim()).includes(user.id);
export async function workspaceList(db, id) {
    const rows = await list(db, `SELECT w.id,w.name,w.kind,w.owner,m.role FROM workspaces w
        JOIN memberships m ON m.workspace=w.id JOIN users u ON w.owner=u.id
        WHERE m.user_id=? AND m.role IN ('owner','admin','developer','viewer') AND u.blocked=0 ORDER BY w.kind,w.created_at`, id);
    return rows.map((row) => ({ id: row.id, name: row.name, kind: row.kind, owner: row.owner, role: row.role, plan: 'free' }));
}

export async function accessOf(context, user, workspaceId, projectId, { buildLimits = true } = {}) {
    const { env } = context;
    const db = env.DB;
    const workspace = await db.prepare(`SELECT w.*,m.role FROM workspaces w JOIN memberships m ON w.id=m.workspace
        JOIN users owner ON w.owner=owner.id WHERE m.user_id=? AND w.id=? AND m.role IN ('owner','admin','developer','viewer') AND owner.blocked=0`).bind(user.id, workspaceId).first();
    missing(workspace && (!user.grant || user.workspace === workspace.id));
    const project = projectId && await db.prepare('SELECT * FROM projects WHERE workspace=? AND id=?').bind(workspaceId, projectId).first();
    if (projectId) missing(project && (!user.grant || user.project === project.id));
    const plan = freePlan(env);
    if (buildLimits) await applyBuildLimits(context, workspace, plan);
    return permissions(workspace, user, project, plan);
}

export async function applyBuildLimits(context, workspace, plan) {
    const owner = await context.deps.accounts.standing(workspace.owner);
    Object.assign(plan, withEligibility(context.env, plan, owner, nowOf(context)));
}

export function permissions(workspace, user, project, plan) {
    const owner = workspace.role === 'owner' && !user.grant;
    const admin = owner || (workspace.role === 'admin' && !user.grant);
    const allow = (scope) => {
        if (user.grant) forbidden(user.scopes.includes(scope));
        else if (scope.endsWith(':write')) forbidden(workspace.role !== 'viewer');
    };
    return { workspace, project, user, plan, admin, owner, allow };
}

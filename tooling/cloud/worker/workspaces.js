import { roles } from '../../cloud-contracts/access.js';
import { accessOf, forbidden, isOperator, list, missing, workspaceList } from './access.js';
import { appRoute, coversOf } from './app-pages.js';
import { studio } from './studio.js';
import { hashOf } from './accounts.js';
import { bodyOf, browser, CloudError, nowOf, requireCloud } from './cloud-http.js';
import { chooseAppId } from './delivery.js';
import { createGrant, machine } from './grants.js';
import { bearerToken, jsonResponse } from './http.js';
import { invitationOf, invitesOf, inviteeOf, membersOf, sendInvitation } from './members.js';
import { pageOf } from './pages.js';
import { accountType, DAY } from './plans.js';
import { buildRoutes, previewRoutes, snapshotsOf } from './project-api.js';
import { usage } from './usage.js';
import { randomToken } from './session.js';

const ok = (data) => jsonResponse(200, data);
// Bound unredeemed links independently of membership. Accepted links never consume this budget.
const MAX_PENDING_INVITES = 100;
const nameOf = (body) => {
    requireCloud(typeof body.name === 'string' && /^[\p{L}\p{N} ._-]{1,64}$/u.test(body.name) && body.name.trim());
    return body.name.trim();
};

async function principal(context, web) {
    if (web) return browser(context);
    const workload = await machine(context);
    if (workload) return workload;
    const user = await context.deps.accounts.userOfToken(bearerToken(context.request));
    requireCloud(user && !user.blocked, 401, 'Sign in or supply a valid key.');
    forbidden(user.kind === 'cli' || (user.kind === 'app' && context.request.method === 'GET'
        && /^\/v1\/workspaces(?:\/[\w-]+\/usage)?$/.test(new URL(context.request.url).pathname)));
    return user;
}

async function accept(context, user, body) {
    const db = context.env.DB;
    const at = nowOf(context);
    requireCloud(typeof body.token === 'string');
    const hash = await hashOf(body.token);
    const joined = await db.prepare(`UPDATE invitations SET accepted_by=?1 WHERE hash=?2 AND expires>?3 AND accepted_by IS NULL AND role IN ('admin','developer','viewer')
        AND NOT EXISTS (SELECT 1 FROM memberships WHERE workspace=invitations.workspace AND user_id=?1)
        AND EXISTS (SELECT 1 FROM workspaces w JOIN users u ON u.id=w.owner
            WHERE w.id=invitations.workspace AND w.kind='team' AND u.blocked=0)
        RETURNING workspace`).bind(user.id, hash, at).first();
    if (!joined) {
        const member = await db.prepare(`SELECT 1 FROM invitations i JOIN memberships m ON m.workspace=i.workspace
            WHERE i.hash=? AND i.expires>? AND i.accepted_by IS NULL AND m.user_id=?`).bind(hash, at, user.id).first();
        requireCloud(!member, 409, 'You already belong to this organization.');
        missing(false);
    }
    await db.prepare("INSERT INTO audit_events(workspace,actor,action,target,at) VALUES(?,?,'member.joined',?,?)")
        .bind(joined.workspace, user.id, user.id, at).run();
    return ok({ id: joined.workspace });
}

const projectsOf = (db, wid) => list(db, 'SELECT * FROM projects WHERE workspace=? ORDER BY created_at DESC', wid);
const auditOf = (db, wid) => list(db, 'SELECT actor,action,target,at FROM audit_events WHERE workspace=? ORDER BY id DESC LIMIT 100', wid);
const grantsOf = (db, projectId) => list(db, 'SELECT id,label,scopes,workflow,repository_id,expires,last_used FROM api_grants WHERE project=?', projectId);

export async function workspaceRoutes(context, projectGrant) {
    const { env, request } = context;
    const db = env.DB;
    const at = nowOf(context);
    const { pathname } = new URL(request.url);
    const web = pathname.startsWith('/dashboard/api/');
    const parts = pathname.slice(web ? '/dashboard/api/'.length : '/v1/'.length).split('/');
    const [root, wid, resource, id, item, child, section] = parts;
    const { method } = request;
    const get = method === 'GET';
    const post = method === 'POST';
    const del = method === 'DELETE';
    missing(parts.length <= 7 && parts.every((part) => /^[\w-]{1,128}$/.test(part)));
    const user = projectGrant ?? await principal(context, web);
    if (root === 'covers' && web && get && wid && !resource && !projectGrant) return ok(await coversOf(context, user, wid));
    if (root === 'page' && web && get && wid && !resource && !projectGrant) return ok(await pageOf(context, user, wid));
    if (['source', 'head'].includes(root) && web && get && wid && !id && !projectGrant) return appRoute(context, user, root, wid, resource);
    if (root === 'invitations' && web && post && wid === 'accept') return accept(context, user, await bodyOf(request));
    if (root === 'invitations' && web && post && wid === 'look') return ok(await invitationOf(context, (await bodyOf(request)).token, user));
    missing(root === 'workspaces');
    if (!wid) {
        if (get) {
            if (user.grant) {
                forbidden(user.scopes.includes('usage:read'));
                return ok({ workspaces: [{ id: user.workspace, project: user.project }] });
            }
            const rows = await workspaceList(db, user.id);
            const workspaces = rows.map(({ id, name, kind, role, plan }) => ({ id, name, kind, role, plan, accountType: accountType(kind) }));
            return ok({ workspaces, self: web ? user.id : undefined, admin: web && isOperator(env, user) });
        }
        forbidden(web && post);
        const name = nameOf(await bodyOf(request));
        const created = crypto.randomUUID();
        const result = await db.prepare(`INSERT INTO workspaces SELECT ?1,?2,?3,'team',?4
            WHERE (SELECT count(*) FROM workspaces WHERE owner=?2)<11`).bind(created, user.id, name, new Date(at).toISOString()).run();
        requireCloud(result.meta.changes, 409, 'Organization limit reached.');
        return jsonResponse(201, { id: created });
    }
    const access = await accessOf(context, user, wid, resource === 'projects' && id);
    const { workspace, project, admin, owner } = access;
    const audit = (action, target) => db.prepare('INSERT INTO audit_events(workspace,actor,action,target,at) VALUES(?,?,?,?,?)')
        .bind(wid, user.id, action, target, at);
    if (resource === 'usage' && get && !id) return ok(await usage(context, access));
    if (resource === 'studio' && id && !item && post) {
        forbidden(!user.grant && (web || user.studio || user.kind === 'cli')
            && (!user.studio || user.workspace === wid && workspace.role !== 'viewer'));
        return ok(await studio(context, access, id, await bodyOf(request, 150000)));
    }
    if (resource === 'projects' && item === 'builds') return buildRoutes(context, access, child, section);
    if (resource === 'projects' && item === 'snapshots' && !section) return previewRoutes(context, access, child);
    if (resource === 'projects' && !id && get) {
        return ok({ projects: user.grant ? [await db.prepare('SELECT * FROM projects WHERE id=?').bind(user.project).first()]
            : await projectsOf(db, wid) });
    }
    forbidden(!user.grant);
    if (resource === 'projects' && !id && post) {
        forbidden(admin || workspace.role === 'developer');
        const projectId = randomToken().slice(0, 22);
        const body = await bodyOf(request);
        const [saved] = await db.batch([
            db.prepare('INSERT OR IGNORE INTO projects(id,workspace,name,created_at) SELECT ?1,?2,?3,?4 WHERE (SELECT count(*) FROM projects WHERE workspace=?2)<100')
                .bind(projectId, wid, nameOf(body), at),
            db.prepare("INSERT INTO audit_events(workspace,actor,action,target,at) SELECT ?,?,'project.created',?,? WHERE changes()=1")
                .bind(wid, user.id, projectId, at),
        ]);
        requireCloud(saved.meta?.changes ?? await db.prepare('SELECT 1 FROM projects WHERE id=?').bind(projectId).first(), 409, 'Choose a unique project name or remove a project.');
        return jsonResponse(201, { id: projectId });
    }
    forbidden(web);
    if (resource === 'projects' && project && item === 'app-id' && !child && post) {
        return ok(await chooseAppId(db, access, user, project, await bodyOf(request), at));
    }
    if (resource === 'projects' && project && !item && post) {
        forbidden(admin || workspace.role === 'developer');
        const name = nameOf(await bodyOf(request));
        const renamed = await db.prepare('UPDATE OR IGNORE projects SET name=? WHERE id=?').bind(name, project.id).run();
        requireCloud(renamed.meta.changes, 409, 'Another project here has this name.');
        await audit('project.renamed', project.id).run();
        return ok({ name });
    }
    if (resource === 'personal-snapshots' && get) {
        return ok({ snapshots: await snapshotsOf(db, user.id, at) });
    }
    if (resource === 'members' && get) {
        return ok({ members: await membersOf(db, wid) });
    }
    if (resource === 'members' && id === user.id && del && !owner && workspace.kind === 'team') {
        await browser(context, { fresh: true });
        await db.batch([db.prepare('DELETE FROM memberships WHERE workspace=? AND user_id=?').bind(wid, id), audit('member.left', id)]);
        return ok({ removed: true });
    }
    // An assistant a person connected here, which that person alone disconnects.
    if (resource === 'connections' && id && del && !item) {
        missing(await db.prepare('DELETE FROM studio_connections WHERE id=? AND user_id=? AND workspace=? RETURNING id').bind(id, user.id, wid).first());
        return ok({ removed: true });
    }
    forbidden(admin);
    if (resource === 'invitations' && get) {
        return ok({ invitations: await invitesOf(db, wid, at) });
    }
    if (resource === 'audit' && get) return ok({ events: await auditOf(db, wid) });
    if (resource === 'projects' && item === 'grants' && get) {
        return ok({ grants: await grantsOf(db, project.id) });
    }
    await browser(context, { fresh: true });
    // A delete that finds nothing, as an invitation used meanwhile, answers so and writes no event.
    if (resource === 'invitations' && del && id) {
        missing(await db.prepare('DELETE FROM invitations WHERE workspace=? AND substr(hash,1,24)=? AND accepted_by IS NULL RETURNING hash').bind(wid, id).first());
        await audit('invite.revoked', id).run();
        return ok({ removed: true });
    }
    if (resource === 'invitations' && post && !id) {
        forbidden(workspace.kind === 'team');
        const body = await bodyOf(request);
        const { role } = body;
        forbidden(roles.includes(role) && (role !== 'admin' || owner));
        const to = await inviteeOf(context, body.email);
        const token = randomToken();
        const hash = await hashOf(token);
        const saved = await db.prepare(`INSERT INTO invitations(hash,workspace,role,expires,sent_to,invited_by) SELECT ?1,?2,?3,?4,?7,?8
            WHERE (SELECT count(*) FROM invitations WHERE workspace=?2 AND expires>?5 AND accepted_by IS NULL)<?6
            RETURNING workspace`).bind(hash, wid, role, at + DAY, at, MAX_PENDING_INVITES, to, user.id).first();
        requireCloud(saved, 409, 'You have 100 pending invitations. Revoke an unused link or wait for one to expire.');
        if (to) {
            try {
                await sendInvitation(context, { to, token, team: workspace.name, role, by: user.name });
            } catch {
                await db.prepare('DELETE FROM invitations WHERE hash=?').bind(hash).run();
                throw new CloudError(503, 'Email delivery failed. Please try again later.');
            }
        }
        await audit(to ? 'invite.sent' : 'invite.created', role).run();
        return jsonResponse(201, to ? { sentTo: to } : { token });
    }
    if (resource === 'members' && id && post && !item) {
        forbidden(owner && workspace.kind === 'team');
        const { role } = await bodyOf(request);
        forbidden(roles.includes(role));
        const updated = await db.prepare("UPDATE memberships SET role=? WHERE workspace=? AND user_id=? AND role!='owner' RETURNING role")
            .bind(role, wid, id).first();
        missing(updated);
        await audit('member.role.' + role, id).run();
        return ok(updated);
    }
    if (resource === 'members' && id && del) {
        forbidden(owner && workspace.kind === 'team');
        requireCloud(id !== user.id, 409, 'Owners cannot leave their organization.');
        missing(await db.prepare("DELETE FROM memberships WHERE workspace=? AND user_id=? AND role!='owner' RETURNING user_id").bind(wid, id).first());
        await audit('member.removed', id).run();
        return ok({ removed: true });
    }
    if (resource === 'projects' && item === 'grants') {
        if (post && !child) {
            const result = await createGrant(context, user, project.id, await bodyOf(request));
            await audit('grant.created', result.id).run();
            return jsonResponse(201, result);
        }
        if (del && child) {
            missing(await db.prepare('DELETE FROM api_grants WHERE project=? AND id=? RETURNING id').bind(project.id, child).first());
            await audit('grant.revoked', child).run();
            return ok({ removed: true });
        }
    }
    if (del && project && !item) {
        forbidden(owner);
        await db.batch([db.prepare('DELETE FROM projects WHERE id=?').bind(project.id), audit('project.deleted', project.id)]);
        return ok({ removed: true });
    }
    if (del && !resource && workspace.kind === 'team') {
        forbidden(owner);
        await db.prepare('DELETE FROM workspaces WHERE id=?').bind(wid).run();
        return ok({ removed: true });
    }
    return missing(false);
}

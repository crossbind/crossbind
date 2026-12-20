import { applyBuildLimits, isOperator, list, missing, permissions, workspaceList } from './access.js';
import { nameOf } from './accounts.js';
import { frameUrl } from './app-frame.js';
import { appPage, projectFor } from './app-pages.js';
import { browser, nowOf } from './cloud-http.js';
import { publishOf } from './delivery.js';
import { libraryOf } from './library-page.js';
import { invitesOf, membersOf } from './members.js';
import { apiOrigin } from './origins.js';
import { freePlan, studioUsage } from './plans.js';
import { usage } from './usage.js';
import { activityOf, connectionsOf } from './workspace-settings.js';

// The panel's data: one GET a page, which brings the header's part (who is signed in, their workspaces, what they may do in
// the open one) and the page's own.

// What a project holds says what it is: an app's versions, a library's builds, or nothing yet.
const kindOf = ({ version, build }) => {
    if (version) return 'app';
    return build ? 'library' : 'new';
};

const PROJECTS = `SELECT p.id,p.name,p.created_at,v.version,v.created AS edited,CAST(v.actor AS TEXT) AS actor,COALESCE(u.name,u.login) AS login,
        s.expires AS shared,b.id AS build,b.state,b.created_at AS built,b.duration
    FROM projects p
    LEFT JOIN app_versions v ON v.project=p.id AND v.version=(SELECT max(version) FROM app_versions WHERE project=p.id)
    LEFT JOIN users u ON u.id=v.actor
    LEFT JOIN app_previews s ON s.project=p.id AND s.expires>?2
    LEFT JOIN project_builds b ON b.id=(SELECT id FROM project_builds WHERE project=p.id AND expires>?2 ORDER BY created_at DESC LIMIT 1)
    WHERE p.workspace=?1`;

const summaryOf = (row, user) => ({
    id: row.id,
    name: row.name,
    kind: kindOf(row),
    touched: Math.max(row.created_at, row.edited ?? 0, row.built ?? 0),
    ...(row.version && { version: row.version, edited: row.edited, editor: row.actor === user.id ? 'you' : (row.login === null ? null : nameOf({ id: row.actor, login: row.login })), shared: row.shared }),
    ...(row.build && { build: { id: row.build, state: row.state, at: row.built, duration: row.duration } }),
});

// What runs across every workspace, for an operator alone: to anyone else the page is not there.
async function operationsOf(context, user) {
    missing(isOperator(context.env, user));
    await browser(context, { fresh: true });
    const db = context.env.DB;
    const summary = await db.prepare(`SELECT (SELECT count(*) FROM users) AS accounts,
        (SELECT count(*) FROM projects) AS projects,(SELECT count(*) FROM users WHERE blocked=1) AS blocked,
        (SELECT count(*) FROM project_builds WHERE state='interrupted') AS interrupted`).first();
    const studio = (await db.prepare(`SELECT day,sum(revisions) AS revisions,sum(handoffs) AS handoffs,sum(downloads) AS downloads
        FROM studio_usage GROUP BY day ORDER BY day DESC LIMIT 14`).all()).results;
    return { summary, studio, usage: (await db.prepare('SELECT * FROM build_totals ORDER BY period DESC LIMIT 32').all()).results };
}

const PAGES = new Map([
    ['projects', async (context, { workspace, user }) => {
        const rows = await list(context.env.DB, PROJECTS, workspace.id, nowOf(context));
        return { projects: rows.map((row) => summaryOf(row, user)).toSorted((a, b) => b.touched - a.touched) };
    }],
    ['new', async (context, { workspace }) => ({
        names: (await list(context.env.DB, 'SELECT name FROM projects WHERE workspace=?', workspace.id)).map(({ name }) => name),
        mcp: `${apiOrigin(new URL(context.request.url).origin)}/mcp`,
    })],
    // An app's page holds what its Publish page shows, and a library's what its builds, previews and keys pages show, so
    // that going from one to another reads nothing more.
    ['project', async (context, access, project) => {
        const [app, publish] = await Promise.all([appPage(context, access, project), publishOf(context, access, project)]);
        if (app) return { ...app, publish, project: { id: project.id, name: project.name, version: app.version, kind: 'app' } };
        const library = await libraryOf(context, access, project);
        return { library, project: { id: project.id, name: project.name, version: 0, kind: kindOf({ build: library.builds.length > 0 }) } };
    }],
    ['usage', async (context, access) => {
        const [summary, apps] = await Promise.all([
            usage(context, access), studioUsage(context.env.DB, access.workspace.id, nowOf(context), access.plan),
        ]);
        return { usage: summary, apps };
    }],
    ['members', async (context, { workspace, admin }) => {
        const db = context.env.DB;
        const [members, invitations] = await Promise.all([
            membersOf(db, workspace.id), admin && workspace.kind === 'team' ? invitesOf(db, workspace.id, nowOf(context)) : null,
        ]);
        return { members, invitations };
    }],
    ['settings', async (context, { workspace, user, admin, owner }) => {
        const db = context.env.DB;
        const [connections, events] = await Promise.all([
            connectionsOf(db, user.id, workspace.id, nowOf(context)), admin ? activityOf(db, workspace.id) : null,
        ]);
        return { connections, events, deletable: owner && workspace.kind === 'team' };
    }],
    ['operations', async (context, { user }) => ({ operations: await operationsOf(context, user) })],
    ['shell', async () => ({})],
]);

export async function pageOf(context, user, name) {
    const page = PAGES.get(name);
    missing(page);
    const { env, request } = context;
    const query = new URL(request.url).searchParams;
    // An address names a project, and the project its workspace.
    const [workspaces, project] = await Promise.all([
        workspaceList(env.DB, user.id),
        name === 'project' ? projectFor(env.DB, user.id, query.get('project')) : null,
    ]);
    missing(project || name !== 'project');
    const wanted = project ? project.workspace : query.get('workspace');
    // Never show a different account's usage when a link is stale or membership has ended.
    const strict = project || (name === 'usage' && wanted);
    const workspace = workspaces.find(({ id }) => id === wanted) ?? (strict ? null : workspaces[0]);
    missing(workspace);
    const plan = freePlan(env);
    if (name === 'usage') await applyBuildLimits(context, workspace, plan);
    const access = permissions(workspace, user, null, plan);
    const { id, name: title, kind, role } = workspace;
    return {
        self: { id: user.id, name: user.name },
        operator: isOperator(env, user),
        frame: frameUrl(context),
        workspaces: workspaces.map((one) => ({ id: one.id, name: one.name, kind: one.kind, role: one.role, plan: one.plan })),
        workspace: {
            id, name: title, kind, role, plan: plan.plan,
            can: { write: role !== 'viewer', manage: access.admin, own: access.owner },
        },
        ...await page(context, access, project),
    };
}

import { head, header } from './design.js';
import { generateAuthenticationOptions } from '@simplewebauthn/server';
import { DAY, freePlan } from './plans.js';
import { forbidden, list } from './access.js';
import { hashOf } from './accounts.js';
import { isAppId, suggestAppId } from './app-id.js';
import { bodyOf, browser, nowOf, requireCloud } from './cloud-http.js';
import { jsonResponse, SECURITY_HEADERS } from './http.js';
import { FLOW, issue, verifyPasskey } from './passwordless.js';
import { cloudOrigin } from './origins.js';
import { randomToken, readCookie, SESSION_COOKIE } from './session.js';

const kitOf = (env) => /^[a-f0-9]{64}$/.test(env.ANDROID_KIT) ? env.ANDROID_KIT : null;
const select = "SELECT id,project,version,digest,binding,state,created,expires FROM app_jobs WHERE target='handoff' AND project=?";
const active = "state IN ('pending','reviewed')";

function view(context, job) {
    const { binding, ...rest } = job;
    const destination = JSON.parse(binding);
    const valid = job.expires > nowOf(context) && destination.kit === kitOf(context.env);
    if (job.state !== 'canceled' && !valid) rest.state = 'expired';
    const approvalUrl = ['pending', 'reviewed'].includes(rest.state) ? cloudOrigin(new URL(context.request.url).origin) + '/handoff/' + job.id : undefined;
    return { ...rest, destination, approvalUrl };
}

const APPROVED = "SELECT 1 FROM app_jobs WHERE project=?1 AND target='handoff' AND approved_by IS NOT NULL";

// The ID crossbind made an app before its owners chose one: an app approved then keeps it.
const madeAppId = async (project) => `dev.crossbind.apps.a${(await hashOf(project)).slice(0, 24)}`;

export async function appIdOf(db, project) {
    const row = await db.prepare(`SELECT app_id, EXISTS(${APPROVED}) AS fixed FROM projects WHERE id=?1`).bind(project).first();
    const isFixed = row?.fixed === 1;
    return { appId: row?.app_id ?? (isFixed ? await madeAppId(project) : null), isFixed };
}

// The bundles waiting under another ID end, as they would sign under the old one.
export async function chooseAppId(db, { owner, workspace }, user, project, { appId }, at) {
    forbidden(owner);
    requireCloud(isAppId(appId), 400, 'An app ID is two or more words joined by dots, each starting with a letter, of letters, digits and _.');
    const [chosen] = await db.batch([
        db.prepare(`UPDATE projects SET app_id=?2 WHERE id=?1 AND NOT EXISTS(${APPROVED}) RETURNING id`).bind(project.id, appId),
        db.prepare("INSERT INTO audit_events(workspace,actor,action,target,at) SELECT ?,?,'project.app_id',?,? WHERE changes()=1")
            .bind(workspace.id, user.id, project.id, at),
        db.prepare(`UPDATE app_jobs SET state='canceled',updated=?3 WHERE project=?1 AND target='handoff' AND state='pending'
            AND json_extract(binding,'$.appId')!=?2 AND NOT EXISTS(${APPROVED})`).bind(project.id, appId, at),
    ]);
    requireCloud(chosen.results.length, 409, 'The app ID is fixed: a bundle of this app was approved for signing with it.');
    return { appId };
}

const publishUrl = (context, app) => `${cloudOrigin(new URL(context.request.url).origin)}/p/${app}/publish`;

// The Publish page's part: the app ID and the versions approved for signing.
export async function publishOf(context, { workspace, user }, project) {
    const db = context.env.DB;
    const [{ appId, isFixed }, signed] = await Promise.all([
        appIdOf(db, project.id),
        list(db, "SELECT DISTINCT version FROM app_jobs WHERE project=? AND target='handoff' AND approved_by IS NOT NULL ORDER BY version DESC", project.id),
    ]);
    const owner = workspace.kind === 'personal' ? user.name ?? '' : workspace.name;
    return {
        appId, isFixed, suggested: suggestAppId(owner, project.name), configured: Boolean(kitOf(context.env)), signed: signed.map(({ version }) => version),
    };
}

export async function delivery(context, access, op, data) {
    const { env, env: { DB: db } } = context;
    const { user } = access;
    const { app, version } = data;
    const at = nowOf(context);
    const kit = kitOf(env);
    if (op === 'check_store_setup') return {
        configured: Boolean(kit), appId: (await appIdOf(db, app)).appId, publish: publishUrl(context, app), console: 'https://play.google.com/console/',
        prerequisites: ['Owner chooses the app ID on the Publish page', 'Review the saved revision', 'Owner signs on this device',
            'Upload the AAB in your own Play Console', 'Complete listing and data safety'],
        verifiedByStore: false,
    };
    if (op === 'list_jobs') {
        const { results } = await db.prepare(select + ' ORDER BY created DESC LIMIT 50').bind(app).all();
        return { jobs: results.map((j) => view(context, j)) };
    }
    if (op === 'get_job' || op === 'get_handoff') {
        const job = op === 'get_job' ? await db.prepare(select + ' AND id=?').bind(app, data.job).first()
            : await db.prepare(select + ' AND version=? ORDER BY created DESC,rowid DESC LIMIT 1').bind(app, version).first();
        requireCloud(job, 404, 'Handoff unavailable.');
        return view(context, job);
    }
    requireCloud(op === 'prepare_handoff' && kit, 409, 'Android packaging is unavailable.');
    const { appId } = await appIdOf(db, app);
    requireCloud(appId, 409, `The owner chooses the app's Android app ID on the Publish page first: ${publishUrl(context, app)}`);
    requireCloud(version <= 2100000000);
    const name = await db.prepare('SELECT name FROM projects WHERE id=?').bind(app).first('name');
    requireCloud(/^[\p{L}\p{N} ._-]{1,64}$/u.test(name), 409, 'Choose a simple app name first.');
    const binding = JSON.stringify({ appId, name, version: '1.0.' + version, kit });
    // A saved revision maps to one Android versionCode. A retry can only return
    // the same source and kit. This writes no package, account or signing data.
    const [, , current] = await db.batch([
        db.prepare("UPDATE app_jobs SET state='expired' WHERE target='handoff' AND project=? AND version=? AND " + active
            + ' AND (expires<=? OR json_extract(binding,\'$.kit\')!=?)').bind(app, version, at, kit),
        db.prepare(`INSERT OR IGNORE INTO app_jobs
            (id,project,actor,connection,delegated,platform,version,digest,build_number,binding,target,state,created,updated,expires)
            SELECT ?,project,?,?,?,'android',version,digest,version,?,'handoff','pending',?,?,? FROM app_versions WHERE project=? AND version=?
            AND EXISTS(SELECT 1 FROM projects p WHERE p.id=app_versions.project AND (p.app_id=? OR p.app_id IS NULL))
            AND coalesce((SELECT handoffs FROM studio_usage WHERE workspace=? AND day=?),0)<?`)
            .bind(crypto.randomUUID(), user.id, user.studio ?? null, Number(Boolean(user.studio)), binding, at, at, at + DAY, app, version, appId,
                access.workspace.id, Math.floor(at / DAY), access.plan.studio.handoffs),
        db.prepare(select + ' AND version=? AND ' + active).bind(app, version),
    ]);
    const [job] = current.results;
    if (!job) {
        requireCloud((await appIdOf(db, app)).appId === appId, 409, 'The app ID changed. Review the new ID and try again.');
        const source = await db.prepare('SELECT 1 FROM app_versions WHERE project=? AND version=?').bind(app, version).first();
        requireCloud(source, 404, 'Source revision unavailable.');
        requireCloud(false, 429, 'Daily Android handoff limit reached.');
    }
    return view(context, job);
}

// A browser asks for a font when the first text in it shows. This page asks for every one of them at once, so that none is
// left to ask for while it holds a key.
const loadFonts = 'document.fonts.forEach((face)=>{face.load().catch(()=>{})})';
// The kit offers the new key's backup as a link: the click that made the key saves it too.
const saveBackup = "new MutationObserver((_,watch)=>{const file=document.querySelector('#backup a[download]');if(file){watch.disconnect();file.click()}})"
    + ".observe(document.querySelector('#backup'),{childList:true})";

function review(job) {
    const { appId, version, name, kit } = JSON.parse(job.binding);
    const nonce = randomToken();
    const integrity = btoa(String.fromCharCode(...kit.match(/../g).map((b) => parseInt(b, 16))));
    const label = name.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
    return new Response(`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Android bundle · crossbind Cloud</title>${head(nonce)}
<body class="flow">${header('/')}
<main><h1>${label}</h1><b>${appId}</b><p>Version ${version} · revision ${job.version}</p>
<details><summary>Source and signing tool SHA-256</summary><p><code>${job.digest}</code></p><p><code>${kit}</code></p></details>
<p>Check the app ID and revision. Approval locks the app ID. Your upload key stays on this device. Upload the signed bundle in your own Play Console.</p>
<p>Need a Cloud passkey? <a href="/account" target="_blank" rel="noopener noreferrer">Add one in Account ↗</a></p>
<button id="approve" class="primary" disabled>Approve with passkey</button><p role="status">Loading verified Android tools…</p>
<section hidden id="keys"><h2>Play Store materials</h2>
<div id="artwork"></div><label>Custom square PNG (optional)<input type="file" accept="image/png" id="icon"></label>
<p id="brandStatus"></p><div id="materials"></div>
<h2>Upload key</h2><p id="fingerprint"></p>
<p>First release? Create the key here: its encrypted backup file saves in the same click. Keep its recovery code apart from the file. You need both for every update. Never paste them into chat.</p>
<button id="create">Create key and save backup</button><div id="backup"></div>
<p>For updates, use the same backup as your first release. For a new app, verify your saved backup before signing.</p>
<label>Upload key backup (.p12)<input type="file" id="key" accept=".p12"></label>
<label>Backup recovery code<input id="recovery" autocomplete="off" type="password"></label>
<button id="sign" class="primary">Sign on this device</button><div id="downloads"></div></section>
<p><a href="https://play.google.com/console/" target="_blank" rel="noopener noreferrer">Open your Play Console ↗</a></p>
<p><a href="/p/${job.project}/publish">Back to Publish</a></p></main>
<script nonce="${nonce}">${loadFonts}</script>
<script nonce="${nonce}">${saveBackup}</script>
<script nonce="${nonce}" integrity="sha256-${integrity}" src="/handoff/${job.id}/kit.js"></script>
<script nonce="${nonce}">
const button = document.querySelector('#approve');
const message = document.querySelector('[role=status]');
if (button.disabled) message.textContent = 'Could not verify Android tools. Reload to retry.';
else {
    try {
        const probe = 'crossbind.cloud.check.${job.id}';
        localStorage.setItem(probe, '1');
        localStorage.removeItem(probe);
    } catch {
        button.disabled = true;
        message.textContent = 'Allow site storage and reload before signing. This browser needs to remember the signing certificate.';
    }
    new MutationObserver((_, watch) => {
        if (!document.querySelector('#downloads a[download]')) return;
        watch.disconnect();
        try { localStorage.setItem('crossbind.cloud.signed.${job.project}', '${job.version}'); } catch {}
    }).observe(document.querySelector('#downloads'), { childList: true });
}
</script></body></html>`, { headers: {
        ...SECURITY_HEADERS, 'content-type': 'text/html; charset=utf-8',
        'content-security-policy': `default-src 'none'; script-src 'nonce-${nonce}'; style-src 'self'; font-src 'self'; img-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'`,
    } });
}

export async function handoff(context) {
    const { env, request, env: { DB: db } } = context;
    const url = new URL(request.url);
    const [, id, script] = /^\/handoff\/([a-f0-9-]{36})(\/kit\.js)?$/.exec(url.pathname) || [];
    requireCloud(id, 404);
    const at = nowOf(context);
    const optional = request.method === 'GET' && !script && !request.headers.has('authorization');
    const user = await browser(context, { optional });
    if (!user) return new Response(null, { status: 303, headers: { ...SECURITY_HEADERS, location: '/login?next=handoff-' + id } });
    const job = await db.prepare(`SELECT j.*,w.id AS workspace,w.kind FROM app_jobs j JOIN projects p ON j.project=p.id JOIN workspaces w ON p.workspace=w.id
        WHERE j.id=? AND w.owner=? AND j.target='handoff' AND j.${active} AND j.expires>?
        AND (j.delegated=0 OR j.state='reviewed' OR EXISTS(SELECT 1 FROM studio_connections c WHERE c.id=j.connection AND c.expires>?))`)
        .bind(id, user.id, at, at).first();
    const kit = kitOf(env);
    requireCloud(kit && job && JSON.parse(job.binding).kit === kit, 404, 'Handoff expired or unavailable. Open Apps as the account owner.');
    if (script) {
        const plan = freePlan(env);
        requireCloud(request.method === 'GET', 405);
        requireCloud(!request.headers.has('sec-fetch-site') || request.headers.get('sec-fetch-site') === 'same-origin', 403);
        const granted = await db.prepare(`INSERT INTO studio_usage(workspace,day,downloads) VALUES(?,?,1)
            ON CONFLICT(workspace,day) DO UPDATE SET downloads=downloads+1 WHERE downloads<? RETURNING downloads`)
            .bind(job.workspace, Math.floor(at / DAY), plan.studio.downloads).first();
        requireCloud(granted, 429, 'Daily signing tool download limit reached.');
        const object = await env.SNAPSHOTS.get('android-kits/' + kit + '.js');
        requireCloud(object, 503, 'Tool unavailable.');
        return new Response(object.body, { headers: { ...SECURITY_HEADERS, 'content-type': 'application/javascript', 'cross-origin-resource-policy': 'same-origin' } });
    }
    if (request.method === 'GET') return review(job);
    requireCloud(request.method === 'POST', 405);
    const body = await bodyOf(request, 65536);
    const subject = await hashOf(JSON.stringify([id, job.digest, job.binding, readCookie(request, SESSION_COOKIE)]));
    if (body.start === true) {
        const keys = await db.prepare('SELECT id FROM passkeys WHERE user_id=?').bind(user.id).all();
        requireCloud(keys.results.length, 409, 'Register a passkey in Account first.');
        const options = await generateAuthenticationOptions({ rpID: url.hostname, allowCredentials: keys.results, userVerification: 'required' });
        return issue(context, 'handoff', user.id, subject, options.challenge, 180000, options);
    }
    const row = await db.prepare("DELETE FROM challenges WHERE hash=? AND purpose='handoff' AND user_id=? AND subject=? AND expires>? RETURNING proof")
        .bind(await hashOf(readCookie(request, FLOW) ?? ''), user.id, subject, at).first();
    requireCloud(row && typeof body.credential?.id === 'string', 403);
    await verifyPasskey(db, {
        expectedOrigin: url.origin, expectedRPID: url.hostname, expectedChallenge: row.proof, requireUserVerification: true, response: body.credential,
    }, at, user.id);
    const [approved, , source] = await db.batch([
        db.prepare(`UPDATE app_jobs SET state='reviewed',approved_by=?,updated=? WHERE id=? AND ${active} AND expires>?
            AND EXISTS(SELECT 1 FROM projects p JOIN workspaces w ON p.workspace=w.id WHERE p.id=app_jobs.project AND w.owner=?
                AND (p.app_id IS NULL OR p.app_id=json_extract(app_jobs.binding,'$.appId'))) RETURNING id`)
            .bind(user.id, at, id, at, user.id),
        db.prepare("INSERT INTO audit_events(workspace,actor,action,target,at) SELECT workspace,?,'handoff.reviewed',?,? FROM projects WHERE id=? AND changes()=1")
            .bind(user.id, id, at, job.project),
        db.prepare('SELECT files FROM app_versions WHERE project=? AND version=? AND digest=?').bind(job.project, job.version, job.digest),
    ]);
    requireCloud(approved.results.length && source.results.length, 409);
    return jsonResponse(200, { ...JSON.parse(job.binding), number: job.version, digest: job.digest, files: JSON.parse(source.results[0].files) });
}

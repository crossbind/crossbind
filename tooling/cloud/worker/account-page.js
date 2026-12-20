import { isOperator, workspaceList } from './access.js';
import { head, header, row } from './design.js';
import {
    ACCOUNT_BLOCKED, DEVICE_REF_LENGTH, MAX_ACCOUNT_NAME, accountName, dayWords, nameOf, userKey,
} from './accounts.js';
import {
    backToTheApp, readAppSignIn, startAppSignIn, WAYS_BACK,
} from './app-sign-in.js';
import { typedCode } from './devices.js';
import {
    BodyTooLarge, SECURITY_HEADERS, jsonResponse, log, readLimited,
} from './http.js';
import { signInArt } from './sign-in-art.js';
import { signInCSS } from './sign-in-style.js';
import { SIGN_IN_SCRIPT, tools } from './sign-in-tools.js';
import { LOGOS } from './logos.js';
import {
    returnPage, signedInPage, signInProviders, startLogin,
} from './oauth.js';
import { isReturn } from './returns.js';
import {
    clearCookie, emailReady, noticeCookie, readNotice, readPending, readSignedIn, sessionCookie, signSession, FRESH_MS, NOTICE_COOKIE, PENDING_COOKIE, SESSION_COOKIE, SESSION_TTL_MS,
} from './session.js';
import { deleteAccountWithSnapshots } from './snapshots.js';

// The account's own pages on this API's origin, /login and the device page /device, and the routes under /account/ that
// their forms and script post to. Those take a request from this origin alone, so no other site, crossbind.dev
// included, can change an account or approve a device through them. /app/sign-in starts the crossbind app's sign-in
// (app-sign-in.js), which its page, /login?next=app, finishes.

const MAX_FORM_BYTES = 1024;
const MAX_ENTRY_BYTES = 256;
const NO_DEVICE = 'No device is waiting for this code: check it, or start again on the device.';
const ENTER_CODE = 'Enter the eight letters your device shows.';
const DEVICE_REF = new RegExp(`^[0-9a-f]{${DEVICE_REF_LENGTH}}$`);
// same-origin and not no-referrer: a form's POST from a no-referrer page carries `Origin: null`, which the origin rule
// refuses. Chromium holds a form's POST whose redirect leaves `form-action`: linking goes on to the providers, and
// making an account to the playground, so their origins are listed, and the app's page sends the browser back to the
// app, so its page lists the app's ways back too.
const FORM_TARGETS = Object.freeze(["'self'", 'https://github.com', 'https://appleid.apple.com', 'https://accounts.google.com']);
const pageHeaders = (env, { isApp = false } = {}) => ({
    'content-type': 'text/html; charset=utf-8',
    'content-security-policy': `default-src 'none'; script-src 'self'; style-src 'self'; font-src 'self'; img-src 'self'; connect-src 'self'; form-action ${[...FORM_TARGETS, ...(isApp ? WAYS_BACK : []), URL.parse(env.PLAYGROUND_URL ?? '')?.origin].filter(Boolean).join(' ')}; frame-ancestors 'none'; base-uri 'none'`,
    'referrer-policy': 'same-origin',
    'x-content-type-options': 'nosniff',
    'cache-control': 'no-store',
});

// What the page was sent back with: a sign-in's `#login=<result>`, or what one of its forms did.
const NOTICES = Object.freeze({
    'login=ok': 'Signed in.',
    'login=failed': 'Signing in did not work; try again.',
    'login=cancelled': 'Signing in was cancelled.',
    'login=blocked': ACCOUNT_BLOCKED,
    'signed-out-everywhere': 'Every device and every browser is signed out of the account, this one included.',
    waited: 'That sign-in waited over ten minutes for an answer; sign in again.',
    deleted: 'Your crossbind account is deleted, and every device is signed out of it.',
    named: 'The account’s name is saved.',
});

const PROVIDER_NAMES = Object.freeze({ apple: 'Apple', google: 'Google', github: 'GitHub' });
const IDENTITY_WORDS = Object.freeze({ email: 'email address', apple: 'Apple ID', google: 'Google account', github: 'GitHub account' });
const AN_IDENTITY = Object.freeze({ apple: 'an Apple ID', google: 'a Google account', github: 'a GitHub account' });
const DAY = /^\d{4}-\d{2}-\d{2}$/;
const MAX_NOTICE_NAME = 80;

// The words of a notice that came in its cookie (session.js), which any browser can make up for itself: each is checked
// before it is worded, and a notice that does not check out shows nothing.
const SAID = Object.freeze({
    held: ({ provider, day }) => `This ${IDENTITY_WORDS[provider]} was unlinked from a crossbind account this month: it signs in again from ${dayWords(day)}, and can be linked back to that account now.`,
    'link-linked': ({ provider }) => `The ${IDENTITY_WORDS[provider]} is linked: it signs in to this account too.`,
    'link-already': ({ provider }) => `This ${IDENTITY_WORDS[provider]} already signs in to this account.`,
    'link-has-one': ({ provider, name }) => (provider === 'github' ? `This account already has a GitHub account linked (${name}): unlink it first.` : `This account already has ${AN_IDENTITY[provider]} linked: unlink it first.`),
    'link-taken': ({ provider, name }) => `This ${IDENTITY_WORDS[provider]} already signs in to another crossbind account (${name}). To link it here, sign in with it and delete that account, then link it again.`,
    'link-held': ({ provider, day }) => `This ${IDENTITY_WORDS[provider]} belonged to another crossbind account this month: it can be linked here from ${dayWords(day)}.`,
    'link-blocked': ({ provider }) => `This ${IDENTITY_WORDS[provider]} may not use crossbind cloud.`,
    'link-failed': () => 'Linking did not work; try again.',
    unlinked: ({ provider }) => `The ${IDENTITY_WORDS[provider]} is unlinked: it no longer signs in to this account.`,
    'unlinked-held': ({ provider, day }) => `The ${IDENTITY_WORDS[provider]} is unlinked. As this account has cloud build minutes this month, it signs in to nothing until ${dayWords(day)}, and can be linked back here before then.`,
});
const NEEDS = Object.freeze({
    held: ['day'], 'link-held': ['day'], 'unlinked-held': ['day'], 'link-taken': ['name'],
});

function wordsOf(notice) {
    const word = Object.hasOwn(SAID, notice?.said ?? '') ? SAID[notice.said] : null;
    if (!word || !Object.hasOwn(IDENTITY_WORDS, notice.provider ?? '')) return null;
    const fits = {
        day: DAY.test(notice.day ?? ''),
        name: typeof notice.name === 'string' && notice.name.length <= MAX_NOTICE_NAME,
    };
    if ((NEEDS[notice.said] ?? []).some((field) => !fits[field]) || (notice.name !== undefined && !fits.name)) return null;
    return word(notice);
}

// The pages' one script: the notice the address names, and the device page's steps, whose words it writes as text.
const SCRIPT = `const shown = [...document.querySelectorAll('[data-notice]')].find((notice) => '#' + notice.dataset.notice === location.hash);
if (shown) {
    shown.hidden = false;
    history.replaceState(null, '', location.pathname + location.search);
}

// Signing out takes the edits the panel keeps in this browser (panel/src/drafts.js), as its own menu does.
const self = document.querySelector('[data-self]');
if (self && location.pathname === '/login' && !document.querySelector('.question')) {
    history.replaceState(null, '', '/account' + location.hash);
}
for (const form of document.querySelectorAll('main [action^="/account/logout"], main [action="/account/delete"]')) {
    form.addEventListener('submit', (event) => {
        let storage;
        try { storage = window.localStorage; } catch { return; }
        const drafts = Object.keys(storage).filter((key) => key.startsWith('crossbind.cloud.draft.' + self.dataset.self + '.'));
        if (drafts.length === 0) return;
        if (confirm('Edits you have not saved in ' + (drafts.length === 1 ? 'a project' : drafts.length + ' projects') + ' are deleted from this browser. Go on?')) drafts.forEach((key) => storage.removeItem(key));
        else event.preventDefault();
    });
}

const entry = document.getElementById('device-code');
if (entry) {
    const asked = document.getElementById('device-asked');
    const said = document.getElementById('device-said');
    const decisions = [...asked.querySelectorAll('button')];
    let code = '';
    const say = (words) => {
        said.textContent = words;
        said.hidden = false;
    };
    const ago = (time) => {
        const minutes = Math.max(0, Math.round((Date.now() - Date.parse(time)) / 60000));
        return minutes === 0 ? 'just now' : minutes === 1 ? 'a minute ago' : minutes + ' minutes ago';
    };
    const countryName = (region) => {
        try {
            return new Intl.DisplayNames(['en'], { type: 'region' }).of(region);
        } catch {
            return region;
        }
    };
    // A request whose cookie no longer counts, or is too old to approve, reloads the page, which then offers to sign in.
    const send = async (path, body) => {
        const answer = await fetch(path, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
        const read = await answer.json().catch(() => ({}));
        if (answer.status === 401 || read.confirm) {
            location.reload();
            return null;
        }
        if (!answer.ok) say(read.error || 'That did not work; try again.');
        return answer.ok ? read : null;
    };
    entry.addEventListener('submit', async (event) => {
        event.preventDefault();
        said.hidden = true;
        asked.hidden = true;
        code = entry.elements.user_code.value;
        const found = await send('/account/device/lookup', { user_code: code });
        if (!found) return;
        document.getElementById('device-words').textContent = 'The ' + found.label + ' asked ' + ago(found.asked)
            + (found.country ? ', from ' + countryName(found.country) : '') + ', to sign in as ' + found.account + '.';
        decisions.forEach((button) => { button.disabled = false; });
        asked.hidden = false;
    });
    // The code approved or denied is the one looked up, whatever the field holds since.
    decisions.forEach((button) => button.addEventListener('click', async () => {
        decisions.forEach((each) => { each.disabled = true; });
        const approve = button.value === 'approve';
        const done = await send('/account/device/approve', { user_code: code, approve });
        if (!done) return;
        asked.hidden = true;
        entry.hidden = true;
        say(approve ? 'Type ' + done.match + ' on your device. It gets one try.' : 'Denied. That code no longer works.');
    }));
}
`;

const STYLE = `
.question{padding:4px 22px 20px;background:var(--band);border:1px solid var(--border);border-radius:14px;margin:20px 0}
.question h2{border:0;margin:0;padding-top:18px}
.question form{margin:10px 0}
.devices,.sign-ins{list-style:none;padding:0;margin:14px 0}
.devices li,.sign-ins li{display:flex;flex-wrap:wrap;gap:4px 12px;align-items:center;padding:12px 0;border-top:1px solid var(--border)}
.when{font-size:13px;color:var(--textMuted)}
.flow :is(.devices,.sign-ins) form{margin:0 0 0 auto}
.devices button,.sign-ins button{min-height:36px;padding:0 14px}
.device-code{display:flex;flex-wrap:wrap;align-items:center;gap:10px}
.flow .device-code label{flex-basis:100%;margin:0}
.device-code input{flex:1 1 10rem;text-transform:uppercase;letter-spacing:.12em;font-family:var(--mono)}
.providers{display:grid;grid-template-columns:minmax(0,1fr);gap:12px;margin:0}
.flow .providers form{margin:0}
.compact>p{font-size:15px}
[data-auth]{display:grid;gap:10px}
[data-auth] button,[data-auth] input{width:100%}
.flow [data-auth] form,.flow [data-auth] label{margin:0}
[data-auth] form{display:grid;gap:12px}
[data-auth] [role=status]{margin:0}
[data-auth] [role=status]:empty{display:none}
.not-you{margin-top:28px}
.not-you button{min-height:0;padding:0;border-color:transparent;background:none;color:var(--textDim);font-weight:500}
.not-you button:hover{border-color:transparent;background:none;color:var(--text);text-decoration:underline;text-underline-offset:3px}
[data-auth] .quiet{justify-self:center;width:auto;margin-top:4px;border-color:transparent;background:none;color:var(--textDim);font-weight:500}
[data-auth] .quiet:hover{border-color:transparent;color:var(--text);text-decoration:underline;text-underline-offset:3px}
.signin{position:relative;display:block;width:100%;height:44px;padding:0 48px;border:1px solid #747775;border-radius:10px;background:#fff;color:#1f1f1f;font:500 16px/42px var(--sans);text-align:center;white-space:nowrap;text-decoration:none;cursor:pointer;transition:box-shadow .15s}
.signin:hover{box-shadow:0 0 0 1px #747775}
.signin .logo{position:absolute;top:11px;left:13px;width:20px;height:20px}
.signin.apple{overflow:hidden;border:0;color:#000;line-height:44px}
.signin.apple::after{content:'';position:absolute;inset:0;border:1px solid #000;border-radius:inherit;pointer-events:none}
.signin.apple:hover{box-shadow:0 0 0 1px #000}
.signin.apple .logo{top:0;left:4px;width:auto;height:44px}
[data-theme=dark] .signin{color:#fff;background:#000;border-color:#545965}
html:not([data-theme=dark]) .signin.apple .on-black,[data-theme=dark] .signin.apple .on-white{display:none}
[data-theme=dark] .signin.apple::after{border-color:#545965}
[data-theme=dark] .signin.apple:hover{box-shadow:0 0 0 1px var(--textMuted)}
.compact h1{text-wrap:balance}
${signInCSS}
#account-navigation{display:contents}
.flow .top form,.flow .top p{margin:0}
.flow .top summary{font-weight:400}
.flow .top .account summary{font-weight:600}
.flow .top .menu-panel form button{margin:0}
#account-navigation dialog h2{margin:0;padding:0;border:0}
#account-navigation dialog form,#account-navigation dialog label{margin:0}
.wide .personal{margin:18px 0 22px}
.wide .personal a{flex:0 1 auto}
.flow main.wide{width:auto;margin:0;padding:44px var(--content-x) 96px}
.wide h1{margin-bottom:6px}
.wide .lead{margin:0 0 30px;font-size:14px}
.wide .row{display:grid;grid-template-columns:minmax(0,330px) minmax(0,1fr);gap:20px 56px;align-items:start;padding:28px 0;border-top:1px solid var(--border)}
.wide .row h2{margin:0;padding:0;border:0}
.wide .row p{margin:6px 0 0;font-size:14px}
.wide .row>div+div{display:grid;gap:14px;justify-items:start;min-width:0}
.wide .row>div+div>:is(ul,p){justify-self:stretch;margin:0}
.wide .row>div+div>:is(form,label,.line){margin:0;width:100%;max-width:420px}
.wide .row li:first-child{border-top:0;padding-top:0}
.wide [data-auth]{display:block}
.wide [data-auth] button{width:auto;justify-self:start}
.wide [data-auth] [role=status]:not(:empty){margin:0 0 20px}
.wide .line{display:flex;flex-wrap:wrap;gap:10px}
.wide .line form{margin:0}
.wide .line>button+button{margin-left:0}
.wide .line input{flex:1 1 200px;width:auto}
.passkeys{list-style:none;padding:0;margin:0}
.passkeys li{display:flex;align-items:center;gap:12px;padding:12px 0;border-top:1px solid var(--border)}
.passkeys button{min-height:36px;padding:0 14px;margin-left:auto}
@media(max-width:760px){.wide .row{grid-template-columns:minmax(0,1fr);padding:24px 0}
.flow main.wide{padding-top:28px}
.wide .personal{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.22fr)}
.wide .personal a{white-space:normal;text-align:center;padding-inline:6px}
.wide .row button{min-height:44px}}
`;
const NAV = '<nav aria-label="Account"><a href="/">Projects</a><a href="/usage">Usage</a><a href="/members">Members</a><a href="/settings">Settings</a></nav>';

const escape = (text) => String(text).replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`);
const day = (time) => time.slice(0, 10);

function device({
    ref, label, createdAt, lastUsedAt,
}) {
    return `<li><span>${escape(label)}</span> <span class="when">signed in ${escape(day(createdAt))}, last used ${escape(day(lastUsedAt))}</span>
<form method="post" action="/account/tokens/revoke"><input type="hidden" name="ref" value="${escape(ref)}"><button type="submit">Sign out</button></form></li>`;
}

// The ways into the account, each with Unlink unless it is the last, and Link for each provider set up that it lacks.
function signInsPart(env, providers, login) {
    const linked = providers.map((provider) => {
        const what = provider === 'github' ? `GitHub account <strong>${escape(login)}</strong>` : IDENTITY_WORDS[provider];
        const unlink = providers.length > 1
            ? ` <form method="post" action="/account/unlink"><input type="hidden" name="provider" value="${provider}"><button type="submit">Unlink</button></form>` : '';
        return `<li><span>${what}</span>${unlink}</li>`;
    });
    const links = signInProviders(env).filter((provider) => !providers.includes(provider))
        .map((provider) => `<form method="post" action="/account/link/${provider}"><button type="submit">Link ${AN_IDENTITY[provider]}</button></form>`);
    return row('Sign-ins', 'Use any linked account to sign in. Keep at least one sign-in method.',
        `<ul class="sign-ins">\n${linked.join('\n')}\n</ul>${links.length === 0 ? '' : `\n${links.join('\n')}`}`);
}

// The name the account goes by in its teams: the one its person sets, else the one it had, which the field shows.
function namePart(user, login, ownName) {
    const had = nameOf({ id: user.id, login });
    return row('Name', `Your display name on your personal account and in every organization. Leave blank to use ${escape(had)}.`,
        `<form method="post" action="/account/name"><div class="line"><input name="name" value="${escape(ownName ?? '')}" placeholder="${escape(had)}" maxlength="${MAX_ACCOUNT_NAME}" autocomplete="name" aria-label="Name">
<button type="submit">Save</button></div></form>`);
}

function signedInPart(env, {
    user, devices, providers, login, ownName, methods,
}) {
    const list = devices.length === 0 ? '<p>No device is signed in.</p>' : `<ul class="devices">\n${devices.map(device).join('\n')}\n</ul>`;
    return `<p class="lead" data-self="${user.id}">Signed in as <strong>${escape(user.name)}</strong>.</p>
${namePart(user, login, ownName)}
${signInsPart(env, providers, login)}${methods}
${row('Devices', 'Computers and apps signed in with crossbind login.', list)}
${row('Sign out', 'End this browser session or sign out on all devices.', `<div class="line">
<form method="post" action="/account/logout"><button type="submit">Sign out</button></form>
<form method="post" action="/account/logout-everywhere"><button type="submit">Sign out everywhere</button></form></div>`)}
${row('Delete account', 'Deletes the account and signs out every device and browser at once. <a href="https://crossbind.dev/privacy/#delete">What stays after it</a>.',
        `<form method="post" action="/account/delete"><label><input type="checkbox" name="confirm" value="yes" required> Delete my crossbind account</label>
<button type="submit">Delete account</button></form>`)}`;
}

// Each provider's sign-in button, in oauth.js's order. On the crossbind app's page they are forms, which no other page
// can post (RFC 8252 8.6); elsewhere links, whose `next` names where the sign-in returns: the account's page, the device
// page or the playground.
function signInButton(provider, { next = 'account', isApp = false }) {
    const inside = `${LOGOS[provider] ?? ''}<span>Continue with ${PROVIDER_NAMES[provider]}</span>`;
    if (isApp) return `<form method="post" action="/account/login/${provider}"><button type="submit" class="signin ${provider}">${inside}</button></form>`;
    return `<a class="signin ${provider}" href="/account/login/${provider}${next === 'account' ? '' : `?next=${next}`}">${inside}</a>`;
}

const signInButtons = (providers, options = {}) => (providers.length === 0
    ? (emailReady(options.env ?? {}) ? '' : '<p>Signing in is not set up.</p>')
    : `<div class="providers">\n${providers.map((provider) => signInButton(provider, options)).join('\n')}\n</div>`);

// A first sign-in's question (oauth.js): no account is made until its person says so. Signed out, the other answers are
// to sign in with another provider, which comes back here; signed in, it is to link the identity to this account.
function questionPart(env, pending, { signedIn, isApp = false, next = 'account' }) {
    const identity = IDENTITY_WORDS[pending.provider];
    const providers = signInProviders(env);
    const others = providers.filter((provider) => provider !== pending.provider);
    // Linking needs the account page first. With just one provider, offer to retry that provider.
    const retry = !isApp && !others.length && providers.length === 1;
    const alternatives = retry ? signInButtons(providers, { next })
        : others.length ? `<p>Sign in to your existing account to link this ${identity}.</p>${signInButtons(others, { isApp })}` : '';
    const answers = signedIn
        ? ['<form method="post" action="/account/link-pending"><button type="submit">Link it to this account</button></form>',
            '<form method="post" action="/account/new"><button type="submit">Make a new account with it</button></form>']
        : ['<form method="post" action="/account/new"><button type="submit">Make a new account</button></form>',
            alternatives];
    answers.push(`<form method="post" action="/account/cancel-pending"><button type="submit">${signedIn ? 'Cancel' : 'Back to sign in'}</button></form>`);
    return `<section class="question">
${signedIn ? `<h2>Link this ${identity}?</h2>` : ''}
<p>No crossbind account signs in with this ${identity} yet.</p>
${answers.join('\n')}
</section>`;
}

function optionsOf(methods, buttons) {
    return `<div class="sign-options">
${methods}
${buttons && methods ? '<div class="sign-divider">or</div>' : ''}
${buttons}
</div>`;
}

const signInOptions = (env, next, methods) => optionsOf(methods, signInButtons(signInProviders(env), { next, env, isApp: next === 'app' }));

// The crossbind app's page (app-sign-in.js): signed in, Continue as the account, or sign in with another; signed out,
// sign in. A first sign-in's question comes first, as on the account's page. Without the app's sign-in in this browser,
// as after its half hour, it says to start again.
function appPart(env, { asked, user, pending, methods }) {
    if (!asked) return '<p>This sign-in has ended. Start it again in the crossbind app.</p>';
    const question = pending ? questionPart(env, pending, { signedIn: Boolean(user), isApp: true }) : '';
    const providers = signInOptions(env, 'app', methods);
    if (!user) return question || `<p>Sign in to use crossbind cloud in the crossbind app.</p>\n${providers}`;
    return `${question}
<p>Signed in as <strong>${escape(user.name)}</strong>.</p>
<form method="post" action="/account/app/continue"><button type="submit" class="primary">Continue as ${escape(user.name)}</button></form>
<h2>Use another account</h2>
${providers}`;
}

// The device page's part while signed in: the code typed, then what asked with Approve and Deny, then the number or the
// denial, which the script shows. A form posted, never a link, so that no code reaches an address.
function deviceSignedInPart(user) {
    return `<p data-self="${user.id}">Signed in as <strong>${escape(user.name)}</strong>.</p>
<form method="post" id="device-code" class="device-code">
<label for="user-code">Enter the code your device shows</label>
<input id="user-code" name="user_code" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="32" required>
<button type="submit" class="primary">Continue</button>
</form>
<section id="device-asked" class="question" hidden>
<p id="device-words"></p>
<p>Approve only a code you started yourself, on a device in front of you.</p>
<button type="button" value="approve" class="primary">Approve</button> <button type="button" value="deny">Deny</button>
</section>
<p id="device-said" class="notice" role="status" hidden></p>
<form method="post" action="/account/logout" class="not-you"><input type="hidden" name="next" value="device"><button type="submit">Not you? Sign out</button></form>`;
}

// The panel's real header on signed-in pages. The server keeps native form submission, even without JavaScript.
export async function accountNavigation({ env, request }, user, current) {
    const menu = header('/', NAV);
    const tabs = current === 'consent' ? '' : `<nav class="sections personal" aria-label="Personal settings">
<a href="/account"${current === 'account' ? ' aria-current="page"' : ''}>Profile &amp; security</a>
<a href="/connect"${current === 'assistants' ? ' aria-current="page"' : ''}>Connected assistants</a></nav>`;
    if (!env.PANEL || !env.DB) return { menu, tabs };
    const [manifest, rows] = await Promise.all([
        env.PANEL.fetch(new Request(new URL('/manifest.json', request.url))),
        workspaceList(env.DB, user.id),
    ]);
    if (!manifest.ok || !rows.length) return { menu, tabs };
    const entry = (await manifest.json())['index.html'];
    const assets = entry.css.map((path) => `<link rel="stylesheet" href="/${escape(path)}">`).join('')
        + `<script type="module" src="/${escape(entry.file)}"></script>`;
    const shell = {
        self: { id: user.id, name: user.name }, operator: isOperator(env, user),
        workspaces: rows.map(({ id, name, kind, role, plan }) => ({ id, name, kind, role, plan })),
    };
    return { assets, tabs, menu: `<div id="account-navigation" data-page="${current}" data-shell="${escape(JSON.stringify(shell))}">${menu}</div>` };
}

export function frame({ title, main, said, compact = false, wide = false, navigation, entry = false, heading = title }) {
    const shown = Object.entries(NOTICES).map(([key, words]) => `<p class="notice" data-notice="${key}" hidden>${escape(words)}</p>`);
    if (said) shown.unshift(`<p class="notice" role="status">${escape(said)}</p>`);
    return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${/crossbind/.test(title) ? title : `${title} · crossbind Cloud`}</title>
${head()}
${navigation?.assets ?? ''}
<link rel="stylesheet" href="/account.css">
<script src="/account.js" defer></script>
</head>
<body class="flow">
${navigation?.menu ?? header('/')}
${entry ? '<div class="sign-layout">' : ''}
<main${compact ? ' class="compact"' : wide ? ' class="wide"' : ''}>
<h1>${navigation?.tabs ? 'Account' : heading}</h1>
${navigation?.tabs ?? ''}
${shown.join('\n')}
${main}
</main>
${entry ? signInArt + '</div>' : ''}
</body>
</html>
`;
}

function page(env, {
    user, devices, providers, login, ownName, said, next, pending, methods, navigation,
}) {
    return frame({
        title: user ? 'Account' : 'Sign in to crossbind Cloud',
        heading: user ? 'Account' : pending ? 'Create an account?' : 'Sign in to Cloud',
        compact: !user, entry: !user,
        wide: Boolean(user), navigation,
        said,
        main: `${pending ? questionPart(env, pending, { signedIn: Boolean(user), next }) : ''}
${user ? signedInPart(env, {
        user, devices, providers, login, ownName, methods,
    }) : pending ? '' : signInOptions(env, next, methods)}`,
    });
}

const asset = (body, type) => new Response(body, { headers: { ...SECURITY_HEADERS, 'content-type': type } });

function redirectAfterPost(location, cookies = []) {
    const headers = new Headers({ location, 'cache-control': 'no-store' });
    cookies.forEach((cookie) => headers.append('set-cookie', cookie));
    return new Response(null, { status: 303, headers });
}

const seeOther = (request, path, cookies) => redirectAfterPost(`${new URL(request.url).origin}${path}`, cookies);

async function readForm(request) {
    try {
        return { form: new URLSearchParams(await readLimited(request, MAX_FORM_BYTES)) };
    } catch (error) {
        if (error instanceof BodyTooLarge) return { error: jsonResponse(413, { error: `The body is over ${MAX_FORM_BYTES} bytes.` }) };
        throw error;
    }
}

const signedInUser = async ({ request, env, deps }) => (await readSignedIn(request, env.SESSION_SECRET, deps.accounts, (deps.now ?? Date.now)())).user;

// Where a sign-in started on the page returns: a name returns.js knows, never an address the request gives.
const nextOf = (request) => {
    const next = new URL(request.url).searchParams.get('next');
    return isReturn(next) ? next : 'account';
};

// A notice that came in its cookie is shown once: the page that shows it clears it.
async function loginPage({ request, env, deps }) {
    const now = (deps.now ?? Date.now)();
    const { user, standing } = await readSignedIn(request, env.SESSION_SECRET, deps.accounts, now);
    if (!user && new URL(request.url).pathname === '/account') return seeOther(request, '/login');
    const waiting = await readPending(request, env.SESSION_SECRET, now);
    const pending = waiting && Object.hasOwn(IDENTITY_WORDS, waiting.provider) ? waiting : null;
    const notice = readNotice(request);
    const said = wordsOf(notice);
    const next = nextOf(request);
    const headers = new Headers(pageHeaders(env, { isApp: next === 'app' }));
    if (notice) headers.append('set-cookie', clearCookie(NOTICE_COOKIE));
    if (next === 'app') {
        const asked = readAppSignIn(request);
        const methods = asked && !pending ? await tools(env, next, escape) : '';
        const main = appPart(env, { asked, user, pending, methods });
        return new Response(frame({
            title: 'Sign in to the crossbind app', heading: asked && !user && pending ? 'Create an account?' : undefined,
            said, main, compact: !user, entry: asked && !user,
        }), { headers });
    }
    const [devices, providers, navigation] = user ? await Promise.all([
        deps.accounts.devices(user.id), deps.accounts.providersOf(user.id), accountNavigation({ env, request, deps }, user, 'account'),
    ]) : [[], [], undefined];
    return new Response(page(env, {
        user, devices, providers, login: standing?.login, ownName: standing?.ownName, said, next, pending, navigation,
        methods: pending ? '' : await tools(env, next, escape, user, providers),
    }), { headers });
}

// A navigation, which carries no Origin: it changes nothing but this browser's state cookie. The crossbind app's
// sign-in starts from its page's form alone (RFC 8252 8.6): a navigation could start one that a provider answers at
// once, and so send an app a code without a tap on the page.
const signInRoute = (provider) => ({ request, env }) => (nextOf(request) === 'app'
    ? jsonResponse(400, { error: 'The crossbind app signs in from its own page.' })
    : startLogin(request, env, { provider, next: nextOf(request) }));

// Another site's request, crossbind.dev's included, and one with no Origin or `Origin: null`, gets 403.
const fromThePage = (route) => (context) => {
    const { request } = context;
    if (request.headers.get('origin') !== new URL(request.url).origin) return jsonResponse(403, { error: 'This is accepted from the account\'s page only.' });
    return route(context);
};

// A form of a page left open once its cookie stopped counting comes back to the page, which then offers to sign in.
const signedIn = (route, page = '/login') => async (context) => {
    const user = await signedInUser(context);
    return user ? route(context, user) : seeOther(context.request, page);
};

// What changes how the account signs in, or deletes it, takes a sign-in of the last 15 minutes: a cookie that is older,
// as one a stolen browser holds, is sent to sign in again.
const freshlySignedIn = (route) => async (context) => {
    const { request, env, deps } = context;
    const now = (deps.now ?? Date.now)();
    const { session, user } = await readSignedIn(request, env.SESSION_SECRET, deps.accounts, now);
    if (!user) return seeOther(request, '/login');
    return now - session.madeAt <= FRESH_MS ? route(context, user) : seeOther(request, '/account/confirm');
};

// What needs a sign-in of the last 15 minutes, by where its confirmation returns, and where that is.
const CONFIRMS = Object.freeze({
    account: { what: 'Changing how you sign in, or deleting the account, needs', then: 'then do it once more', page: '/login' },
    device: { what: 'Approving a device needs', then: 'and the device page comes back', page: '/device' },
    connect: { what: 'Connecting ChatGPT needs', then: 'and its question comes back', page: '/connect/consent' },
});

// Where an older sign-in is sent: the account's own ways in, each of which signs in afresh and returns to the page that
// sent it. The email form is offered to an account that has an address alone.
async function confirmPage({ request, env, deps }) {
    const now = (deps.now ?? Date.now)();
    const { session, user } = await readSignedIn(request, env.SESSION_SECRET, deps.accounts, now);
    const next = Object.hasOwn(CONFIRMS, nextOf(request)) ? nextOf(request) : 'account';
    if (!user) return seeOther(request, '/login');
    if (now - session.madeAt <= FRESH_MS) return seeOther(request, CONFIRMS[next].page);
    const providers = await deps.accounts.providersOf(user.id);
    const buttons = signInButtons(signInProviders(env).filter((provider) => providers.includes(provider)), { env, next });
    const methods = await tools(env, next, escape, null, providers.includes('email') ? [] : ['email']);
    const main = `<p>${CONFIRMS[next].what} a sign-in within the last 15 minutes. Sign in again as <strong>${escape(user.name)}</strong>, ${CONFIRMS[next].then}.</p>
${optionsOf(methods, buttons)}
<p><a href="/account">Back to the account</a></p>`;
    return new Response(frame({ title: 'Confirm it’s you', main, compact: true }), { headers: pageHeaders(env) });
}

const APP_PAGE = '/login?next=app';

// The app's page's form of each provider, while this browser holds the app's sign-in; a page left open past its half
// hour comes back to say so.
const appSignInRoute = (provider) => ({ request, env }) => (readAppSignIn(request)
    ? startLogin(request, env, { provider, next: 'app' })
    : seeOther(request, APP_PAGE));

// "Continue as": the account this browser is signed in to goes back to the app.
async function continueRoute({ request, deps }, user) {
    const back = await backToTheApp(request, deps.appCodes, user.id);
    return back ? redirectAfterPost(back.location, back.cookies) : seeOther(request, APP_PAGE);
}

// A request of the device page's script whose cookie no longer counts: the script then reloads the page, which offers
// to sign in.
// The device page's steps, of a sign-in of the last 15 minutes, as its page is: an older one is to confirm it first.
const freshlySignedInScript = (route) => async (context) => {
    const { request, env, deps } = context;
    const now = (deps.now ?? Date.now)();
    const { session, user } = await readSignedIn(request, env.SESSION_SECRET, deps.accounts, now);
    if (!user) return jsonResponse(401, { error: 'Sign in to approve a device.' });
    if (now - session.madeAt > FRESH_MS) {
        return jsonResponse(403, { confirm: true, error: 'Confirm it’s you: approving a device needs a sign-in within the last 15 minutes.' });
    }
    return route(context, user);
};

// Signs this browser out, and from the device page comes back to it: a name of the two, never an address.
async function logoutRoute({ request }) {
    const { form, error } = await readForm(request);
    if (error) return error;
    return seeOther(request, form.get('next') === 'device' ? '/device' : '/login', [clearCookie(SESSION_COOKIE)]);
}

// The device page (worker/devices.js): signed out, a sign-in of each provider that comes back to it; signed in, the code
// to enter. It takes no code from its address, and the sign-in it offers is a device's own (RFC 8628 5.4).
async function devicePage({ request, env, deps }) {
    const now = (deps.now ?? Date.now)();
    const { session, user } = await readSignedIn(request, env.SESSION_SECRET, deps.accounts, now);
    if (user && now - session.madeAt > FRESH_MS) return seeOther(request, '/account/confirm?next=device');
    const main = user ? deviceSignedInPart(user) : `<p>Sign in to approve a device.</p>\n${signInOptions(env, 'device', await tools(env, 'device', escape))}`;
    return new Response(frame({ title: 'Approve a device', main, compact: !user, entry: !user }), { headers: pageHeaders(env) });
}

// A code entered on the device page, to look up or to approve: ten a minute for an account and for a network, which
// bounds guessing at codes (RFC 8628 5.1), then a body of its code in any case, dashes and spaces aside.
async function readEntry({ request, deps, network }, user) {
    const counted = await Promise.all([userKey(user.id), network].map((key) => deps.limits.code.limit({ key })));
    if (counted.some((each) => !each.success)) return { error: jsonResponse(429, { error: 'Too many codes entered; try again in a minute.' }) };
    let entry;
    try {
        entry = JSON.parse(await readLimited(request, MAX_ENTRY_BYTES));
    } catch (error) {
        if (!(error instanceof BodyTooLarge || error instanceof SyntaxError)) throw error;
    }
    const code = typedCode(entry?.user_code);
    return code ? { entry, code } : { error: jsonResponse(400, { error: ENTER_CODE }) };
}

async function lookupRoute(context, user) {
    const { code, error } = await readEntry(context, user);
    if (error) return error;
    const waiting = await context.deps.devices.waiting(code);
    if (!waiting) return jsonResponse(404, { error: NO_DEVICE });
    return jsonResponse(200, {
        client: waiting.client, label: waiting.label, country: waiting.country, asked: waiting.createdAt, account: user.name,
    });
}

// Approved, the code waits for the device to give the number, which this answer alone carries; denied, it ends.
async function approveRoute(context, user) {
    const { entry, code, error } = await readEntry(context, user);
    if (error) return error;
    if (typeof entry.approve !== 'boolean') return jsonResponse(400, { error: 'Approve or deny the code on the device page.' });
    const { devices } = context.deps;
    if (!entry.approve) {
        if (!(await devices.deny(code))) return jsonResponse(404, { error: NO_DEVICE });
        log({ event: 'device-denied', who: userKey(user.id) });
        return jsonResponse(200, { denied: true });
    }
    const approved = await devices.approve(code, user.id);
    if (!approved) return jsonResponse(404, { error: NO_DEVICE });
    log({ event: 'device-approved', who: userKey(user.id) });
    return jsonResponse(200, { match: approved.match, label: approved.label });
}

async function revokeRoute({ request, deps }, user) {
    const { form, error } = await readForm(request);
    if (error) return error;
    const ref = form.get('ref') ?? '';
    if (!DEVICE_REF.test(ref)) return jsonResponse(400, { error: 'Sign out a device from the list on the account\'s page.' });
    const kind = await deps.accounts.revokeDevice(user.id, ref);
    if (kind) log({ event: 'token-revoked', who: userKey(user.id), all: false });
    // A crossbind app signed out may have read the snapshots' keys: they change (worker/snapshots.js rekey).
    if (kind === 'app') await deps.snapshots.rekey(user.id);
    return seeOther(request, '/login');
}

async function nameRoute({ request, deps }, user) {
    const { form, error } = await readForm(request);
    if (error) return error;
    const name = accountName(form.get('name') ?? '');
    if (name === undefined) return jsonResponse(400, { error: `A name has at most ${MAX_ACCOUNT_NAME} characters, and no control characters.` });
    await deps.accounts.rename(user.id, name);
    return seeOther(request, '/login#named');
}

async function everywhereRoute({ request, deps }, user) {
    await deps.accounts.signOutEverywhere(user.id);
    await deps.snapshots.rekey(user.id);
    log({ event: 'token-revoked', who: userKey(user.id), all: true });
    return seeOther(request, '/login#signed-out-everywhere', [clearCookie(SESSION_COOKIE)]);
}

async function deleteRoute({ request, deps }, user) {
    const { form, error } = await readForm(request);
    if (error) return error;
    if (form.get('confirm') !== 'yes') return jsonResponse(400, { error: 'Tick the box to delete the account.' });
    const conflict = await deleteAccountWithSnapshots(deps, user.id);
    if (conflict) return conflict;
    log({ event: 'account-deleted', who: userKey(user.id) });
    return seeOther(request, '/login#deleted', [clearCookie(SESSION_COOKIE)]);
}

// Dismiss only the pending identity. The original destination stays with this sign-in.
async function cancelPendingRoute({ request, env, deps }) {
    const pending = await readPending(request, env.SESSION_SECRET, (deps.now ?? Date.now)());
    return redirectAfterPost(returnPage(new URL(request.url).origin, pending?.next ?? 'account'), [clearCookie(PENDING_COOKIE)]);
}

// "Make a new account": the identity a first sign-in confirmed, from its sealed cookie, gets an account of its own
// and signs in, or signs in to the one it has by now; then where that sign-in was to return, the crossbind app among
// them.
async function newAccountRoute({ request, env, deps }) {
    const now = (deps.now ?? Date.now)();
    const pending = await readPending(request, env.SESSION_SECRET, now);
    if (!pending) return seeOther(request, '/login#waited');
    const { origin } = new URL(request.url);
    const page = returnPage(origin, pending.next);
    const cleared = clearCookie(PENDING_COOKIE);
    const { user, freeFrom } = await deps.accounts.signIn(pending);
    if (freeFrom) return redirectAfterPost(page, [cleared, noticeCookie({ said: 'held', provider: pending.provider, day: freeFrom })]);
    if (user.blocked) {
        log({ event: 'blocked-sign-in', who: userKey(user.id) });
        return redirectAfterPost(`${page}#login=blocked`, [cleared]);
    }
    const session = sessionCookie(SESSION_COOKIE, await signSession({ id: user.id, name: nameOf(user) }, env.SESSION_SECRET, now), SESSION_TTL_MS / 1000);
    const back = pending.next === 'app' ? await backToTheApp(request, deps.appCodes, user.id) : null;
    if (back) return redirectAfterPost(back.location, [cleared, session, ...back.cookies]);
    return redirectAfterPost(`${signedInPage(origin, pending.next, env)}#login=ok`, [cleared, session]);
}

// Linking starts as a sign-in does, with a navigation the Worker sends to the provider, from the page's form: the state,
// Apple's nonce and the verifier of GitHub's or Google's stay in this browser's HttpOnly cookie, so no script holds what the callback
// compares, and the purpose names the account the callback links to.
const linkRoute = (provider) => ({ request, env }, user) => startLogin(request, env, { provider, next: 'account', purpose: `link:${user.id}` });

const UNLINK_REFUSED = 'Unlink a sign-in from the list on the account\'s page.';

async function unlinkRoute({ request, deps }, user) {
    const { form, error } = await readForm(request);
    if (error) return error;
    const provider = form.get('provider') ?? '';
    const { outcome, freeFrom } = await deps.accounts.unlink(user.id, provider);
    if (outcome === 'last') return jsonResponse(409, { error: 'This is the only way into your account: link another first, or delete the account.' });
    if (outcome === 'none') return jsonResponse(400, { error: UNLINK_REFUSED });
    log({ event: 'identity-unlinked', who: userKey(user.id), provider });
    return seeOther(request, '/login', [noticeCookie({ said: outcome === 'held' ? 'unlinked-held' : 'unlinked', provider, day: freeFrom })]);
}

// "Link it to this account": the identity a first sign-in confirmed in this browser, from its sealed cookie. Linked, a
// sign-in for the crossbind app goes back to it.
async function linkPendingRoute({ request, env, deps }, user) {
    const pending = await readPending(request, env.SESSION_SECRET, (deps.now ?? Date.now)());
    if (!pending) return seeOther(request, '/login#waited');
    const { outcome, name, freeFrom } = await deps.accounts.link(user.id, pending);
    if (outcome === 'linked') log({ event: 'identity-linked', who: userKey(user.id), provider: pending.provider });
    const isLinked = outcome === 'linked' || outcome === 'already';
    const back = isLinked && pending.next === 'app' ? await backToTheApp(request, deps.appCodes, user.id) : null;
    if (back) return redirectAfterPost(back.location, [clearCookie(PENDING_COOKIE), ...back.cookies]);
    const cookies = [noticeCookie({
        said: `link-${outcome}`, provider: pending.provider, name, day: freeFrom,
    })];
    if (isLinked) cookies.push(clearCookie(PENDING_COOKIE));
    return seeOther(request, pending.next === 'app' ? APP_PAGE : '/login', cookies);
}

const ROUTES = Object.freeze({
    'GET /login': loginPage,
    'GET /account': loginPage,
    'GET /device': devicePage,
    'GET /account/confirm': confirmPage,
    'GET /account.css': () => asset(STYLE, 'text/css; charset=utf-8'),
    'GET /account.js': () => asset(SCRIPT + '\n;' + SIGN_IN_SCRIPT, 'text/javascript; charset=utf-8'),
    'GET /account/login/github': signInRoute('github'),
    'GET /account/login/apple': signInRoute('apple'),
    'GET /account/login/google': signInRoute('google'),
    'GET /app/sign-in': startAppSignIn,
    'POST /account/login/apple': fromThePage(appSignInRoute('apple')),
    'POST /account/login/google': fromThePage(appSignInRoute('google')),
    'POST /account/login/github': fromThePage(appSignInRoute('github')),
    'POST /account/app/continue': fromThePage(signedIn(continueRoute, APP_PAGE)),
    'POST /account/logout': fromThePage(logoutRoute),
    'POST /account/device/lookup': fromThePage(freshlySignedInScript(lookupRoute)),
    'POST /account/device/approve': fromThePage(freshlySignedInScript(approveRoute)),
    'POST /account/tokens/revoke': fromThePage(signedIn(revokeRoute)),
    'POST /account/name': fromThePage(signedIn(nameRoute)),
    'POST /account/logout-everywhere': fromThePage(signedIn(everywhereRoute)),
    'POST /account/delete': fromThePage(freshlySignedIn(deleteRoute)),
    'POST /account/new': fromThePage(newAccountRoute),
    'POST /account/cancel-pending': fromThePage(cancelPendingRoute),
    'POST /account/link/github': fromThePage(freshlySignedIn(linkRoute('github'))),
    'POST /account/link/apple': fromThePage(freshlySignedIn(linkRoute('apple'))),
    'POST /account/link/google': fromThePage(freshlySignedIn(linkRoute('google'))),
    'POST /account/link-pending': fromThePage(freshlySignedIn(linkPendingRoute)),
    'POST /account/unlink': fromThePage(freshlySignedIn(unlinkRoute)),
});

export const isAccountPath = (pathname) => ['/login', '/account', '/device', '/account.css', '/account.js', '/app/sign-in'].includes(pathname) || pathname.startsWith('/account/');

// context: the request, env and deps of worker/api.js.
export function handleAccountPage(context) {
    const route = ROUTES[`${context.request.method} ${new URL(context.request.url).pathname}`];
    return route ? route(context) : jsonResponse(404, { error: 'Not found.' });
}

import { spawn, spawnSync } from 'node:child_process';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { defaultRouteAddress } from '@crossbind/extension-app/src/utils/previewAddress.js';
import {
    ACCOUNTS, LOOPBACK_RETURN, newId, sessionAnswer, standInCloud, standInSource,
} from '../../e2e/app-projects/e2e/cloud.mjs';
import { linkOf as linkFor } from './links.mjs';
import { CLOUD_PORT, RUN_PORT, SNAPSHOTS_PORT } from './test-build.mjs';

// The run's side of the account, Projects and Settings (e2e/account.js is the page's): crossbind cloud stood in for on
// this machine, as the projects fixture's run stands in for it (e2e/app-projects/e2e/cloud.mjs); crossbind app preview
// of e2e/app-preview as the dev session the app opens, its page sweeping the app's own functions; sessions of the run's
// own, which a row stops at or opens, and a snapshot whose page asks for a file of its own every half second; and the
// run's endpoint, which the flow asks over the device's loopback for what the stand-in answers next, a link handed as
// the system hands one, Back, and the preview menu's Close preview.

const APP = resolve(import.meta.dirname, '..');
const FIXTURE = join(resolve(APP, '..'), 'e2e', 'app-preview');
const START_MS = 300000;
// How long the app is left in the background before a link brings it back.
const AWAY_MS = 2000;
const LOAD_MS = 180000;
const POLL_MS = 200;
const SETTLE_MS = 1000;
const LISTED = /Projects lists it in the crossbind app on every device signed in as made-up-e2e/;
const REMAINING = 18;
const EDIT = "// an edit of the run's";
const BUILD_LOG = "native/native.cpp:4:31: error: expected ';' after return statement\n    return \"Hi, \" + name + \"!\"\n                              ^\n1 error generated.";
const LAST = "That was today's last compile (100 a day).";
const CLIPBOARD_TEXT = 'crossbind e2e: a project wrote this';
// A snapshot's page that asks for a file of its own every half second, so that its proxy hears its host refuse it once
// the snapshot is gone.
const POLLING_PAGE = '<!doctype html><meta charset="utf-8"><title>e2e snapshot</title><p>e2e snapshot</p>'
    + "<script>setInterval(() => fetch('/poll.txt', { cache: 'no-store' }).catch(() => {}), 500);</script>";
const PLAIN_PAGE = '<!doctype html><meta charset="utf-8"><title>e2e plain project</title><p>e2e plain project</p>';
// What a function of the app's a project reaches answers options it does not take, as e2e/app-projects/e2e/run.mjs holds
// it: the design's 6.1 in its first version. Every other the app registers refuses the project in the host's words.
const OPEN = {
    'dialog.message': (answer) => answer === 'Error: crossbind: a message dialog takes a message',
    'clipboard.writeText': (answer) => answer === 'Error: crossbind: clipboard.writeText takes a string',
    'shell.openExternal': (answer) => answer.startsWith('Error: crossbind: openExternal opens http, https and mailto addresses alone'),
};
const OPEN_ON_A_PHONE = { 'clipboard.readText': (answer) => answer === `answered ${JSON.stringify(CLIPBOARD_TEXT)}` };
const ABSENT = (name) => `Error: crossbind: an app has no function ${name}`;
const SOURCE = /\.(c|cc|cpp|h|hpp|m|mm)$/;
const NAMED = /"([a-z][a-z0-9-]*\.[a-z][A-Za-z0-9]*)"/g;
const REGISTERED = /(?:\.|->)function\(\s*([^,]+?)\s*,/g;

const sleep = (ms) => new Promise((done) => { setTimeout(done, ms); });
async function until(test, ms, what) {
    const deadline = Date.now() + ms;
    while (!test()) {
        if (Date.now() > deadline) throw new Error(`${what} did not come in ${ms / 1000} s`);
        await sleep(POLL_MS);
    }
}
function endTree(child) {
    if (child.exitCode !== null || child.signalCode !== null) return;
    if (process.platform === 'win32') spawnSync('taskkill', ['/pid', String(child.pid), '/T', '/F']);
    else child.kill('SIGTERM');
}

// The files below a folder, a package's own packages left unopened.
const filesBelow = (folder, under = '') => readdirSync(join(folder, under))
    .filter((name) => name !== 'node_modules')
    .flatMap((name) => {
        const file = join(under, name);
        return statSync(join(folder, file), { throwIfNoEntry: false })?.isDirectory() ? filesBelow(folder, file) : [file];
    });

// Every function the app may register, as the names its sources write: those of the host and of crossbind's own
// extensions, and those of each extension its config lists, as the projects fixture's run reads them for its own set.
// A registration whose name is neither a literal nor a plain name, which this reading would miss, stops the run.
export function functionNames(config) {
    const host = dirname(createRequire(join(APP, 'package.json')).resolve('@crossbind/extension-app/package.json'));
    const fromHost = createRequire(join(host, 'package.json'));
    const own = Object.keys(JSON.parse(readFileSync(join(host, 'package.json'), 'utf8')).dependencies ?? {})
        .filter((name) => name.startsWith('@crossbind/extension-'))
        .map((name) => dirname(fromHost.resolve(`${name}/crossbind.extension.js`)));
    const names = new Set();
    for (const folder of [join(host, 'cpp'), ...own, ...config.extensions.map((extension) => extension.root)]) {
        for (const file of filesBelow(folder)) {
            if (!SOURCE.test(file)) continue;
            const text = readFileSync(join(folder, file), 'utf8');
            for (const [, name] of text.matchAll(NAMED)) names.add(name);
            for (const [, argument] of text.matchAll(REGISTERED)) {
                if (!/^("[^"]*"|[A-Za-z_]\w*)$/.test(argument)) throw new Error(`${join(folder, file)} registers a function named ${argument}, which the run does not read`);
            }
        }
    }
    return [...names].sort();
}

// What the sweep found: each name the app has, answered as 6.1 says or refused by the host for the role; each it has not.
export function sweepProblems(names, answers, isPhone) {
    const open = { ...OPEN, ...(isPhone ? OPEN_ON_A_PHONE : {}) };
    const problems = [];
    const counted = { refused: 0, open: 0, absent: [] };
    for (const name of names) {
        const answer = answers?.[name];
        if (answer === ABSENT(name)) {
            if (Object.hasOwn(open, name)) problems.push(`the app has no ${name}, which a project's page reaches`);
            counted.absent.push(name);
        } else if (Object.hasOwn(open, name)) {
            if (!open[name](answer ?? '')) problems.push(`a project's page called ${name} and got ${answer}`);
            counted.open += 1;
        } else {
            if (!answer?.startsWith(`Error: crossbind: a page of the role project does not reach ${name}, which pages of the role`)) problems.push(`a project's page called ${name} and got ${answer}`);
            counted.refused += 1;
        }
    }
    return { problems, counted };
}

// The lines a child writes, and a wait for the first that matches from a line on.
function lineStream() {
    const lines = [];
    let partial = '';
    const take = (chunk) => {
        const parts = `${partial}${chunk}`.split(/\r?\n/);
        partial = parts.pop();
        lines.push(...parts);
    };
    const waitFor = async (pattern, ms, what, from = 0) => {
        await until(() => lines.slice(from).some((line) => pattern.test(line)), ms, what);
        return lines.slice(from).find((line) => pattern.test(line));
    };
    return { lines, take, waitFor };
}

const json = (answer, status, body) => answer.writeHead(status, { 'content-type': 'application/json' }).end(JSON.stringify(body));

// The sample `function`'s module, as the playground compiler answers a compile of it, from the app's own files.
function moduleOf() {
    const folder = join(APP, 'public', 'samples', 'function');
    return {
        ok: true,
        js: readFileSync(join(folder, 'sample.js'), 'utf8'),
        wasm: readFileSync(join(folder, 'sample.wasm')).toString('base64'),
        imports: JSON.parse(readFileSync(join(folder, 'imports.json'), 'utf8')),
        log: '',
    };
}

// crossbind app preview of e2e/app-preview, the dev session the app opens, its page told the names to sweep.
function previewOf(cloud, names, isPhone, terminal) {
    const cli = join(dirname(createRequire(join(FIXTURE, 'package.json')).resolve('crossbind/package.json')), 'src', 'cli.js');
    const { FORCE_COLOR, ...env } = process.env;
    const swept = JSON.stringify({ sweep: names, text: isPhone ? CLIPBOARD_TEXT : null });
    const preview = spawn(process.execPath, [cli, 'app', 'preview'], {
        cwd: FIXTURE, env: { ...env, ...cloud.env, NO_COLOR: '1', CROSSBIND_E2E_APP_RUN: swept },
    });
    preview.stdout.on('data', terminal.take);
    preview.stderr.on('data', terminal.take);
    return preview;
}

// `app`: what the run does to the app as its user or its system would: handLink(url), coldLink(url), back(isLeaving),
// pressClose(), touch(words) on Android, away() on a phone, fail(problem), and isPhone, isAndroid and canPressMenu. `routes`: the run's own answers to the flow.
// A build without Projects opens no session: the account's sessions are the cloud's, which its deletion takes, and no
// crossbind app preview runs.
export async function standIn({
    config, app, routes: own = {}, hasProjects,
}) {
    const address = await defaultRouteAddress();
    if (!address) throw new Error('this machine has no address on a network, at which a device reaches a dev server');
    const cloud = await standInCloud({ apiPort: CLOUD_PORT, snapshotsPort: SNAPSHOTS_PORT });
    const sources = [];
    const terminal = lineStream();
    const names = hasProjects ? functionNames(config) : [];
    const preview = hasProjects ? previewOf(cloud, names, app.isPhone, terminal) : null;
    if (preview) await terminal.waitFor(LISTED, START_MS, "crossbind app preview's session on the account's list");
    const dev = [...cloud.sessions.values()].find((session) => session.source === 'dev' && session.project.name === 'crossbind-e2e-app-preview');
    if (preview && !dev) throw new Error('crossbind app preview listed no session of crossbind-e2e-app-preview');

    // A session of the account's list whose source, of the run's own, answers the check as `answer` gives it.
    async function listed(name, answer, files = {}, fields = {}) {
        const session = cloud.list(ACCOUNTS.main, {
            source: 'dev', addresses: [], project: { id: newId(), name }, ...fields,
        });
        const source = await standInSource(address, { key: session.key, answer: (challenge) => answer(session, challenge), files });
        session.addresses = [source.address];
        sources.push(source);
        return { session, source };
    }
    const asPreview = (overrides = {}, fields = {}) => (session, challenge) => sessionAnswer({
        key: session.key,
        protocol: 1,
        challenge,
        session: {
            protocol: overrides.protocol ?? 1, project: { name: session.project.name }, account: ACCOUNTS.main, session: session.id, ...fields,
        },
        ...overrides,
    });
    const plain = await listed('e2e plain project', asPreview(), { '/index.html': PLAIN_PAGE });
    const failing = {
        other: await listed('e2e other account', asPreview({}, { account: ACCOUNTS.other })),
        older: await listed('e2e older crossbind', asPreview({ protocol: 0 }, { update: 'pnpm up crossbind' })),
        newer: await listed('e2e newer crossbind', asPreview(), {}, { protocol: 2 }),
        none: await listed('e2e no preview', () => null),
    };
    const snapshot = cloud.snapshot(ACCOUNTS.main, { id: newId(), name: 'e2e snapshot' }, { 'index.html': POLLING_PAGE, 'poll.txt': 'polled' });

    // How a compile is answered: the module, a build that failed, the day's last; or none, the network off. One held
    // waits for the next answer the flow asks for.
    let release = null;
    let lastProject = null;
    const moduleAnswer = () => ({ status: 200, body: { ...moduleOf(), remaining: REMAINING } });
    const failedAnswer = () => ({ status: 200, body: { ok: false, reason: 'compile', log: BUILD_LOG, remaining: REMAINING - 1 } });
    const lastAnswer = () => ({ status: 429, body: { error: LAST, reason: 'quota', login: false } });
    const answerOf = (as) => {
        if (as === 'failed') return failedAnswer;
        if (as === 'last') return lastAnswer;
        return moduleAnswer;
    };
    function answerCompiles({ as, isHeld }) {
        cloud.unreachable('POST /playground/compile', as === 'unreachable');
        const answered = answerOf(as);
        const before = release;
        const held = isHeld ? new Promise((done) => { release = done; }) : null;
        if (!isHeld) release = null;
        cloud.answerCompiles((project) => {
            lastProject = project;
            return held ? held.then(answered) : answered();
        });
        before?.();
    }

    const linkOf = (session) => linkFor(session, { isAndroid: app.isAndroid, newId });
    // What the flow armed for a page that goes: once the page came, the run hands a link, raises or removes a snapshot,
    // or presses Close preview in the preview's own menu.
    function arm({ session, then }) {
        const from = { terminal: terminal.lines.length, calls: cloud.calls.length, asked: plain.source.asked.length };
        const pages = [`GET /${session}/`, `GET /${session}/index.html`];
        const isPage = (call) => pages.some((page) => call === page || call.startsWith(`${page}?`));
        const pageAsked = () => cloud.calls.slice(from.calls).some((call) => call.host === 'snapshots' && isPage(call.call));
        const done = async () => {
            if (then === 'link') {
                await terminal.waitFor(/PREVIEW sweep /, LOAD_MS, "the dev session's page's sweep", from.terminal);
                await app.handLink(linkOf(snapshot.id));
            } else if (then === 'raise') {
                await until(pageAsked, LOAD_MS, "the snapshot's page");
                cloud.raise(session);
                await app.handLink(linkOf(dev.id));
            } else if (then === 'remove') {
                await until(pageAsked, LOAD_MS, "the snapshot's page");
                cloud.remove(session);
            } else if (then === 'close') {
                await until(() => plain.source.asked.slice(from.asked).some(({ path }) => path === '/' || path === '/index.html'), LOAD_MS, "the plain project's page");
                await sleep(SETTLE_MS);
                await app.pressClose();
            }
        };
        done().catch((error) => app.fail(`what the run armed, ${then}: ${error.message}`));
    }

    const callsOf = (call) => cloud.calls.filter((each) => each.host === 'api' && each.call === call).length;
    const routes = {
        ...own,
        sessions: () => ({
            ...(dev ? { dev: { id: dev.id, name: dev.project.name, on: dev.addresses[0] } } : {}),
            snapshot: { id: snapshot.id, name: snapshot.project.name },
            plain: { id: plain.session.id, name: plain.session.project.name },
            failing: Object.fromEntries(Object.entries(failing).map(([key, { session }]) => [key, session.project.name])),
            canPressMenu: app.canPressMenu,
            isAndroid: app.isAndroid,
            isPhone: app.isPhone,
        }),
        approve: ({ account, isEnded = false }) => cloud.approve(ACCOUNTS[account], { isEnded }),
        // The run as the system's browser, where no sheet of iOS or macOS shows the sign-in's page (e2e/account.js,
        // browseByRun): it opens the page, which the stand-in sends back to the app at once where the run approved an
        // account, and hands the app the address it goes back to as the system would, a link of the app's scheme, or a
        // request to the app's loopback, whose page it reads; a page that waits, as one no account is approved for, it
        // leaves open.
        browse: async ({ page }) => {
            // The stand-in's own sign-in page alone, fetched from the stand-in's address: a page that asks the run by its
            // endpoint names no other address the run fetches.
            const asked = URL.parse(page);
            if (asked?.origin !== new URL(cloud.env.CROSSBIND_CLOUD_URL).origin || asked.pathname !== '/app/sign-in') {
                throw new Error(`the page to browse is no sign-in page of the stand-in: ${page}`);
            }
            const opened = await fetch(`${cloud.env.CROSSBIND_CLOUD_URL}/app/sign-in${asked.search}`, { redirect: 'manual' });
            const back = opened.headers.get('location');
            if (!back) return { waits: opened.status === 200 };
            if (!back.startsWith('http:')) {
                await app.handLink(back);
                return { handed: true };
            }
            const returned = await fetch(back);
            return { status: returned.status, text: await returned.text() };
        },
        // Whether the way back of the last sign-in's page still takes a request: the app's loopback on Windows and
        // Linux, which closes as its sign-in ends; null where the way back is the app's scheme.
        wayBack: async () => {
            const asked = cloud.calls.findLast((each) => each.host === 'api' && each.call.startsWith('GET /app/sign-in?'));
            const back = asked ? new URL(asked.call.slice('GET '.length), 'http://cloud').searchParams.get('redirect_uri') : null;
            if (!LOOPBACK_RETURN.test(back ?? '')) return { answers: null };
            return { answers: await fetch(back).then(() => true, () => false) };
        },
        calls: ({ call }) => ({ count: callsOf(call) }),
        unreachable: ({ call, isUnreachable = true }) => cloud.unreachable(call, isUnreachable),
        compiles: answerCompiles,
        compiled: () => ({ edited: Boolean(lastProject?.files?.['native/native.cpp']?.includes(EDIT)) }),
        revoke: () => cloud.revokeApps(),
        link: ({ session }) => app.handLink(linkOf(session)),
        // The app sent to the background, then a link handed, which brings it back to the front.
        linkWhileAway: async ({ session }) => {
            const url = linkOf(session);
            await app.away();
            await sleep(AWAY_MS);
            await app.handLink(url);
        },
        coldLink: ({ session }) => app.coldLink(linkOf(session)),
        arm,
        back: ({ leaves = false }) => app.back(leaves),
        touch: ({ words }) => app.touch(words),
        asked: () => Object.fromEntries([['plain', plain], ...Object.entries(failing)].map(([key, { source }]) => [key, source.asked.map(({ path }) => path)])),
        // The preview's own session, which its CLI renews every five minutes with a token the stand-in keeps, is listed
        // again where a renewal came after the deletion; every other session of the account is gone.
        accountGone: () => {
            const deletion = cloud.calls.findLast((each) => each.host === 'api' && each.call === 'DELETE /v1/account');
            const isRenewed = Boolean(deletion && dev) && cloud.calls.some((each) => each.host === 'api' && each.at > deletion.at && each.call === `PUT /v1/sessions/${dev.id}`);
            const left = [...cloud.sessions.values()].filter((session) => session.account.id === ACCOUNTS.main.id && !(isRenewed && session.id === dev.id));
            return { sessions: left.length, deleted: callsOf('DELETE /v1/account'), renewed: isRenewed };
        },
    };
    const endpoint = createServer((asked, answer) => {
        const chunks = [];
        asked.on('data', (chunk) => chunks.push(chunk));
        asked.on('end', async () => {
            answer.setHeader('access-control-allow-origin', '*');
            const route = routes[new URL(asked.url, 'http://run').pathname.slice(1)];
            if (!route) return json(answer, 404, { error: `the run has no ${asked.url}` });
            try {
                return json(answer, 200, (await route(JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}'))) ?? {});
            } catch (error) {
                return json(answer, 500, { error: error.message });
            }
        });
    });
    await new Promise((done, fail) => {
        endpoint.once('error', fail);
        endpoint.listen(RUN_PORT, '127.0.0.1', done);
    });

    return {
        terminal,
        names,
        secrets: () => cloud.secrets(),
        close() {
            if (preview) endTree(preview);
            endpoint.close();
            cloud.close();
            sources.forEach((source) => source.close());
        },
    };
}

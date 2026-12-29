// The core's side of seeing a page as it is made: the page at an address, and an output opened on it, which opens anew as the
// project's native code changes. It names no tool, no output and no platform.
import fs from 'node:fs';
import net from 'node:net';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { prepare as select } from '../config/commands.js';
import { services } from '../publish/services.js';
import { groupsOf, measure } from '../publish/distribution.js';
import { planFor } from '../publish/plan.js';
import { stop } from '../publish/terminal.js';
import { nativeSourceDirs, nativeSourceStamp } from '../utils/nativeSourceStamp.js';
import { projectOf } from '../config/loadConfig.js';
import { askedOf, buildPage, start, toolOf, assertPage, pageAsked } from './build.js';
import { endsWithCommand, heard, running } from './session.js';
import startPageServer from './server.js';
import watchEdits from './watchEdits.js';
import isInside from '../integration/isInside.js';

const FIRST_PORT = 5173;
const PORTS_TRIED = 100;
const POLL_MS = 100;
const SETTLE_MS = 100;

// A server at localhost is at either loopback, so both have to be free of others, and either may answer. A machine without IPv6
// has the one.
const LOCALHOST = 'localhost';
const LOOPBACKS = ['127.0.0.1', '::1'];
const EVERY_ADDRESS = ['0.0.0.0', '::'];
const addressesOf = (host) => (host === LOCALHOST ? LOOPBACKS : [host]);
const takes = (host, port) => new Promise((resolve) => {
    const server = net.createServer();
    server.once('error', ({ code }) => resolve(host === '::1' && ['EADDRNOTAVAIL', 'EAFNOSUPPORT'].includes(code)));
    server.listen({ host, port, exclusive: true }, () => server.close(() => resolve(true)));
});
const isFree = async (host, port) => (await Promise.all(addressesOf(host).map((one) => takes(one, port)))).every(Boolean);
// The page is opened by the name its server was given: a dev server turns away a page of another name.
const urlOf = (host, port) => `http://${EVERY_ADDRESS.includes(host) ? LOCALHOST : host.includes(':') ? `[${host}]` : host}:${port}/`;
async function portOf(host, asked) {
    // 0 is any free one, as for a page that something of the caller's stands in front of.
    if (Number(asked) === 0) return new Promise((resolve, reject) => {
        const server = net.createServer();
        server.once('error', reject);
        server.listen(0, addressesOf(host)[0], () => {
            const { port } = server.address();
            server.close(() => resolve(port));
        });
    });
    if (asked !== undefined) return (await isFree(host, Number(asked))) ? Number(asked) : stop(`port ${asked} is taken: name another one, or end what holds it.`);
    for (let port = FIRST_PORT; port < FIRST_PORT + PORTS_TRIED; port += 1) if (await isFree(host, port)) return port;
    return stop(`no port from ${FIRST_PORT} to ${FIRST_PORT + PORTS_TRIED - 1} is free.`);
}

const listens = (host, port) => new Promise((resolve) => {
    const socket = net.connect({ host, port }, () => { socket.destroy(); resolve(true); });
    socket.once('error', () => resolve(false));
});
const answers = async (host, port) => (await Promise.all(addressesOf(host).map((one) => listens(one, port)))).some(Boolean);
const wait = (ms) => new Promise((resolve) => { setTimeout(resolve, ms); });

const report = (error) => console.error(error.message);

// The page at an address, as its sources are edited. The tool's own dev server serves it, and hears of edits itself. For a tool
// without one the core serves the page, and make() makes it anew: the page before it stays where the new one fails.
export async function servePage(context, asked, { port: named, host = LOCALHOST, words = [] } = {}) {
    const { paths, project, config } = context;
    if (named !== undefined && (!Number.isInteger(Number(named)) || Number(named) < 0 || Number(named) > 65535)) stop('invalid port ' + named);
    const tool = toolOf(project, projectOf(config).config.page, asked.output);
    const port = await portOf(host, named);
    const url = urlOf(host, port);
    if (tool.serve) {
        const record = `${paths.build}/page/${asked.name}-served.json`;
        fs.mkdirSync(path.dirname(record), { recursive: true });
        fs.rmSync(record, { force: true });
        const server = start(project, [...tool.serve({ project, port, host }), ...words], { env: askedOf(context, tool, asked, record) });
        let code = null;
        server.ended.then((ended) => { code = ended; }, (error) => { code = error; });
        while (code === null && !(await answers(host, port))) await wait(POLL_MS);
        // Some tools listen before loading their config. Wait for an HTTP response in that case,
        // so the plugin has had a chance to report the path, including on the first request.
        if (code === null && !fs.existsSync(record)) {
            await fetch(url, { method: 'HEAD', redirect: 'manual', signal: AbortSignal.timeout(10000) }).catch(() => {});
        }
        running();
        if (code instanceof Error) throw code;
        if (code !== null) stop(`${tool.name} ended with ${server.child.signalCode ?? code} before it served the page.`);
        const { at = '/' } = fs.existsSync(record) ? JSON.parse(fs.readFileSync(record, 'utf8')) : {};
        return { url: new URL(at, url).href, isOwn: false, ended: server.ended, close: server.close, make: async () => {}, reload() {}, ignored: [] };
    }
    const server = await startPageServer({ port, host: addressesOf(host)[0] });
    // The page that is served stays whole until another is: the next is made in the folder that is not served.
    let at = 1;
    const ignored = [];
    return {
        url, isOwn: true, ended: new Promise(() => {}), close: () => server.close(), reload: server.reload, ignored,
        async make() {
            const next = 1 - at;
            await server.serve(await buildPage(context, { ...asked, name: `${asked.name}-served-${next}`, words, onWritten: (dir) => ignored.includes(dir) || ignored.push(dir) }));
            at = next;
        },
    };
}

// Runs a round for each batch of edits, one at a time, and one more for what was edited meanwhile. close() ends them: the round that
// runs goes no further than the step it is at, and says nothing of it.
function roundsOf({ config, paths, project }, round, ignored, onConfigError) {
    // Project callbacks, including those imported by the config, stay loaded for the whole session.
    // The tool builds the page in a separate process. Its errors and compiler diagnostics can be retried.
    const generated = [paths.cli, paths.build, paths.output, paths.cache].filter(Boolean);
    const fromConfig = error => typeof error?.stack === 'string' && error.stack.split('\n').slice(1).some(frame => {
        const location = frame.match(/^\s*at (?:async )?(?:.*? \()?((?:file:\/\/|[a-zA-Z]:[\\/]|\/).+):\d+:\d+\)?$/)?.[1];
        if (!location) return false;
        let file = location;
        if (location.startsWith('file:')) {
            try { file = fileURLToPath(location); } catch { return false; }
        }
        return isInside(project.root, file) && !path.relative(project.root, file).split(path.sep).includes('node_modules')
            && !generated.some(dir => isInside(dir, file));
    });
    const native = nativeSourceDirs(config);
    let running = null;
    // A tool may write files before its first build reports the output folder. Keep the paths
    // until we know which writes were generated and which edits still need a build.
    const pending = new Set();
    const isSource = file => !ignored.some(dir => isInside(dir, file));
    const isEdited = () => [...pending].some(isSource);
    let isClosed = false;
    const isOver = async () => { await heard(); return isClosed; };
    const step = async (work) => {
        const made = await work;
        if (await isOver()) throw new Error('crossbind: the rounds are closed');
        return made;
    };
    const run = () => {
        if (isClosed || running) return running;
        running = round(step, isEdited).catch(async (error) => {
            if (await isOver()) return;
            report(error);
            if (fromConfig(error)) await onConfigError(1);
        }).finally(() => {
            running = null;
            const again = isEdited();
            pending.clear();
            if (again) run();
        });
        return running;
    };
    const watching = watchEdits({
        project: project.root, native, settleMs: SETTLE_MS,
        ignored: [paths.output, paths.build, paths.cache].filter(Boolean),
        onEdits(files) {
            if (running) files.forEach(file => pending.add(file));
            else if (files.some(isSource)) run();
        },
    });
    return { run, close() { isClosed = true; watching.close(); } };
}

// A page at an address for whoever asks, kept as its sources are edited.
export async function page(context, asked, options) {
    const served = await servePage(context, { ...asked, name: 'page' }, options);
    const rounds = served.isOwn ? roundsOf(context, async (step) => { await step(served.make()); served.reload(); }, served.ignored, code => close(code)) : null;
    let finish = null;
    const closed = new Promise((resolve) => { finish = resolve; });
    const close = async (code = 0) => { rounds?.close(); await served.close(); finish(code); };
    const session = endsWithCommand({ url: served.url, ended: Promise.race([served.ended, closed]), close });
    await rounds?.run();
    return session;
}

// An output opened on the project's page, in debug, for one machine. What fails to build is said, and leaves what runs: the next
// edit builds again. It ends with what it opened, or with the page's server. Without a form it opens on the project's folder that
// the output writes, and no file is made. What it opened may take the edits of other files itself: update() says false of one it
// is to be opened anew for.
export async function dev(context, { output: name, platform, arch, form, port, host, words = [], work, prepare, open }) {
    const told = (given) => {
        const missing = Object.entries(given).find(([, value]) => !value);
        if (missing) stop(`dev is told no ${missing[0]}: it opens one file of one output, made for one machine.`);
    };
    told({ output: name, platform, arch, open });
    const { config, project, build, system } = context;
    const given = { output: [name], platform: [platform], arch: [arch], buildType: ['debug'] };
    const jobs = await select(config, given, { building: true });
    const [group] = groupsOf(jobs);
    if (!group) stop(`${name} is not made for ${platform} ${arch}.`);
    if (!group.output.into) told({ form });
    build.use(group.config);
    const plan = planFor(form ? group : { ...group, output: { ...group.output, assemble: undefined } }, null);
    if (plan.why) stop(plan.why);
    plan.forms = form ? [form] : [];
    if (form) await measure(plan, system);
    assertPage(words, [plan]);
    const served = group.output.page ? await servePage(context, await pageAsked(group), { port, host, words }) : null;
    const { run } = services(group.config, system, work, jobs[0].target);
    const about = { url: served?.url ?? null, platform, arch, project, given: group.output.given };
    let app = null;
    let last = null;
    let finish = null;
    const finished = new Promise((resolve) => { finish = resolve; });
    let isEnding = false;
    // The app that runs gives way, and the next one opens. A session that ends meanwhile waits for it, to close what it opened.
    let change = Promise.resolve();
    async function changeTo(file, key) {
        const previous = app;
        app = null;
        await previous?.close();
        await heard();
        if (isEnding) return;
        running();
        last = key;
        const opened = await open({ file, ...about });
        app = opened;
        const closed = (code) => { if (app === opened) end(code); };
        opened.ended.then(closed, (error) => { report(error); closed(1); });
    }
    const rounds = roundsOf(context, async (step, isEdited) => {
        await step(served?.make());
        const key = nativeSourceStamp(nativeSourceDirs(group.config));
        // The page goes into the app that runs only with the native code that app has: it may call what is new.
        if (app && key === last && await step(app.update?.()) !== false) {
            served?.reload();
            return;
        }
        await step(build.compile(jobs, [plan], system, true));
        const made = form && (plan.files.find(one => one.form === form)?.file ?? stop(`${name} gave no ${form} of its debug build.`));
        // Its package is ready before the app that runs gives way. One that fails leaves that app open.
        const file = await step(prepare?.({ file: made, run, ...about })) ?? made;
        // Edits made meanwhile make a newer page, which the next round opens the app on, once.
        if (app && isEdited()) return;
        change = changeTo(file, key);
        await change;
    }, served?.ignored ?? [], end);
    async function end(code) {
        if (isEnding) return;
        isEnding = true;
        rounds.close();
        await change.catch(() => {});
        // Also an app that has ended: on a phone what carries its output may end without it. What does not close is said, and the
        // others close.
        for (const one of [app, served]) try { await one?.close(); } catch (error) { report(error); }
        finish(code);
    }
    served?.ended.then(end, error => { report(error); end(1); });
    const session = endsWithCommand({ ended: finished, close: () => end(0) });
    rounds.run();
    return session.ended;
}

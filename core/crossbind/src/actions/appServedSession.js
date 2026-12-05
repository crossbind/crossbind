import fs from 'node:fs';
import os from 'node:os';
import { spawn } from 'node:child_process';
import state from '../state/index.js';
import { SESSION_OPTIONS, openAppSession, withoutOptions } from './appSessionSetup.js';
import { pageEntries } from './buildApp.js';
import { takeServedPageDir } from '../utils/servedPage.js';
import startServedPage from '../utils/servedPageServer.js';
import watchEdits from '../utils/watchEdits.js';

const SETTLE_MS = 100;
// The builds in a row, each on edits of the same files made while the page built, that crossbind notes.
const SELF_SET_OFF = 3;

// The pairs crossbind's own session serves, a page and the runtime of its host. A page that built well is kept at once, as
// its build left it, before its tool writes over it again; then its host builds, and a failure of either keeps the pair
// served. A host other than the one the app runs on opens the app anew, the new pair served once the old app is gone; else
// the page reloads. The pages that build while a pair is done wait for it, the newest alone, and a page that a newer one,
// or edits isOutdated() names, made old while its host built goes into an app with a page no more: the newer page goes
// in with that host instead, as the app opened anew once shows both. take(ok) keeps the page before it returns, and
// resolves once its turn is done.
export function servedPairs({ session, server, store, report, onPage = () => {}, isOutdated = () => false }) {
    let pages = 0;
    let served = null;
    let next = null;
    let turns = Promise.resolve();

    function keep(ok) {
        if (!ok) {
            report('crossbind: the page did not build, and the app keeps the page it has.');
            return null;
        }
        const dir = store.takePage();
        if (!dir || !fs.existsSync(dir)) {
            report("crossbind: the page's build named no folder it wrote the page to: crossbind() must be among the plugins of the build crossbind app runs.");
            return null;
        }
        onPage(dir);
        pages += 1;
        try {
            return store.page(dir, pages);
        } catch (error) {
            report(`crossbind: the page was not kept: ${error.message}`);
            return null;
        }
    }

    // The pair served before is dropped once the server serves the new one, but for the runtime both share.
    async function serve(page, glue) {
        await server.serve({ dir: page, glue });
        [served?.page, served?.glue].filter((file) => file && file !== glue).forEach(store.drop);
        served = { page, glue };
    }

    async function pair(page) {
        let version;
        try {
            version = await session.prepare();
        } catch (error) {
            report(error.message);
            store.drop(page);
            return;
        }
        if (served && (next || isOutdated())) {
            store.drop(page);
            return;
        }
        const glue = store.glue(session.glueFile(), version);
        if (session.runningVersion === version) {
            await serve(page, glue);
            server.reload();
            return;
        }
        await session.relaunch(() => serve(page, glue));
    }

    // A turn pairs the newest page that waits, if a turn before took none.
    function take(ok) {
        const page = keep(ok);
        if (!page) return turns;
        if (next) store.drop(next);
        next = page;
        turns = turns.then(() => {
            const waiting = next;
            next = null;
            return waiting && pair(waiting).catch((error) => report(`crossbind: the page was not put into the app: ${error.message}`));
        });
        return turns;
    }

    return Object.freeze({ take });
}

// Whether a process runs, which signal 0 asks without sending one.
function isRunning(pid) {
    try {
        process.kill(pid, 0);
        return true;
    } catch (error) {
        return error.code === 'EPERM';
    }
}

// The pages and runtimes a session keeps as they built, and the record of the folder its page's build wrote, in a folder
// of the session's own in crossbind's build folder, as two sessions of a project may run at once. What sessions that
// ended left goes first. A page is kept without the apps a build put beside it.
export function pairStore(build = state.config.paths.build) {
    const sessions = `${build}/app-dev`;
    if (fs.existsSync(sessions)) {
        fs.readdirSync(sessions).filter((name) => !isRunning(Number(name)))
            .forEach((name) => fs.rmSync(`${sessions}/${name}`, { recursive: true, force: true }));
    }
    const root = `${sessions}/${process.pid}`;
    fs.mkdirSync(root, { recursive: true });
    const record = `${root}/page.json`;
    return Object.freeze({
        record,
        takePage: () => takeServedPageDir(record),
        page(dir, n) {
            const to = `${root}/page-${n}`;
            // A link keeps its target as written, so one inside the page names the page kept.
            const options = { recursive: true, verbatimSymlinks: true, mode: fs.constants.COPYFILE_FICLONE };
            pageEntries(dir).forEach((entry) => fs.cpSync(`${dir}/${entry}`, `${to}/${entry}`, options));
            return to;
        },
        drop: (page) => fs.rmSync(page, { recursive: true, force: true }),
        glue(file, version) {
            const to = `${root}/glue-${version}.js`;
            if (!fs.existsSync(to)) fs.copyFileSync(file, to);
            return to;
        },
        close: () => fs.rmSync(root, { recursive: true, force: true }),
    });
}

// A note, once, of builds that edits of the same files alone set off, each made while the page built, as a build that
// writes them would: the build itself may write them where the session watches.
export function selfSetOffNote(report) {
    let last = '';
    let runs = 0;
    let isNoted = false;
    return (files, cameWhileBuilding) => {
        const set = [...files].sort().join(', ');
        runs = cameWhileBuilding && set === last ? runs + 1 : 1;
        last = cameWhileBuilding ? set : '';
        if (runs < SELF_SET_OFF || isNoted) return;
        isNoted = true;
        report(`crossbind: the page has built ${runs} times in a row on edits of ${set} alone, each made while the page built: if the build writes them, have it write them where the page goes, or outside the project's own folders.`);
    };
}

// A build the session runs anew as the page's sources change: the command of app.build, with the command line's options
// but the session's own, ended well when it exits 0.
function rerunBuilder(owner, args, env, report) {
    const buildArgs = withoutOptions(args, SESSION_OPTIONS);
    let child = null;
    return Object.freeze({
        run: () => new Promise((resolve) => {
            const { script, program, args: toolArgs } = owner.integration.tool.command('build', buildArgs, owner.context);
            child = spawn(program ?? process.execPath, program ? toolArgs : [script, ...toolArgs], { stdio: 'inherit', cwd: owner.context.project, env });
            child.once('error', (error) => {
                report(`crossbind: the page's build did not start: ${error.message}`);
                resolve(false);
            });
            child.once('exit', (code) => {
                child = null;
                resolve(code === 0);
            });
        }),
        close: () => child?.kill('SIGTERM'),
    });
}

// The tool's own watch, which rebuilds the page as its sources change and tells each round's start and end over IPC,
// waiting at the end for the reply, which goes once the round's page is kept. A round that has started makes the page
// before it old.
function watchBuilder(owner, env, onRound, onEnd) {
    const { script, args } = owner.integration.tool.watch(owner.context);
    const child = spawn(process.execPath, [script, ...args], { stdio: ['inherit', 'inherit', 'inherit', 'ipc'], cwd: owner.context.project, env });
    let isBuilding = false;
    child.on('message', (message) => {
        if (message?.type === 'start') isBuilding = true;
        if (message?.type !== 'round') return;
        isBuilding = false;
        onRound(message.ok === true);
        if (child.connected) child.send({ type: 'kept' });
    });
    child.once('exit', (code, signal) => onEnd(code ?? 128 + os.constants.signals[signal]));
    return Object.freeze({ isOutdated: () => isBuilding, close: () => child.kill('SIGTERM') });
}

// app.build's command, run anew at each edit of the project's own folders or the native code, every file of them, but for
// the page's own folder, which ignore() names; an edit made while it builds builds once more after it. It is watched from
// before the first build, whose host may take long.
function rerunOnEdits({ owner, args, env, pairs, report, isEnding }) {
    const builder = rerunBuilder(owner, args, env, report);
    const note = selfSetOffNote(report);
    let isBuilding = false;
    let edits = [];
    let watching = null;
    const build = async () => {
        isBuilding = true;
        const ok = await builder.run();
        if (!isEnding()) await pairs.take(ok);
        isBuilding = false;
        // What a build wrote to the page's folder, which the first build names, is no edit.
        const files = edits.filter((file) => !watching.isIgnored(file));
        edits = [];
        if (files.length === 0 || isEnding()) return;
        note(files, true);
        build();
    };
    watching = watchEdits({
        project: owner.context.project,
        native: state.config.paths.native,
        settleMs: SETTLE_MS,
        onEdits(files) {
            if (isBuilding) {
                edits = [...new Set([...edits, ...files])];
                return;
            }
            note(files, false);
            build();
        },
    });
    build();
    return Object.freeze({
        ignore: (dir) => watching.ignore(dir),
        isOutdated: () => edits.some((file) => !watching.isIgnored(file)),
        close() {
            watching.close();
            builder.close();
        },
    });
}

// crossbind app dev for a tool with no dev server of its own: crossbind serves the page itself, in a thread of its own,
// the app on it, and keeps the page paired with the host it fits (see servedPairs). Rollup rebuilds the page through its
// own watch, and app.build's command runs anew (see rerunOnEdits). The app's end ends the session, and a watch that ends
// does too. Resolves to the exit code.
export default async function runServedSession({ owner, args, env }) {
    let finish = null;
    const finished = new Promise((resolve) => {
        finish = resolve;
    });
    let isEnding = false;
    let builder = null;
    let session = null;
    let server = null;
    const report = (message) => console.error(message);
    const store = pairStore();
    // The page's build tells the session where it wrote the page in the session's record.
    const buildEnv = { ...env, CROSSBIND_APP_DEV_PAGE: store.record };
    const end = async (status) => {
        if (isEnding) return;
        isEnding = true;
        builder?.close();
        await session?.stop();
        await server?.close();
        store.close();
        finish(status);
    };
    const opened = await openAppSession(args, (status) => end(status));
    ({ session } = opened);
    session.serveAt({ port: opened.port, base: '/' });
    server = await startServedPage({ port: opened.port, host: opened.listen });
    const pairs = servedPairs({
        session, server, store, report, onPage: (dir) => builder?.ignore?.(dir), isOutdated: () => builder?.isOutdated?.() ?? false,
    });
    const forwards = ['SIGINT', 'SIGTERM', 'SIGHUP'].map((signal) => [signal, () => end(128 + os.constants.signals[signal])]);
    forwards.forEach(([signal, forward]) => process.once(signal, forward));
    finished.then(() => forwards.forEach(([signal, forward]) => process.off(signal, forward)));
    process.once('exit', session.stop);
    builder = owner.integration.tool.watch
        ? watchBuilder(owner, buildEnv, (ok) => pairs.take(ok), (code) => {
            if (!isEnding) report(`crossbind: the watch of the page ended with ${code}.`);
            end(code === 0 ? 1 : code);
        })
        : rerunOnEdits({ owner, args, env: buildEnv, pairs, report, isEnding: () => isEnding });
    return finished;
}

// The pages crossbind app preview serves for a tool with no dev server of its own: each page that built well is kept as
// its build left it, with its own glue, served in place of the one before, and the pages that show that one reload. The
// server starts with the first page, so that the preview's proxy holds a device's requests until there is one.
export function previewPages({ serverOf, store, report, onPage }) {
    let pages = 0;
    let served = null;
    return Object.freeze({
        async take(ok) {
            if (!ok) {
                report('crossbind: the page did not build, and the preview keeps the page it has.');
                return;
            }
            const dir = store.takePage();
            if (!dir || !fs.existsSync(dir)) {
                report("crossbind: the page's build named no folder it wrote the page to: crossbind() must be among the plugins of the build crossbind app preview runs.");
                return;
            }
            onPage(dir);
            pages += 1;
            const page = store.page(dir, pages);
            const server = await serverOf();
            await server.serve({ dir: page, glue: `${page}/crossbind.js` });
            if (served) store.drop(served);
            served = page;
            server.reload();
        },
    });
}

// crossbind app preview for a tool with no dev server of its own: the tool's own watch, or app.build's command run anew
// on edits, builds the page for the web, which crossbind's own page server serves at the port and host `server` names,
// behind the preview's proxy. A signal ends it, as a watch that ends does. Resolves to the exit code.
export async function runServedPreview({
    owner, args, env, server: { port, host },
}) {
    const { tool } = owner.integration;
    if (tool.watch && args.length > 0) {
        throw new Error(`crossbind: crossbind app preview runs ${owner.name}'s own watch, which takes its options from its config: set ${args.join(' ')} there.`);
    }
    let finish = null;
    const finished = new Promise((resolve) => {
        finish = resolve;
    });
    let isEnding = false;
    let builder = null;
    const report = (message) => console.error(message);
    const store = pairStore();
    let server = null;
    const serverOf = () => {
        server ??= startServedPage({ port, host });
        return server;
    };
    const end = async (status) => {
        if (isEnding) return;
        isEnding = true;
        builder?.close();
        await (await server)?.close();
        store.close();
        finish(status);
    };
    const pages = previewPages({
        serverOf, store, report, onPage: (dir) => builder?.ignore?.(dir),
    });
    const forwards = ['SIGINT', 'SIGTERM', 'SIGHUP'].map((signal) => [signal, () => end(128 + os.constants.signals[signal])]);
    forwards.forEach(([signal, forward]) => process.once(signal, forward));
    finished.then(() => forwards.forEach(([signal, forward]) => process.off(signal, forward)));
    // The page's build tells the preview where it wrote the page in the store's record.
    const buildEnv = { ...env, CROSSBIND_APP_DEV_PAGE: store.record };
    builder = tool.watch
        ? watchBuilder(owner, buildEnv, (ok) => pages.take(ok), (code) => {
            if (!isEnding) report(`crossbind: the watch of the page ended with ${code}.`);
            end(code === 0 ? 1 : code);
        })
        : rerunOnEdits({
            owner, args, env: buildEnv, pairs: pages, report, isEnding: () => isEnding,
        });
    return finished;
}

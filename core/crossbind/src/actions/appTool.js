import fs from 'node:fs';
import net from 'node:net';
import os from 'node:os';
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import upath from 'upath';
import state from '../state/index.js';
import integrationApi from '../integration/api.js';
import { projectIntegrations } from '../integration/crossbind.js';
import { appBuildCommand } from '../utils/appOptions.js';
import { appSourceDirs } from '../utils/appSources.js';
import { previewPort } from '../utils/previewAddress.js';

// The tool that builds an app's page, which crossbind app runs: the one integration whose tool the project has, as its
// tool's owns says. The core names no tool.
const SIGNALS = ['SIGINT', 'SIGTERM', 'SIGHUP'];
// How often crossbind asks whether the tool's dev server listens yet, and how long an edit settles before the app's
// session takes it, as an editor's save writes a file more than once.
const POLL_MS = 250;
const SETTLE_MS = 100;
const EVERY_ADDRESS = [true, '0.0.0.0', '::'];

const listed = (names) => (names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names.at(-1)}` : names[0]);
const namesOf = (integrations) => listed(integrations.map(({ name }) => name));

// The script of a package's command, as the project resolves the package, or null where it has no such package or
// command.
function binOf(project, packageName, command) {
    const require = createRequire(upath.join(project, 'package.json'));
    let manifestPath;
    try {
        manifestPath = require.resolve(`${packageName}/package.json`);
    } catch {
        return null;
    }
    const { bin } = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    const script = typeof bin === 'string' ? bin : bin?.[command];
    return script ? upath.join(upath.dirname(manifestPath), script) : null;
}

// The command crossbind.config.js's app.build names, for a tool no integration finds by its config file, which builds
// and has no dev server: it runs as written, with the command line's other options after it.
const commandTool = (command) => Object.freeze({
    command(action, args) {
        if (action !== 'build') {
            throw new Error("crossbind: crossbind.config.js's app.build builds the app alone, and crossbind app dev opens it on a dev server: build it with crossbind app build.");
        }
        return { program: command[0], args: [...command.slice(1), ...args] };
    },
    options: [],
});

export function appTool(project = state.config.paths.project) {
    const context = Object.freeze({ project, binOf: (packageName, command) => binOf(project, packageName, command) });
    const command = appBuildCommand(state.config);
    if (command) return { name: 'app.build', integration: { tool: commandTool(command) }, context };
    const candidates = projectIntegrations(project).filter(({ integration }) => integration.tool);
    const owners = candidates.filter(({ integration }) => integration.tool.owns(context));
    if (owners.length === 1) return { name: owners[0].name, integration: owners[0].integration, context };
    if (owners.length === 0) {
        throw new Error(`crossbind: crossbind app builds the page with the project's own tool, and none of the integrations that run one (${namesOf(candidates)}) finds its tool in ${project}: add the config of the tool that builds the page, with crossbind() in it, list the extension for that tool in crossbind.config.js, or name the command that builds the page in its app.build, as ['node', 'build.mjs'].`);
    }
    throw new Error(`crossbind: crossbind app builds the page with one tool, and ${project} has those of ${namesOf(owners)}.`);
}

// The tool's process for an action, dev or build, with the arguments the command line gave crossbind, and its exit code
// once it ends: a script of the tool's, which Node runs, or the program app.build names. A signal sent to crossbind alone reaches the tool too, which ends through its exit hooks; Ctrl-C reaches
// both. Once the tool has ended, signals stop crossbind again, as at the questions an upload asks after its build.
function startTool({ integration, context }, action, args, env) {
    const { script, program, args: toolArgs } = integration.tool.command(action, args, context);
    const child = spawn(program ?? process.execPath, program ? toolArgs : [script, ...toolArgs], { stdio: 'inherit', cwd: context.project, env });
    const forwards = SIGNALS.map((signal) => [signal, () => child.kill(signal)]);
    forwards.forEach(([signal, forward]) => process.prependListener(signal, forward));
    const exited = new Promise((resolve) => {
        child.on('exit', (code, signal) => {
            forwards.forEach(([name, forward]) => process.off(name, forward));
            resolve(code ?? 128 + os.constants.signals[signal]);
        });
    });
    return { child, exited };
}

// The app's platform and device as the command line set them for the tool, which the app's session and a publish in
// this process read from its environment, as the tool reads them from its own.
function takeAppEnv(env) {
    Object.entries(env).filter(([key]) => key.startsWith('CROSSBIND_APP_')).forEach(([key, value]) => {
        process.env[key] = value;
    });
}

// An option of the tool's on the command line, `--port 3000` or `--port=3000`: its value, true where it stands bare.
function optionOf(args, name) {
    const flag = `--${name}`;
    const at = args.findIndex((arg) => arg === flag || arg.startsWith(`${flag}=`));
    if (at === -1) return undefined;
    if (args[at] !== flag) return args[at].slice(flag.length + 1);
    const next = args[at + 1];
    return next === undefined || next.startsWith('-') ? true : next;
}

const accepts = (port, host) => new Promise((resolve) => {
    const socket = net.connect({ port, host });
    socket.once('connect', () => {
        socket.destroy();
        resolve(true);
    });
    socket.once('error', () => resolve(false));
});

// True once the dev server's port accepts, false once the tool has ended first.
async function listened(port, host, child) {
    while (child.exitCode === null && child.signalCode === null) {
        if (await accepts(port, host)) return true;
        await new Promise((resolve) => {
            setTimeout(resolve, POLL_MS);
        });
    }
    return false;
}

// The edits the app's session takes, which the tool's own watching keeps to itself: the native code's, and those of the
// page's sources, as a dev server watches them, the project's own folders. It returns what stops the watching.
function watchEdits(project, changed, report) {
    const pending = new Map();
    const take = (dir) => (event, name) => {
        if (!name) return;
        const file = upath.join(dir, name);
        clearTimeout(pending.get(file));
        pending.set(file, setTimeout(() => {
            pending.delete(file);
            changed(file);
        }, SETTLE_MS));
    };
    const watched = [
        ...state.config.paths.native.filter((dir) => fs.existsSync(dir)).map((dir) => [dir, true]),
        [project, false],
        ...appSourceDirs(project).map((dir) => [dir, true]),
    ];
    const watchers = watched.map(([dir, recursive]) => fs.watch(dir, { recursive }, take(dir))
        .on('error', (error) => report(`crossbind: the app's session watches ${dir} no more: ${error.message}`)));
    return () => {
        watchers.forEach((watcher) => watcher.close());
        pending.forEach((timer) => clearTimeout(timer));
    };
}

// The app's session in crossbind's own process, for a tool whose dev server leaves the app to crossbind, as its
// integration's devArgs says: crossbind picks the port, starts the dev server there, opens the app once it listens, builds
// the app and opens it anew as the native code or the page's sources change, ends the tool as the app ends and the app
// as the tool does, and gives the exit code. The page opens at the server's root.
async function runDevSession(owner, args, env) {
    takeAppEnv(env);
    let tool = null;
    let isEnding = false;
    let stopWatching = () => {};
    let finish = null;
    const finished = new Promise((resolve) => {
        finish = resolve;
    });
    const end = (status) => {
        if (isEnding) return;
        isEnding = true;
        stopWatching();
        tool.child.kill('SIGTERM');
        tool.exited.then(() => finish(status));
    };
    const session = integrationApi().app.dev({ invalidate: () => {}, end, error: (message) => console.error(message) });
    // An iPhone or iPad reaches the dev server at the address the session names, which the server then listens on.
    const requested = optionOf(args, 'host');
    const host = session.host(requested);
    const listen = host === true ? '0.0.0.0' : host;
    const at = [host, requested].find((value) => typeof value === 'string' && !EVERY_ADDRESS.includes(value)) ?? 'localhost';
    const asked = optionOf(args, 'port');
    const port = await previewPort(at, typeof asked === 'string' ? asked : undefined);
    session.begin();
    tool = startTool(owner, 'dev', [...owner.integration.tool.devArgs({ port, host: listen }), ...args], env);
    tool.exited.then(async (code) => {
        if (isEnding) return;
        isEnding = true;
        stopWatching();
        await session.stop();
        finish(code);
    });
    process.once('exit', session.stop);
    try {
        if (!(await listened(port, at, tool.child))) return finished;
        await session.open({ port, base: '/' });
    } catch (error) {
        console.error(error.message);
        end(1);
        return finished;
    }
    if (!isEnding) {
        stopWatching = watchEdits(owner.context.project, (file) => session.changed(file).catch((error) => console.error(error.message)), console.error);
    }
    return finished;
}

// A build of a tool that writes the page after its own hooks have run, as Next's static export: the page goes into the
// apps once the build has ended well.
async function runBuild(owner, args, env) {
    const code = await startTool(owner, 'build', args, env).exited;
    if (code !== 0) return code;
    const { dir, apps } = owner.integration.tool.page(owner.context);
    const { project } = owner.context;
    takeAppEnv(env);
    await integrationApi().app.publish(upath.resolve(project, dir), { apps: upath.resolve(project, apps) });
    return 0;
}

// The tool's run for an action, dev or build, and its exit code once it ends: a dev run of a tool whose dev server leaves
// the app to crossbind holds the app's session too, and a build of a tool that writes the page after its own hooks puts
// the page into the apps.
export function runTool(owner, action, args, env) {
    const { tool } = owner.integration;
    if (action === 'dev' && tool.devArgs) return runDevSession(owner, args, env);
    if (action === 'build' && tool.page) return runBuild(owner, args, env);
    return startTool(owner, action, args, env).exited;
}

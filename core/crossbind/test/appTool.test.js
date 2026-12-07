import fs from 'node:fs';
import net from 'node:net';
import os from 'node:os';
import upath from 'upath';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';

const holder = {
    integrations: [], session: null, published: [], served: [], previewed: [],
};
const appState = { config: { paths: { project: '/project', native: [] }, app: {} }, targets: [] };
vi.mock('../src/integration/crossbind.js', () => ({ projectIntegrations: () => holder.integrations }));
vi.mock('../src/state/index.js', () => ({ default: appState }));
vi.mock('../src/integration/api.js', () => ({
    default: () => ({
        app: {
            dev: (tool) => holder.session(tool),
            publish: async (...args) => {
                holder.published.push([...args, process.env.CROSSBIND_APP_PLATFORM]);
            },
        },
    }),
}));

// crossbind's own session, which serves the page of a tool with no dev server of its own.
vi.mock('../../../extensions/app/src/actions/appServedSession.js', () => ({
    default: async (run) => {
        holder.served.push(run);
        return 0;
    },
    runServedPreview: async (run) => {
        holder.previewed.push(run);
        return 0;
    },
}));

const { appTool, runTool } = await import('../../../extensions/app/src/actions/appTool.js');

// Made-up tools, which a project has once their config file is there.
const madeUp = (name) => ({
    name,
    integration: {
        tool: {
            owns: ({ project }) => fs.existsSync(upath.join(project, `${name}.config.js`)),
            command: (action, args) => ({ script: `${name}.js`, args: [action, ...args] }),
        },
    },
});

const madeDir = (prefix) => upath.normalize(fs.mkdtempSync(upath.join(os.tmpdir(), prefix)));
const APP_KEYS = ['CROSSBIND_APP_BUILD', 'CROSSBIND_APP_PLATFORM', 'CROSSBIND_APP_DEVICE'];
const appEnvBefore = Object.fromEntries(APP_KEYS.map((key) => [key, process.env[key]]));

let project;
beforeEach(() => {
    project = madeDir('app-tool-');
    holder.integrations = [madeUp('alpha'), madeUp('beta'), { name: 'gamma', integration: {} }];
    appState.config.paths.native = [];
    appState.config.app = {};
    holder.published = [];
});
afterEach(() => {
    Object.entries(appEnvBefore).forEach(([key, value]) => {
        if (value === undefined) delete process.env[key];
        else process.env[key] = value;
    });
});

describe("the tool that builds an app's page", () => {
    test('is the one integration whose tool the project has, which the core names nowhere', () => {
        fs.writeFileSync(upath.join(project, 'beta.config.js'), '');

        const owner = appTool(project);

        expect(owner.name).toBe('beta');
        expect(owner.context.project).toBe(project);
        expect(owner.integration.tool.command('build', ['--mode', 'x'], owner.context)).toEqual({ script: 'beta.js', args: ['build', '--mode', 'x'] });
    });

    test('names the integrations that run one, and how to give the project its tool, when it has none', () => {
        expect(() => appTool(project)).toThrow(
            `crossbind: crossbind app builds the page with the project's own tool, and none of the integrations that run one (alpha and beta) finds its tool in ${project}: add the config of the tool that builds the page, with crossbind() in it, list the extension for that tool in crossbind.config.js, or name the command that builds the page in its app({ build }), as ['node', 'build.mjs'].`,
        );
    });

    test("finds a package's command as the project resolves the package, for the tool's command to run", () => {
        const pkg = upath.join(project, 'node_modules', 'made-up-tool');
        fs.mkdirSync(upath.join(pkg, 'bin'), { recursive: true });
        fs.writeFileSync(upath.join(pkg, 'package.json'), JSON.stringify({ name: 'made-up-tool', bin: { 'made-up': './bin/cli.js' } }));
        fs.writeFileSync(upath.join(pkg, 'bin', 'cli.js'), '');
        fs.writeFileSync(upath.join(project, 'beta.config.js'), '');

        const { context } = appTool(project);

        expect(fs.realpathSync(context.binOf('made-up-tool', 'made-up'))).toBe(fs.realpathSync(upath.join(pkg, 'bin', 'cli.js')));
        expect(context.binOf('made-up-tool', 'other')).toBeNull();
        expect(context.binOf('missing-tool', 'missing')).toBeNull();
    });

    test("is the command crossbind.config.js's app({ build }) names, before any tool's config, which a dev session runs anew", async () => {
        fs.writeFileSync(upath.join(project, 'beta.config.js'), '');
        const out = upath.join(project, 'ran.json');
        const script = upath.join(project, 'build.cjs');
        fs.writeFileSync(script, `require('node:fs').writeFileSync(${JSON.stringify(out)}, JSON.stringify(process.argv.slice(2)));\nprocess.exit(5);\n`);
        appState.config.app = { build: [process.execPath, script, '--minify'] };

        const owner = appTool(project);
        const code = await runTool(owner, 'build', ['--mode', 'staging'], process.env);

        expect(owner.name).toBe('app({ build })');
        expect(code).toBe(5);
        expect(JSON.parse(fs.readFileSync(out, 'utf8'))).toEqual(['--minify', '--mode', 'staging']);
    });

    test('names both tools a project has', () => {
        fs.writeFileSync(upath.join(project, 'alpha.config.js'), '');
        fs.writeFileSync(upath.join(project, 'beta.config.js'), '');

        expect(() => appTool(project)).toThrow(`crossbind: crossbind app builds the page with one tool, and ${project} has those of alpha and beta.`);
    });
});

describe('a run of the tool', () => {
    // A made-up tool that writes its page after its own hooks have run, into out/, and ends with `code`.
    const exportingTool = (code) => {
        const script = upath.join(project, 'export.js');
        fs.writeFileSync(script, "require('node:fs').mkdirSync('out', { recursive: true });\nprocess.exit(Number(process.argv[2]));\n");
        const tool = { command: () => ({ script, args: [String(code)] }), page: () => ({ dir: 'out', apps: 'dist' }) };
        return { integration: { tool }, context: { project } };
    };

    test("puts the page a tool writes after its own hooks into the apps once its build has ended, the apps in their own folder", async () => {
        const code = await runTool(exportingTool(0), 'build', [], { ...process.env, CROSSBIND_APP_PLATFORM: 'ios' });

        expect(code).toBe(0);
        expect(holder.published).toEqual([[upath.join(project, 'out'), { apps: upath.join(project, 'dist') }, 'ios']]);
    });

    test("puts no page into the apps in a preview's build, which is the tool's own alone", async () => {
        const code = await runTool(exportingTool(0), 'build', [], { ...process.env, CROSSBIND_APP_PLATFORM: 'ios' }, { isPreview: true });

        expect(code).toBe(0);
        expect(fs.existsSync(upath.join(project, 'out'))).toBe(true);
        expect(holder.published).toEqual([]);
    });

    test('puts no page into the apps when the build failed', async () => {
        const code = await runTool(exportingTool(2), 'build', [], process.env);

        expect(code).toBe(2);
        expect(holder.published).toEqual([]);
    });

    test('runs its command for the action in the project, with the environment given, and gives its exit code', async () => {
        const out = upath.join(project, 'ran.json');
        const script = upath.join(project, 'tool.js');
        fs.writeFileSync(script, `require('node:fs').writeFileSync(${JSON.stringify(out)}, JSON.stringify({ args: process.argv.slice(2), cwd: process.cwd(), mark: process.env.MARK }));\nprocess.exit(3);\n`);
        const owner = { integration: { tool: { command: (action, args) => ({ script, args: [action, ...args] }) } }, context: { project } };

        const code = await runTool(owner, 'build', ['--mode', 'staging'], { ...process.env, MARK: 'given' });

        expect(code).toBe(3);
        const ran = JSON.parse(fs.readFileSync(out, 'utf8'));
        expect(ran).toMatchObject({ args: ['build', '--mode', 'staging'], mark: 'given' });
        expect(upath.normalize(fs.realpathSync(ran.cwd))).toBe(upath.normalize(fs.realpathSync(project)));
    });
});

// A port the system has free now, for a made-up dev server to listen on.
const freePort = () => new Promise((resolve) => {
    const server = net.createServer().listen(0, 'localhost', () => {
        const { port } = server.address();
        server.close(() => resolve(port));
    });
});

const accepts = (port) => new Promise((resolve) => {
    const socket = net.connect({ port, host: 'localhost' });
    socket.once('connect', () => {
        socket.destroy();
        resolve(true);
    });
    socket.once('error', () => resolve(false));
});

// A made-up tool whose dev server leaves the app to crossbind: it records its arguments, listens on the port they give,
// and with `exit` ends by itself. Its script lies outside the project, which the session watches.
function servingTool({ exit = null } = {}) {
    const dir = madeDir('app-tool-server-');
    const script = upath.join(dir, 'server.js');
    const out = upath.join(dir, 'args.json');
    fs.writeFileSync(script, [
        'const args = process.argv.slice(2);',
        `require('node:fs').writeFileSync(${JSON.stringify(out)}, JSON.stringify(args));`,
        "const hostAt = args.lastIndexOf('--host');",
        "require('node:net').createServer((socket) => socket.end()).listen(Number(args[args.lastIndexOf('--port') + 1]), hostAt === -1 ? 'localhost' : args[hostAt + 1]);",
        exit ? `setTimeout(() => process.exit(${exit.code}), ${exit.afterMs});` : '',
    ].join('\n'));
    const tool = {
        command: (action, args) => ({ script, args: [action, ...args] }),
        devArgs: ({ port, host }) => ['--port', String(port), ...(host ? ['--host', host] : [])],
    };
    return { owner: { integration: { tool }, context: { project } }, args: () => JSON.parse(fs.readFileSync(out, 'utf8')) };
}

// A stand-in for the app's session, which records what crossbind asks of it; `opened` and `changed` act as the app would,
// and `host` is where an iPhone or iPad would reach the dev server.
function standInSession(calls, { opened = () => {}, changed = () => {}, host } = {}) {
    return (tool) => ({
        host(requested) {
            calls.push(['host', requested]);
            return host;
        },
        begin: () => calls.push(['begin', process.env.CROSSBIND_APP_PLATFORM]),
        async open(where) {
            calls.push(['open', where]);
            opened(tool);
            return true;
        },
        async changed(file) {
            calls.push(['changed', file]);
            changed(tool, file);
            return null;
        },
        async stop() {
            calls.push(['stop']);
        },
    });
}

describe("a dev run of a tool whose dev server leaves the app to crossbind's own session", () => {
    test("starts the server on the port asked for, opens the app once it listens, and ends the server as the app ends", async () => {
        const port = await freePort();
        const server = servingTool();
        const calls = [];
        holder.session = standInSession(calls, { opened: (tool) => setTimeout(() => tool.end(0), 100) });

        const code = await runTool(server.owner, 'dev', ['--port', String(port), '--mode', 'development'], { ...process.env, CROSSBIND_APP_PLATFORM: 'macos' });

        expect(code).toBe(0);
        expect(server.args()).toEqual(['dev', '--port', String(port), '--port', String(port), '--mode', 'development']);
        expect(calls.filter(([name]) => name !== 'changed')).toEqual([['host', undefined], ['begin', 'macos'], ['open', { port, base: '/' }]]);
        expect(await accepts(port)).toBe(false);
    });

    test('puts the server on the address the session names for an iPhone or iPad, and asks there whether it listens', async () => {
        const port = await freePort();
        const server = servingTool();
        const calls = [];
        holder.session = standInSession(calls, { host: '127.0.0.1', opened: (tool) => setTimeout(() => tool.end(0), 100) });

        const code = await runTool(server.owner, 'dev', ['--port', String(port), '--host', '127.0.0.1'], process.env);

        expect(code).toBe(0);
        expect(server.args()).toEqual(['dev', '--port', String(port), '--host', '127.0.0.1', '--port', String(port), '--host', '127.0.0.1']);
        expect(calls).toContainEqual(['host', '127.0.0.1']);
        expect(calls).toContainEqual(['open', { port, base: '/' }]);
    });

    test("ends the app as the server ends by itself, and gives the server's exit code", async () => {
        const port = await freePort();
        const server = servingTool({ exit: { code: 4, afterMs: 500 } });
        const calls = [];
        holder.session = standInSession(calls);

        const code = await runTool(server.owner, 'dev', ['--port', String(port)], process.env);

        expect(code).toBe(4);
        expect(calls.at(-1)).toEqual(['stop']);
    });

    test("leaves a dev run of app({ build })'s command, or of a tool that watches alone, to crossbind's own session, as a dev run", async () => {
        appState.config.app = { build: ['node', 'build.mjs'] };
        const env = { PATH: process.env.PATH, CROSSBIND_APP_PLATFORM: 'macos' };
        const command = appTool(project);
        holder.served.length = 0;

        expect(await runTool(command, 'dev', ['--port', '4000'], env)).toBe(0);
        appState.config.app = {};
        const watcher = { name: 'gamma', integration: { tool: { ...madeUp('gamma').integration.tool, watch: () => ({ script: 'watch.js', args: [] }) } } };
        expect(await runTool(watcher, 'dev', [], env)).toBe(0);

        expect(holder.served.map(({ owner, args, env: given }) => [owner, args, given])).toEqual([
            [command, ['--port', '4000'], { ...env, CROSSBIND_APP_DEV: '1' }],
            [watcher, [], { ...env, CROSSBIND_APP_DEV: '1' }],
        ]);
        expect(process.env.CROSSBIND_APP_PLATFORM).toBe('macos');
    });

    test("starts a preview's dev server on the loopback's port the preview names, with no app session, and gives its exit code", async () => {
        const port = await freePort();
        const server = servingTool({ exit: { code: 0, afterMs: 300 } });
        holder.session = () => {
            throw new Error('no session in a preview');
        };

        const code = await runTool(server.owner, 'dev', ['--mode', 'development'], process.env, { server: { port, host: '127.0.0.1' } });

        expect(code).toBe(0);
        expect(server.args()).toEqual(['dev', '--port', String(port), '--host', '127.0.0.1', '--mode', 'development']);
    });

    test("serves a preview of app({ build })'s command, or of a tool that watches alone, on crossbind's own page server, as no app's dev run", async () => {
        appState.config.app = { build: ['node', 'build.mjs'] };
        const env = { PATH: process.env.PATH };
        const server = { port: 4100, host: '127.0.0.1' };
        const command = appTool(project);
        holder.previewed.length = 0;
        holder.served.length = 0;

        expect(await runTool(command, 'dev', ['--mode', 'x'], env, { server })).toBe(0);

        expect(holder.previewed).toEqual([{
            owner: command, args: ['--mode', 'x'], env, server,
        }]);
        expect(holder.served).toEqual([]);
    });

    test("refuses options a tool's own watch would not take, naming them, before any session", () => {
        const watcher = { name: 'gamma', integration: { tool: { ...madeUp('gamma').integration.tool, watch: () => ({ script: 'watch.js', args: [] }) } } };
        holder.served.length = 0;

        expect(() => runTool(watcher, 'dev', ['--port', '4000', '--environment', 'staging'], process.env))
            .toThrow("crossbind: crossbind app dev runs gamma's own watch, which takes its options from its config: set --environment staging there.");
        expect(holder.served).toEqual([]);
    });

    test("hands the session an edit of the native code once the app is open", async () => {
        const port = await freePort();
        const native = upath.join(project, 'src', 'native');
        fs.mkdirSync(native, { recursive: true });
        appState.config.paths.native = [native];
        const edited = upath.join(native, 'sample.cpp');
        const server = servingTool();
        const calls = [];
        holder.session = standInSession(calls, {
            opened: () => setTimeout(() => fs.writeFileSync(edited, 'int sample();'), 200),
            changed: (tool, file) => {
                if (file === edited) tool.end(0);
            },
        });

        const code = await runTool(server.owner, 'dev', ['--port', String(port)], process.env);

        expect(code).toBe(0);
        expect(calls).toContainEqual(['changed', edited]);
    });
});

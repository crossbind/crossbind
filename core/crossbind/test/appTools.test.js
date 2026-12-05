import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import os from 'node:os';
import upath from 'upath';
import { beforeEach, describe, expect, test } from 'vitest';
import next from '../../../extensions/next/crossbind.extension.js';
import rsbuild from '../../../extensions/rsbuild/crossbind.extension.js';
import rollup from '../../../extensions/rollup/crossbind.extension.js';
import webpack from '../../../extensions/webpack/crossbind.extension.js';

const nextTool = next().integration.tool;
const rsbuildTool = rsbuild().integration.tool;
const rollupTool = rollup().integration.tool;
const webpackTool = webpack().integration.tool;

let project;
beforeEach(() => {
    project = upath.normalize(fs.mkdtempSync(upath.join(os.tmpdir(), 'app-tools-')));
});

// What a tool's previews says of the project, its error's words where it stops, asked in a child without NODE_PATH, which
// pnpm's command shims point at its store, where a bare folder finds every package of the workspace.
function previewsAsked(extension) {
    const { NODE_PATH, ...env } = process.env;
    const module = new URL(`../../../extensions/${extension}/crossbind.extension.js`, import.meta.url).href;
    const code = `import extension from ${JSON.stringify(module)};
try { console.log(JSON.stringify(extension().integration.tool.previews({ project: process.argv[1] }))); } catch (error) { console.log(error.message); }`;
    return spawnSync(process.execPath, ['--input-type=module', '-e', code, project], { encoding: 'utf8', env }).stdout.trim();
}

// A package of this version in the project's own node_modules, as the project resolves it.
function installed(name, version) {
    const dir = upath.join(project, 'node_modules', name);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(upath.join(dir, 'package.json'), JSON.stringify({ name, version }));
}

// The context crossbind's runner hands a tool, with the packages the project has, by name, and their commands' scripts.
const contextOf = (packages = {}) => ({
    project,
    binOf: (name, command) => packages[name]?.[command] ?? null,
});

describe("Rsbuild's tool", () => {
    test('is the tool of a project with an Rsbuild config', () => {
        expect(rsbuildTool.owns(contextOf())).toBe(false);
        fs.writeFileSync(upath.join(project, 'rsbuild.config.ts'), '');

        expect(rsbuildTool.owns(contextOf())).toBe(true);
    });

    test("runs rsbuild dev and rsbuild build, with the command line's options, and the dev server on crossbind's port alone", () => {
        const context = contextOf({ '@rsbuild/core': { rsbuild: '/rsbuild.js' } });

        expect(rsbuildTool.command('dev', ['--mode', 'x'], context)).toEqual({ script: '/rsbuild.js', args: ['dev', '--mode', 'x'] });
        expect(rsbuildTool.command('build', [], context)).toEqual({ script: '/rsbuild.js', args: ['build'] });
        expect(rsbuildTool.devArgs({ port: 5174 })).toEqual(['--port', '5174', '--strict-port']);
        expect(rsbuildTool.devArgs({ port: 5174, host: '192.168.1.5' })).toEqual(['--port', '5174', '--strict-port', '--host', '192.168.1.5']);
    });

    test("names itself in a preview by the project's version, and builds the page for --cloud into the folder given", () => {
        expect(previewsAsked('rsbuild')).toBe("crossbind: crossbind app preview runs the project's Rsbuild, which the project does not have: add @rsbuild/core to it.");
        installed('@rsbuild/core', '2.3.7');

        const { name, buildArgs } = rsbuildTool.previews({ project });

        expect(name).toBe('Rsbuild 2.3.7');
        expect(buildArgs('/snapshot')).toEqual(['--dist-path', '/snapshot']);
    });

    test('names the package a project without Rsbuild lacks', () => {
        expect(() => rsbuildTool.command('build', [], contextOf())).toThrow("crossbind: crossbind app runs the project's Rsbuild, which the project does not have: add @rsbuild/core to it.");
    });
});

describe("webpack's and Rspack's tool", () => {
    const packages = { '@rspack/cli': { rspack: '/rspack.js' }, 'webpack-cli': { 'webpack-cli': '/webpack-cli.js' } };

    test('is the tool of a project with an Rspack or a webpack config', () => {
        expect(webpackTool.owns(contextOf())).toBe(false);
        fs.writeFileSync(upath.join(project, 'webpack.config.js'), '');

        expect(webpackTool.owns(contextOf())).toBe(true);
    });

    test("runs Rspack's CLI for an Rspack config: serve in development and build, the dev server on crossbind's port", () => {
        fs.writeFileSync(upath.join(project, 'rspack.config.mjs'), '');
        const context = contextOf(packages);

        expect(webpackTool.command('dev', ['--port', '5174'], context)).toEqual({ script: '/rspack.js', args: ['serve', '--mode', 'development', '--port', '5174'] });
        expect(webpackTool.command('build', [], context)).toEqual({ script: '/rspack.js', args: ['build'] });
        expect(webpackTool.devArgs({ port: 5174, host: '::' })).toEqual(['--port', '5174', '--host', '::']);
    });

    test("runs webpack's CLI for a webpack config, whose serve would build for production where the config names no mode", () => {
        fs.writeFileSync(upath.join(project, 'webpack.config.mjs'), '');

        expect(webpackTool.command('dev', [], contextOf(packages))).toEqual({ script: '/webpack-cli.js', args: ['serve', '--mode', 'development'] });
        // The command line's own mode comes later, which the CLI takes.
        expect(webpackTool.command('dev', ['--mode', 'production'], contextOf(packages)).args).toEqual(['serve', '--mode', 'development', '--mode', 'production']);
        expect(webpackTool.command('build', ['--mode', 'production'], contextOf(packages))).toEqual({ script: '/webpack-cli.js', args: ['build', '--mode', 'production'] });
    });

    test('names the CLI a project lacks, with the dev server crossbind app dev needs', () => {
        fs.writeFileSync(upath.join(project, 'rspack.config.js'), '');
        expect(() => webpackTool.command('build', [], contextOf())).toThrow("crossbind: crossbind app runs the project's Rspack with @rspack/cli, which the project does not have: add it, with @rspack/dev-server for crossbind app dev.");

        fs.rmSync(upath.join(project, 'rspack.config.js'));
        fs.writeFileSync(upath.join(project, 'webpack.config.js'), '');
        expect(() => webpackTool.command('build', [], contextOf())).toThrow("crossbind: crossbind app runs the project's webpack with webpack-cli, which the project does not have: add it, with webpack-dev-server for crossbind app dev.");
    });

    test("names Rspack or webpack in a preview by the version of its core the project has, and builds the page for --cloud into the folder given", () => {
        fs.writeFileSync(upath.join(project, 'webpack.config.js'), '');
        expect(previewsAsked('webpack')).toBe("crossbind: crossbind app preview runs the project's webpack, which the project does not have: add webpack to it.");
        installed('webpack', '5.113.0');
        installed('@rspack/core', '2.1.0');

        const { name, buildArgs } = webpackTool.previews({ project });

        expect(name).toBe('webpack 5.113.0');
        expect(buildArgs('/snapshot')).toEqual(['--output-path', '/snapshot']);
        fs.rmSync(upath.join(project, 'webpack.config.js'));
        fs.writeFileSync(upath.join(project, 'rspack.config.js'), '');
        expect(webpackTool.previews({ project }).name).toBe('Rspack 2.1.0');
    });
});

describe("Next's tool", () => {
    const context = () => contextOf({ next: { next: '/next.js' } });

    test('is the tool of a project with a Next config', () => {
        expect(nextTool.owns(contextOf())).toBe(false);
        fs.writeFileSync(upath.join(project, 'next.config.mjs'), '');

        expect(nextTool.owns(contextOf())).toBe(true);
    });

    test("runs next dev and next build, the dev server on crossbind's port, and says where the page and the apps go", () => {
        expect(nextTool.command('dev', ['--turbopack'], context())).toEqual({ script: '/next.js', args: ['dev', '--turbopack'] });
        expect(nextTool.command('build', [], context())).toEqual({ script: '/next.js', args: ['build'] });
        expect(nextTool.devArgs({ port: 5174 })).toEqual(['--port', '5174']);
        expect(nextTool.devArgs({ port: 5174, host: '192.168.1.5' })).toEqual(['--port', '5174', '--hostname', '192.168.1.5']);
        // Every next build empties out/, which the apps of other platforms would be in.
        expect(nextTool.page(context())).toEqual({ dir: 'out', apps: 'dist' });
    });

    test("names itself in a preview by the project's version, and leaves the page of --cloud where its export writes it", () => {
        expect(previewsAsked('next')).toBe("crossbind: crossbind app preview runs the project's Next.js, which the project does not have: add next to it.");
        installed('next', '16.5.0');

        expect(nextTool.previews({ project })).toEqual({ name: 'Next.js 16.5.0' });
    });

    test('names the package a project without Next lacks', () => {
        expect(() => nextTool.command('build', [], contextOf())).toThrow("crossbind: crossbind app runs the project's Next.js, which the project does not have: add next to it.");
    });
});

describe("Rollup's tool", () => {
    test('is the tool of a project with a Rollup config', () => {
        expect(rollupTool.owns(contextOf())).toBe(false);
        fs.writeFileSync(upath.join(project, 'rollup.config.mjs'), '');

        expect(rollupTool.owns(contextOf())).toBe(true);
    });

    test("runs rollup -c for a build, with the command line's options", () => {
        expect(rollupTool.command('build', ['--environment', 'X'], contextOf({ rollup: { rollup: '/rollup.js' } }))).toEqual({ script: '/rollup.js', args: ['-c', '--environment', 'X'] });
    });

    test("watches through Rollup's own watch, of the project's config, for crossbind's own session", () => {
        fs.writeFileSync(upath.join(project, 'rollup.config.mjs'), '');

        const { script, args } = rollupTool.watch(contextOf());

        expect(upath.basename(script)).toBe('watch.js');
        expect(fs.existsSync(script)).toBe(true);
        expect(args.map((arg) => upath.normalize(arg))).toEqual([upath.join(project, 'rollup.config.mjs')]);
    });

    test("stops where the config's outputs go to more than one folder, naming them, as crossbind serves the page of one", () => {
        fs.writeFileSync(upath.join(project, 'rollup.config.mjs'), "export default [{ input: 'a.js', output: { dir: 'www' } }, { input: 'b.js', output: { file: 'lib/b.js' } }];\n");
        const { script, args } = rollupTool.watch(contextOf());
        // The project's Rollup, which a project in the temporary folder finds where the workspace has it.
        const rollupModules = upath.dirname(upath.dirname(createRequire(import.meta.url).resolve('rollup/package.json')));

        const run = spawnSync(process.execPath, [script, ...args], { cwd: project, encoding: 'utf8', env: { ...process.env, NODE_PATH: rollupModules } });

        expect(run.status).toBe(1);
        expect(run.stderr).toContain("crossbind: crossbind app dev serves the page of one folder, and rollup.config.mjs's outputs go to ");
        expect(run.stderr).toMatch(/www, .*lib: give the app's page a config of its own\./);
    });

    test("names itself in a preview by the project's version, Rollup's or Rolldown's by the config", () => {
        fs.writeFileSync(upath.join(project, 'rollup.config.mjs'), '');
        expect(previewsAsked('rollup')).toBe("crossbind: crossbind app preview runs the project's Rollup, which the project does not have: add rollup to it.");
        installed('rollup', '4.69.3');
        installed('rolldown', '1.4.0');

        expect(rollupTool.previews({ project })).toEqual({ name: 'Rollup 4.69.3' });
        fs.rmSync(upath.join(project, 'rollup.config.mjs'));
        fs.writeFileSync(upath.join(project, 'rolldown.config.mjs'), '');
        expect(rollupTool.previews({ project })).toEqual({ name: 'Rolldown 1.4.0' });
    });

    test('names the build for a dev run, as Rollup has no dev server, and the package a project without Rollup lacks', () => {
        expect(() => rollupTool.command('dev', [], contextOf({ rollup: { rollup: '/rollup.js' } }))).toThrow('crossbind: Rollup has no dev server to open the app on: build the app with crossbind app build.');
        expect(() => rollupTool.command('build', [], contextOf())).toThrow("crossbind: crossbind app runs the project's Rollup, which the project does not have: add rollup to it.");
    });
});

describe("Rolldown's tool, which Rollup's extension runs too", () => {
    // The project's Rolldown, which a project in the temporary folder finds where the workspace has it.
    const NODE_PATH = upath.dirname(upath.dirname(createRequire(import.meta.url).resolve('rolldown/package.json')));
    const configWith = (source) => fs.writeFileSync(upath.join(project, 'rolldown.config.mjs'), source);
    const watchArgs = () => {
        const { script, args } = rollupTool.watch(contextOf());
        return [script, ...args];
    };
    const watchRun = () => spawnSync(process.execPath, watchArgs(), { cwd: project, encoding: 'utf8', env: { ...process.env, NODE_PATH } });

    // The watch's first round, as crossbind's session holds it over IPC: the messages up to the round's end, which the
    // session answers once it has kept the page, then the session's end, and the watch's exit code.
    async function firstRound() {
        const child = spawn(process.execPath, watchArgs(), { cwd: project, stdio: ['ignore', 'ignore', 'pipe', 'ipc'], env: { ...process.env, NODE_PATH } });
        let stderr = '';
        child.stderr.on('data', (chunk) => {
            stderr += chunk;
        });
        const exited = new Promise((resolve) => {
            child.once('exit', resolve);
        });
        const messages = [];
        await new Promise((resolve) => {
            child.on('message', (message) => {
                messages.push(message);
                if (message.type === 'round') resolve();
            });
            exited.then(resolve);
        });
        const isBuilt = fs.existsSync(upath.join(project, 'www', 'main.js'));
        if (child.connected) {
            child.send({ type: 'kept' });
            child.disconnect();
        }
        return { messages, isBuilt, stderr, code: await exited };
    }

    test('is the tool of a project with a Rolldown config, which it runs before a Rollup config beside it', () => {
        expect(rollupTool.owns(contextOf())).toBe(false);
        fs.writeFileSync(upath.join(project, 'rolldown.config.ts'), '');

        expect(rollupTool.owns(contextOf())).toBe(true);
        fs.writeFileSync(upath.join(project, 'rollup.config.mjs'), '');
        expect(rollupTool.command('build', [], contextOf({ rollup: { rollup: '/rollup.js' }, rolldown: { rolldown: '/rolldown.js' } })).script).toBe('/rolldown.js');
    });

    test("runs rolldown -c for a build, with the command line's options, which an upload hands on as Rolldown's too", () => {
        configWith('');

        expect(rollupTool.command('build', ['--minify'], contextOf({ rolldown: { rolldown: '/rolldown.js' } }))).toEqual({ script: '/rolldown.js', args: ['-c', '--minify'] });
        expect(rollupTool.options).toEqual(expect.arrayContaining(['configLoader', 'minify', 'platform', 'environment', 'strictDeprecations']));
    });

    test('watches through Rolldown\'s own watch, of the config rolldown -c takes of those the project has', () => {
        configWith('');
        fs.writeFileSync(upath.join(project, 'rolldown.config.js'), '');

        const [script, ...args] = watchArgs();

        expect(upath.basename(script)).toBe('watch.js');
        expect(args.map((arg) => upath.normalize(arg))).toEqual([upath.join(project, 'rolldown.config.js')]);
    });

    test("stops where the outputs go to more than one folder, of a config's function, its list and an output it leaves to dist", () => {
        configWith("export default async () => [{ input: 'a.js', output: [{ dir: 'www' }, { file: 'lib/b.js' }] }, { input: 'c.js' }];\n");

        const run = watchRun();

        expect(run.status).toBe(1);
        expect(run.stderr).toContain("crossbind: crossbind app dev serves the page of one folder, and rolldown.config.mjs's outputs go to ");
        expect(run.stderr).toMatch(/www, .*lib, .*dist: give the app's page a config of its own\./);
    });

    test('stops at a config that exports no options', () => {
        configWith('export default undefined;\n');

        const run = watchRun();

        expect(run.status).toBe(1);
        expect(run.stderr).toContain('crossbind: rolldown.config.mjs exports no options for Rolldown: an object of them, a list of such, or a function that gives either.');
    });

    test("builds the page in rounds of Rolldown's own watch, each held until the session keeps the page, of a config's async function", async () => {
        configWith("export default async () => ({ input: 'main.js', output: { dir: 'www' } });\n");
        fs.writeFileSync(upath.join(project, 'main.js'), "export const page = 'page';\n");

        const { messages, isBuilt, code } = await firstRound();

        expect(messages).toEqual([{ type: 'start' }, { type: 'round', ok: true }]);
        expect(isBuilt).toBe(true);
        expect(code).toBe(0);
    }, 30000);

    test('tells of a round whose build failed, and watches on', async () => {
        configWith("export default { input: 'main.js', output: { dir: 'www' } };\n");
        fs.writeFileSync(upath.join(project, 'main.js'), 'export const = ;\n');

        const { messages, isBuilt, stderr, code } = await firstRound();

        expect(messages).toEqual([{ type: 'start' }, { type: 'round', ok: false }]);
        expect(isBuilt).toBe(false);
        expect(stderr).toContain('main.js');
        expect(code).toBe(0);
    }, 30000);

    test('names the build for a dev run, as Rolldown has no dev server, and the package a project without Rolldown lacks', () => {
        configWith('');

        expect(() => rollupTool.command('dev', [], contextOf({ rolldown: { rolldown: '/rolldown.js' } }))).toThrow('crossbind: Rolldown has no dev server to open the app on: build the app with crossbind app build.');
        expect(() => rollupTool.command('build', [], contextOf())).toThrow("crossbind: crossbind app runs the project's Rolldown, which the project does not have: add rolldown to it.");
    });
});

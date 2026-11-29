import { spawnSync } from 'node:child_process';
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

    test('names the build for a dev run, as Rollup has no dev server, and the package a project without Rollup lacks', () => {
        expect(() => rollupTool.command('dev', [], contextOf({ rollup: { rollup: '/rollup.js' } }))).toThrow('crossbind: Rollup has no dev server to open the app on: build the app with crossbind app build.');
        expect(() => rollupTool.command('build', [], contextOf())).toThrow("crossbind: crossbind app runs the project's Rollup, which the project does not have: add rollup to it.");
    });
});

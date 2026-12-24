import fs from 'node:fs';
import os from 'node:os';
import upath from 'upath';
import { afterEach, beforeEach, expect, test } from 'vitest';
import { start, toolOf } from '../src/page/build.js';

let project;
beforeEach(() => {
    project = { root: upath.normalize(fs.mkdtempSync(upath.join(os.tmpdir(), 'page-tools-'))) };
});
afterEach(() => fs.rmSync(project.root, { recursive: true, force: true }));

const configure = name => fs.writeFileSync(upath.join(project.root, `${name}.config.mjs`), 'export default {};');
const options = () => ({ project, port: 5173, host: 'localhost' });

test.each([
    ['vite', ['vite', 'build'], ['vite', '--port', 5173, '--strictPort', '--host', 'localhost', '--clearScreen', 'false']],
    ['webpack', ['webpack-cli', 'build'], ['webpack-cli', 'serve', '--mode', 'development', '--port', 5173, '--host', 'localhost']],
    ['rspack', ['rspack', 'build'], ['rspack', 'serve', '--mode', 'development', '--port', 5173, '--host', 'localhost']],
    ['next', ['next', 'build'], ['next', 'dev', '--port', 5173, '--hostname', 'localhost']],
    ['rsbuild', ['rsbuild', 'build'], ['rsbuild', 'dev', '--port', 5173, '--strict-port', '--host', 'localhost']],
    ['rollup', ['rollup', '-c']],
    ['rolldown', ['rolldown', '-c']],
])('%s supplies the command for the selected tool', (name, build, serve) => {
    configure(name);
    const tool = toolOf(project);
    expect(tool.name).toBe(name);
    const command = tool.build(options());
    if (name === 'vite' && command[0] === process.execPath) {
        expect(command).toEqual([process.execPath, expect.stringMatching(/cli\.js$/), 'build']);
        expect(tool.serve(options())).toEqual([...command.slice(0, 2), ...serve.slice(1)]);
    } else {
        expect(command).toEqual(build);
        expect(tool.serve?.(options())).toEqual(serve);
    }
});

test.each([['webpack', 'rspack'], ['rollup', 'rolldown'], ['vite', 'next']])('selects between %s and %s', (first, second) => {
    configure(first);
    configure(second);
    expect(() => toolOf(project)).toThrow(/configs of/);
    for (const name of [first, second]) expect(toolOf(project, name).name).toBe(name);
});

test('a project can name its own command without a config', () => {
    const command = ['node', 'build.mjs'];
    expect(toolOf(project, command).build(options())).toEqual(command);
    expect(() => toolOf(project)).toThrow(/no config/);
});

test.each([[], ['node', ''], ['node', 3], [{ node: 'build.mjs' }]])('rejects invalid page arguments %j', (...words) => {
    expect(() => toolOf(project, words)).toThrow(/no tool/);
});

// A package manager links a package's command into node_modules/.bin, on Windows as a .cmd, which cmd.exe alone runs.
test("starts a command of the project's node_modules/.bin with its arguments as given, and names one it lacks", async () => {
    const bin = upath.join(project.root, 'node_modules/.bin');
    const script = upath.join(project.root, 'tell.cjs');
    fs.mkdirSync(bin, { recursive: true });
    fs.writeFileSync(script, "require('node:fs').writeFileSync('told.json', JSON.stringify(process.argv.slice(2)));");
    fs.writeFileSync(upath.join(bin, 'tell'), `#!/bin/sh\nexec "${process.execPath}" "${script}" "$@"\n`, { mode: 0o755 });
    fs.writeFileSync(upath.join(bin, 'tell.cmd'), `@"${process.execPath}" "${script}" %*\r\n`);
    const args = ['plain', 'with space', 'a&b', '50%'];
    await expect(start(project, ['tell', ...args], { stdio: 'ignore' }).ended).resolves.toBe(0);
    expect(JSON.parse(fs.readFileSync(upath.join(project.root, 'told.json'), 'utf8'))).toEqual(args);
    await expect(start(project, ['absent'], { stdio: 'ignore' }).ended).rejects.toThrow('there is no absent here');
});

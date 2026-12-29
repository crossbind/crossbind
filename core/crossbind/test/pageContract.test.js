import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import upath from 'upath';
import { afterEach, beforeEach, expect, test } from 'vitest';
import { makeRoot, writeFiles } from './libraryTree.js';
import assertPageFolder from '../src/integration/pageFolder.js';
import { toolOf, pageOutputs, pageAsked, askedOf, assertPage } from '../src/page/build.js';
import { checkCommands } from '../src/run/extensionCommands.js';
import { runToEnd, startProgram } from '../src/page/session.js';
import { outputsOf } from '../src/config/outputs.js';

const cli = upath.resolve(import.meta.dirname, '../src/cli.js');
const plugin = pathToFileURL(upath.resolve(import.meta.dirname, '../src/integration/page.js')).href;
let root;
const run = (...args) => spawnSync(process.execPath, [cli, ...args], { cwd: root, encoding: 'utf8', timeout: 10000 });

beforeEach(() => {
    root = makeRoot();
    writeFiles(root, {
        'package.json': { name: 'notes', type: 'module', version: '1.0.0' },
        'crossbind.config.js': `import fs from 'node:fs';
const notes = {
    contract: 13, name: 'notes', root: import.meta.dirname,
    commands: {
        result: { help: 'return a code', args: { code: { help: 'the code' } }, run({ args }) {
            if (args.code === 'error') throw new Error('notes failed');
            return Number(args.code);
        } },
        open: { platform: true, help: 'open notes',
            args: { file: { help: 'first file' }, more: { help: 'other files', isList: true, isOptional: true } },
            options: { theme: { help: 'theme', default: 'plain' }, quiet: { help: 'quiet', isFlag: true } },
            run({ args, options, words, platform, project }) { console.log(JSON.stringify({ args, options, words, platform, name: project.name })); }
        },
        made: { platform: true, help: 'make the page alone', async run({ output }) {
            const { product, page } = await output('kiosk');
            const dir = await page();
            console.log(JSON.stringify({ product, page: fs.readFileSync(dir + '/index.html', 'utf8') }));
        } },
        keep: { help: 'keep a note open', options: { signal: { help: 'the signal that ends the command' } }, run({ options }) {
            const waiting = setInterval(() => {}, 1000);
            let end;
            const ended = new Promise((resolve) => { end = resolve; }).finally(() => clearInterval(waiting));
            setTimeout(() => (options.signal ? process.kill(process.pid, options.signal) : end(3)));
            return { ended, close() { console.log('closed'); end(0); } };
        } },
    },
    outputs: { kiosk: {
        runsOn: ({ platform }) => platform === 'wasm', page: true, forms: { wasm: ['kiosk'] },
        product: { facts: ({ platform, buildType }) => ({ id: 'org.example.' + platform, nativePart: buildType }) },
        assemble({ page, work }) {
            fs.cpSync(page, work + '/kiosk', { recursive: true });
            return { kiosk: { name: 'demo.kiosk', form: 'kiosk' } };
        },
    } },
};
export default { extensions: [notes], outDir: 'release', output: 'kiosk', platforms: ['wasm'], page: [process.execPath, 'make.js'] };
`,
        'make.js': `import fs from 'node:fs';
import page from '${plugin}';
const dir = page.into('dist');
fs.writeFileSync(dir + '/index.html', JSON.stringify([process.env.CROSSBIND_PLATFORM, ...process.argv.slice(2)]));
page.written(dir);
`,
    });
});
afterEach(() => fs.rmSync(root, { recursive: true, force: true }));

test('a command receives named arguments, defaults and the separate tool command line', () => {
    const result = run('notes', 'open', 'one', 'two', 'three', '--quiet', '--', '--mode', 'staging');
    expect(result.status, result.stderr).toBe(0);
    expect(JSON.parse(result.stdout.trim())).toEqual({
        name: 'notes', platform: 'wasm', words: ['--mode', 'staging'], options: { theme: 'plain', quiet: true },
        args: { file: 'one', more: ['two', 'three'] },
    });
    expect(run('notes', 'open').status).toBe(1);
    expect(run('notes', 'open', 'one', '--typo').status).toBe(1);
    expect(run('notes', 'open', 'one', '-p', 'wasm,linux').status).toBe(1);
});

test('an outside output assembles the page once it is ready', () => {
    const result = run('build', '--', '--mode', 'staging');
    expect(result.status, result.stderr).toBe(0);
    expect(fs.readFileSync(upath.join(root, 'release/demo.kiosk/index.html'), 'utf8')).toBe('["wasm","--mode","staging"]');
});

test("a command makes an output's page alone, as a release's, and reads what its product is", () => {
    const result = run('notes', 'made', '-p', 'wasm', '--', '--mode', 'staging');
    expect(result.status, result.stderr).toBe(0);
    expect(JSON.parse(result.stdout.trim())).toEqual({
        product: { name: 'notes', version: '1.0.0', id: 'org.example.wasm', nativePart: 'release' }, page: '["wasm","--mode","staging"]',
    });
    expect(fs.existsSync(upath.join(root, 'release'))).toBe(false);
});

test('a tool cannot report a page before it declares a safe destination', () => {
    writeFiles(root, { 'make.js': `import page from '${plugin}'; page.written('dist');` });
    expect(run('build').stderr).toContain('api.page.into');
});

test('folder checks handle case, nested names and dangling links before a write', () => {
    const check = outDir => assertPageFolder(upath.join(root, 'Dist'), { project: root, outDir: upath.join(root, outDir), tool: 'builder' });
    expect(() => check('dist/..apps')).toThrow(/release/);
    expect(() => check('dist-other')).not.toThrow();
    if (process.platform !== 'win32') {
        fs.symlinkSync('dist/apps', upath.join(root, 'release'));
        expect(() => check('release')).toThrow(/another outDir/);
    }
});

test('the opener gets a single value with the identity of its provider and parent', () => {
    const values = [1, 2];
    const output = { runsOn: () => true, assemble() {} };
    const spec = outputsOf([{ name: 'one', opens: ['one:item'], outputs: { example: output } },
        { name: 'two', root, by: 'parent', gives: { 'one:item': values } }]).get('example')[0];
    expect(spec.given['one:item']).toEqual([{ name: 'two', root, by: 'parent', value: values }]);
    expect(() => outputsOf([{ name: 'one', outputs: { example: { ...output, page: { typo: true } } } }])).toThrow(/page/);
});

test.each([true, false])('the command closes a program even when it fails (%s)', async fail => {
    let program;
    const result = runToEnd(async () => {
        program = startProgram(process.execPath, ['-e', 'setInterval(() => {}, 1000)'], { stdio: 'ignore' });
        if (fail) throw new Error('failed command');
    });
    if (fail) await expect(result).rejects.toThrow('failed command');
    else await result;
    expect(program.child.exitCode ?? program.child.signalCode).not.toBeNull();
});

test.skipIf(process.platform === 'win32')('a signal to the command stops its own child before another one starts', () => {
    const session = pathToFileURL(upath.resolve(import.meta.dirname, '../src/page/session.js')).href;
    const result = spawnSync(process.execPath, ['--input-type=module', '-e', `
        import { runToEnd, startProgram } from '${session}';
        process.exitCode = await runToEnd(async () => {
            const child = startProgram(process.execPath, ['-e', 'setTimeout(() => {}, 4000)'], { stdio: 'ignore' });
            process.kill(process.pid, 'SIGTERM');
            console.log(await child.ended);
            startProgram(process.execPath, ['-e', 'console.log("started")'], { stdio: 'inherit' });
        });
    `], { cwd: root, encoding: 'utf8', timeout: 8000 });
    expect(result.status, result.stderr).toBe(143);
    expect(result.stdout.trim()).toBe('143');
});

test.skipIf(process.platform === 'win32')('a signal closes what a command left open, and what ends by itself gives the command its code', () => {
    const stopped = run('notes', 'keep', '--signal', 'SIGTERM');
    expect([stopped.stdout.trim(), stopped.status], stopped.stderr).toEqual(['closed', 143]);
    const ended = run('notes', 'keep');
    expect([ended.stdout.trim(), ended.status], ended.stderr).toEqual(['', 3]);
});

test.each(['vite', 'webpack', 'rspack', 'rollup', 'rolldown', 'next', 'rsbuild'])('tool selection and messages use %s', name => {
    const project = { root };
    writeFiles(root, { [name + '.config.js']: '' });
    const tool = toolOf(project);
    expect(tool.name).toBe(name);
    if (name === 'rspack' || name === 'rolldown') {
        expect(tool.build({ project })[0]).toBe(name);
        writeFiles(root, { 'vite.config.js': '' });
        expect(toolOf(project, name).name).toBe(name);
        expect(toolOf(project, name === 'rspack' ? 'webpack' : 'rollup').name).toBe(name);
    }
});

test('two detected tools need a choice, and an explicit script needs no installed tool', () => {
    const project = { root };
    expect(() => toolOf(project)).toThrow(/no config/);
    expect(toolOf(project, ['node', 'page.mjs']).build()).toEqual(['node', 'page.mjs']);
    writeFiles(root, { 'vite.config.ts': '', 'next.config.mjs': '' });
    expect(() => toolOf(project)).toThrow(/configs/);
    expect(toolOf(project, 'next').name).toBe('next');
    expect(() => toolOf(project, 'missing')).toThrow(/no tool/);
});

test('page discovery includes any platform that needs the page and lists its output once', () => {
    expect(pageOutputs({ outputs: {
        app: [{}, { page: true }, { page: { glue: 'host.js' } }],
        library: {}, kiosk: { page: true },
    } })).toEqual(['app', 'kiosk']);
});

test('each local page uses its own source unless the project chooses one for all outputs', () => {
    const kit = pathToFileURL(upath.resolve(import.meta.dirname, '../src/kit/page.js')).href;
    writeFiles(root, {
        'first/index.html': 'one',
        'second/index.html': 'two',
        'crossbind.config.js': `import { localPage } from '${kit}';
            const names = ['first', 'second'];
            export default {
                platforms: ['wasm'], output: names, outDir: 'release',
                extensions: names.map(name => localPage({
                    name, source: import.meta.dirname + '/' + name, files: ['index.html'],
                })),
            };`,
    });
    const project = { root };
    expect(toolOf(project, undefined, 'first').name).toBe('first');
    expect(toolOf(project, 'first', 'second').name).toBe('first');
    expect(toolOf(project, ['node', 'make.js'], 'second').build()).toEqual(['node', 'make.js']);
    expect(() => toolOf(project, undefined, 'unrelated')).toThrow(/configs/);
    const built = run('build');
    expect(built.status, built.stderr).toBe(0);
    const read = name => fs.readFileSync(upath.join(root, 'release', name, 'index.html'), 'utf8');
    expect(read('first')).toBe('one');
    expect(read('second')).toBe('two');
    writeFiles(root, { 'second/index.html': 'updated' });
    const filtered = run('build', '-o', 'second');
    expect(filtered.status, filtered.stderr).toBe(0);
    expect(read('first')).toBe('one');
    expect(read('second')).toBe('updated');
});

test('a static output does not claim the page of a project with a bundler', () => {
    const kit = pathToFileURL(upath.resolve(import.meta.dirname, '../src/kit/page.js')).href;
    writeFiles(root, {
        'static/index.html': 'offline',
        'crossbind.config.js': `import { localPage } from '${kit}';
            export default { extensions: [
                localPage({ name: 'offline', source: import.meta.dirname + '/static', files: ['index.html'] }),
                localPage({ name: 'viewer', root: import.meta.dirname, files: ['index.html'] }),
            ] };`,
    });
    const project = { root };
    // The only page tool can still supply a sibling that has no source of its own.
    expect(toolOf(project, undefined, 'viewer').name).toBe('offline');
    writeFiles(root, { 'vite.config.js': '' });
    expect(toolOf(project, undefined, 'offline').name).toBe('offline');
    const viewer = toolOf(project, undefined, 'viewer');
    expect(viewer.name).toBe('vite');
    // Preview asks for the project's page without choosing an output.
    expect(toolOf(project).name).toBe('vite');
    expect(viewer.serve({ project, port: 1234, host: 'localhost' })).toContain('--strictPort');
    expect(toolOf(project, 'offline', 'viewer').name).toBe('offline');
    expect(toolOf(project, 'vite', 'offline').name).toBe('vite');
    writeFiles(root, { 'next.config.mjs': '' });
    expect(() => toolOf(project, undefined, 'viewer')).toThrow(/configs of (vite and next|next and vite),/);
    expect(toolOf(project, undefined, 'offline').name).toBe('offline');
});

test('an output tells its page and license collector which target is being built', async () => {
    const output = { name: 'kiosk', page: true, extension: { root } };
    const plan = { output, platform: 'macos', jobs: [{ target: { platform: 'darwin', arch: 'arm64', runtime: 'mt' } }] };
    expect(await pageAsked(plan)).toEqual({ name: 'kiosk-macos', platform: 'macos', output: 'kiosk' });
    output.page = { glue: 'host.js' };
    const asked = await pageAsked(plan);
    expect(upath.normalize(asked.glue)).toBe(upath.join(root, 'host.js'));
    expect(asked.target).toEqual(plan.jobs[0].target);
});

test('only the page consumes the words, even in a mixed upload', () => {
    const without = { output: {} };
    expect(() => assertPage(['--mode', 'staging'], [without])).toThrow(/no page/);
    expect(() => assertPage(['--mode', 'staging'], [without, { output: { page: true } }])).not.toThrow();
    expect(() => assertPage([], [without])).not.toThrow();
});

test('build and upload name the separator for a misplaced bundler option', () => {
    for (const command of ['build', 'upload']) {
        const result = run(command, '--mode', 'staging');
        expect(result.status).toBe(1);
        expect(result.stderr).toContain(' -- --mode staging');
    }
});

test('an extension command returns its own code or reports its exception', () => {
    expect(run('notes', 'open', 'a', '--mode', 'staging').stderr).toContain(' -- --mode staging');
    expect(run('notes', 'result', '3').status).toBe(3);
    const failed = run('notes', 'result', 'error');
    expect(failed.status).toBe(1);
    expect(failed.stderr).toContain('notes failed');
    expect(run('notes', 'result', '3', 'extra').status).toBe(1);
    expect(run('notes', 'open', 'a', '--theme', 'a', '--theme', 'b').status).toBe(1);
});

test.each([
    [{ help: '' }, /no help/],
    [{ run: 1 }, /no run/],
    [{ platform: 'macos' }, /platform: true/],
    [{ alias: 'bad' }, /alias/],
    [{ args: { files: { isList: true }, extra: {} } }, /takes a list/],
    [{ args: { first: { isOptional: true }, next: {} } }, /needs next/],
    [{ platform: true, options: { arch: { help: 'my arch' } } }, /own/],
])('rejects invalid command descriptions %o', (fields, message) => {
    const command = { help: 'help', run() {}, ...fields };
    expect(() => checkCommands([], [{ name: 'notes', commands: { show: command } }])).toThrow(message);
});

test('the page runs once per platform before assembly, even for multiple machines', () => {
    const path = upath.join(root, 'crossbind.config.js');
    const source = fs.readFileSync(path, 'utf8').replace("platform === 'wasm'", 'true')
        .replace("wasm: ['kiosk']", "linux: ['kiosk'], linuxmusl: ['kiosk']")
        .replace("['wasm']", "['linux', 'linuxmusl']")
        .replace("name: 'demo.kiosk'", "name: platform + '.kiosk'")
        .replace('assemble({ page, work }) {', "assemble({ page, work, platform }) { fs.appendFileSync('order', 'assemble ' + platform + '\\n');");
    writeFiles(root, {
        'crossbind.config.js': source,
        'make.js': fs.readFileSync(upath.join(root, 'make.js'), 'utf8') + "\nfs.appendFileSync('order', 'page ' + process.env.CROSSBIND_PLATFORM + '\\n');",
    });
    const result = run('build', '-a', 'x64,arm64');
    expect(result.status, result.stderr).toBe(0);
    const lines = fs.readFileSync(upath.join(root, 'order'), 'utf8').trim().split('\n');
    expect(lines.slice(0, 2).sort()).toEqual(['page linux', 'page linuxmusl']);
    expect(lines.slice(2).sort()).toEqual(['assemble linux', 'assemble linuxmusl']);
});

test('preflight stops the build before the page command', () => {
    writeFiles(root, { 'make.js': "import fs from 'node:fs'; fs.writeFileSync('ran', 'bad');" });
    expect(run('build', '-o', 'unknown').status).toBe(1);
    expect(fs.existsSync(upath.join(root, 'ran'))).toBe(false);
});

test.each([0, 3])('the output does not assemble when a tool exits with %i without a page', status => {
    writeFiles(root, { 'make.js': 'process.exit(' + status + ');' });
    const result = run('build');
    expect(result.status).toBe(1);
    expect(result.stderr).toContain(status ? 'ended with 3' : 'wrote no page');
    expect(fs.existsSync(upath.join(root, 'release/demo.kiosk'))).toBe(false);
});

test.each([
    ['/app', '/app'], ['/app/', '/app/'], ['https://cdn.invalid/app/', '/app/'], ['//cdn.invalid//app/', '/app/'],
])('the local dev server reports the precise path for %s without changing host', (at, expected) => {
    const record = upath.join(root, 'served.json');
    const result = spawnSync(process.execPath, ['--input-type=module', '-e', `import page from '${plugin}'; page.served(${JSON.stringify(at)});`], {
        cwd: root, encoding: 'utf8', env: { ...process.env, CROSSBIND_PAGE: JSON.stringify({ record }) },
    });
    expect(result.status, result.stderr).toBe(0);
    expect(JSON.parse(fs.readFileSync(record, 'utf8'))).toEqual({ at: expected });
});

test.each([['webpack', 'rspack', 'webpack-cli'], ['rollup', 'rolldown', 'rollup']])(
    '%s and %s together need a choice that both build and serve honor', (first, second, executable) => {
        const project = { root };
        writeFiles(root, { [first + '.config.mjs']: '', [second + '.config.mjs']: '' });
        expect(() => toolOf(project)).toThrow(/configs/);
        for (const [name, bin] of [[first, executable], [second, second]]) {
            const tool = toolOf(project, name);
            expect(tool.name).toBe(name);
            expect(tool.build({ project })[0]).toBe(bin);
            if (first === 'webpack') expect(tool.serve({ project, port: 1234, host: 'localhost' })[0]).toBe(bin);
        }
    },
);

test('the names app and node on third-party outputs do not add host or Node licenses', async () => {
    const api = pathToFileURL(upath.resolve(import.meta.dirname, '../src/integration/readyApi.js')).href;
    const helper = upath.resolve(import.meta.dirname, '../src/licenses/core.js');
    const script = `import api from '${api}';
        const asset = await api().licenses([${JSON.stringify(helper)}]);
        console.log(JSON.stringify(JSON.parse(asset.source).map(item => item.name)));`;
    const list = async (name, page = true, host) => {
        const output = { name, page, extension: { root, host } };
        const jobs = [{ target: { platform: 'darwin', arch: 'arm64', runtime: 'mt' } }];
        const asked = await pageAsked({ output, platform: 'wasm', jobs, config: { paths: { build: root } } });
        const env = askedOf({ project: { root }, paths: {} }, { name: 'demo' }, asked);
        const result = spawnSync(process.execPath, ['--input-type=module', '-e', script], {
            cwd: root, encoding: 'utf8', env: { ...process.env, ...env },
        });
        expect(result.status, result.stderr).toBe(0);
        return JSON.parse(result.stdout.trim().split('\n').at(-1));
    };
    const plain = await list('kiosk');
    expect(plain).toContain('crossbind');
    expect(await list('app')).toEqual(plain);
    expect(await list('node')).toEqual(plain);

    // A project may also have an app extension. Only its own page uses its host's licenses.
    const app = pathToFileURL(upath.resolve(import.meta.dirname, '../../../extensions/app/index.js')).href;
    writeFiles(root, { 'crossbind.config.js': `import app from '${app}';
        export default { extensions: [app()], outDir: 'release', output: 'app', platforms: ['macos'] };` });
    const page = { glue: 'host.js' };
    expect(await list('kiosk', page)).not.toContain('hermes');
    expect(await list('kiosk', page, async () => ({ bundle() {} }))).toContain('hermes');
}, 20000);

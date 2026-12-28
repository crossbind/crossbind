import fs from 'node:fs';
import { execFileSync, spawnSync } from 'node:child_process';
import upath from 'upath';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { makeRoot, writeFiles } from './libraryTree.js';
import { outputFor, outputsOf } from '../src/config/outputs.js';
import { selectJobs } from '../src/config/jobs.js';
import { settingsFor } from '../src/config/settings.js';
import { destination, fingerprint, publish } from '../src/build/files.js';
import { environment } from '../../../extensions/wasi-cli/start.mjs';
import node from '../../../extensions/node/index.js';

let root;
beforeEach(() => { root = makeRoot(); });
afterEach(() => fs.rmSync(root, { recursive: true, force: true }));

const output = { runsOn: ({ machine }) => machine.os === 'macos', build: () => [] };

test('an outside output selects by machine and gets only its channel and adapters', () => {
    writeFiles(root, { 'adapter.js': 'export default {}', 'part.cpp': '' });
    const extensions = [
        { name: 'outside', root, opens: ['x:part'], outputs: { shared: output } },
        { name: 'contributor', root, gives: { 'x:part': { word: 'hi' } },
            adapters: [{ output: ['shared', 'browser'], module: 'adapter.js', sources: ['part.cpp'], linkFlags: ['-lm'] }] },
    ];
    const jobs = selectJobs({ output: 'shared', platforms: ['macos'], extensions });
    expect(jobs.map(job => job.arch).sort()).toEqual(['arm64', 'x64']);
    expect(outputFor(outputsOf(extensions), jobs[0])).toMatchObject({
        given: { 'x:part': [{ name: 'contributor', root, by: null, value: { word: 'hi' } }] },
        adapters: [{ module: root + '/adapter.js', sources: [root + '/part.cpp'], linkFlags: ['-lm'] }],
    });
    expect(() => selectJobs({ output: 'shared', platforms: ['linux'], extensions })).toThrow(/shared|linux/);
});

test('a project can replace one built-in implementation and keep its siblings', () => {
    const extensions = [{ name: 'browser', outputs: { browser: output } }];
    expect(selectJobs({ platforms: ['macos'], output: 'browser', extensions })).toHaveLength(2);
    expect(() => selectJobs({ platforms: ['wasm'], output: 'browser', extensions })).toThrow(/browser|wasm/);
    expect(selectJobs({ platforms: ['wasm'], output: 'edge', extensions })).toHaveLength(1);
});

test('two ways to make a file must not overlap and an adapter must have a consumer and files', () => {
    expect(() => selectJobs({ platforms: ['macos'], output: 'shared', extensions: [{ outputs: { shared: [output, output] } }] })).toThrow(/more than one/);
    expect(() => outputsOf([{ adapters: [{ output: 'nobody' }] }])).toThrow(/unknown output/);
    expect(() => outputsOf([{ root, adapters: [{ output: 'edge', module: 'absent' }] }])).toThrow(/absent/);
    expect(() => outputsOf([{ outputs: { broken: { runsOn: () => true } } }])).toThrow(/assemble/);
});

test('only a product that owns its native inputs can opt out of the project build', () => {
    const product = {};
    const of = fields => () => outputsOf([{ name: 'shell', outputs: { shell: { ...output, native: false, ...fields } } }]);
    expect(of({ product })).not.toThrow();
    for (const fields of [{}, { product, compiles: true }, { product, binding: {} }, { product, native: 'false' }]) {
        expect(of(fields)).toThrow(/shell\.native/);
    }
});

test('a folder of the project is written by an output with a product or a page, from a folder and its files', () => {
    const files = () => ({});
    const of = (into, fields = { product: {} }) => () => outputsOf([{ name: 'shell', outputs: { shell: { ...output, ...fields, into } } }]);
    expect(of({ folder: 'plugins/shell', files })).not.toThrow();
    expect(of({ folder: 'plugins/shell', files }, { page: true, assemble: () => ({}) })).not.toThrow();
    expect(of({ folder: 'plugins/shell', files }, {})).toThrow('crossbind: shell.into needs a product or a page.');
    for (const into of ['plugins/shell', { folder: 'plugins/shell' }, { files }, { folder: 'plugins/shell', files, also: true }]) {
        expect(of(into)).toThrow('crossbind: shell.into must give a folder and files.');
    }
});

test('a cache hit restores a missing file and leaves the other output alone', async () => {
    const work = root + '/build';
    const outDir = root + '/dist';
    writeFiles(work, { 'file.txt': 'hello', 'private.txt': 'keep this private' });
    writeFiles(outDir, { 'data/shared.txt': 'a sibling' });
    const make = vi.fn(() => ({ 'file.txt': 'data/mine.txt' }));
    const step = { work, outDir, inputs: ['v1'] };
    await publish(step, make);
    fs.unlinkSync(outDir + '/data/mine.txt');
    await publish(step, make);
    expect(make).toHaveBeenCalledOnce();
    expect(fs.readFileSync(outDir + '/data/mine.txt', 'utf8')).toBe('hello');
    expect(fs.existsSync(outDir + '/private.txt')).toBe(false);
    await publish({ ...step, inputs: ['v2'] }, () => []);
    expect(fs.readdirSync(outDir + '/data')).toEqual(['shared.txt']);
});

test('a work folder copies what its twin made from the same inputs instead of making it again', async () => {
    const line = root + '/build/outputs/browser';
    const page = root + '/build/page/outputs/browser';
    writeFiles(line, { 'module.wasm': 'bytes', 'nested/module.js': 'loader' });
    const step = { inputs: ['v1'] };
    await publish({ ...step, work: line, outDir: root + '/dist' }, () => ({ 'module.wasm': 'module.wasm', 'nested/module.js': 'module.js' }));
    const make = vi.fn(() => { throw new Error('made again'); });

    const copied = await publish({ ...step, work: page, outDir: root + '/site', twin: line }, make);

    expect(make).not.toHaveBeenCalled();
    expect(copied.map(({ file, to }) => [file, to])).toEqual([[page + '/module.wasm', 'module.wasm'], [page + '/nested/module.js', 'module.js']]);
    expect(fs.readFileSync(root + '/site/module.js', 'utf8')).toBe('loader');
    // The copy is its own folder's cache from now on, whatever happens to the twin.
    fs.rmSync(line, { recursive: true });
    expect(await publish({ ...step, work: page, outDir: root + '/site', twin: line }, make)).toEqual(copied);
});

test('a twin made from other inputs, changed since or holding a file outside itself is made again', async () => {
    const line = root + '/build/outputs/browser';
    const page = root + '/build/page/outputs/browser';
    writeFiles(root, { 'outside.txt': 'shared' });
    const twinMade = async (made, inputs = ['v1']) => {
        fs.rmSync(root + '/build', { recursive: true, force: true });
        writeFiles(line, { 'module.wasm': 'bytes' });
        await publish({ work: line, outDir: root + '/dist', inputs }, () => made);
    };
    const pageMakes = async () => {
        const make = vi.fn(() => ({ 'module.wasm': 'module.wasm' }));
        writeFiles(page, { 'module.wasm': 'page bytes' });
        await publish({ work: page, outDir: root + '/site', inputs: ['v1'], twin: line }, make);
        return make.mock.calls.length === 1 && fs.readFileSync(root + '/site/module.wasm', 'utf8') === 'page bytes';
    };

    await twinMade({ 'module.wasm': 'module.wasm' }, ['v0']);
    expect(await pageMakes()).toBe(true);
    await twinMade({ 'module.wasm': 'module.wasm' });
    fs.writeFileSync(line + '/module.wasm', 'edited');
    expect(await pageMakes()).toBe(true);
    await twinMade({ 'module.wasm': 'module.wasm', [root + '/outside.txt']: 'outside.txt' });
    expect(await pageMakes()).toBe(true);
});

test('targets that share a library give its data once, and two different files under one name stop the build', async () => {
    writeFiles(root, { 'st/proj.db': 'projections', 'mt/proj.db': 'projections', 'mt/grid.tif': 'grid' });
    const step = { work: root + '/build', outDir: root + '/dist' };
    const make = () => ({ [root + '/st']: 'data/proj', [root + '/mt']: 'data/proj' });
    const files = await publish({ ...step, inputs: ['v1'] }, make);
    expect(files.map(({ to }) => to)).toEqual(['data/proj/proj.db', 'data/proj/grid.tif']);
    expect(fs.readFileSync(root + '/dist/data/proj/proj.db', 'utf8')).toBe('projections');
    writeFiles(root, { 'mt/proj.db': 'other projections' });
    await expect(publish({ ...step, inputs: ['v2'] }, make)).rejects.toThrow('crossbind: duplicate output data/proj/proj.db.');
});

test('only the configured output directory is excluded from a containing input', () => {
    const output = root + '/release';
    writeFiles(root, { 'game/release/assets': 'one', 'release/binary': 'old' });
    const project = fingerprint(root, output);
    const direct = fingerprint(output, output);
    writeFiles(root, { 'release/binary': 'new' });
    expect(fingerprint(root, output)).toBe(project);
    expect(fingerprint(output, output)).not.toBe(direct);
    writeFiles(root, { 'game/release/assets': 'two' });
    expect(fingerprint(root, output)).not.toBe(project);
});

test('an invalid destination or a symlink cannot redirect an output', () => {
    for (const file of ['.', '..', 'x/../name', 'C:\\dir', '/outside', '..\\outside']) expect(() => destination(root, file)).toThrow();
    const out = upath.join(root, 'out');
    fs.mkdirSync(out);
    fs.symlinkSync(root, out + '/away', 'junction');
    expect(() => destination(out, 'away/file')).toThrow(/publish/);
});

test('the WASI guest sees selected values, under data paths and over defaults', () => {
    const host = { LANG: 'tr', DEMO_SIZE: '5', DEMO_DATA: '/host', SECRET: 'hidden', TMPDIR: '/host/tmp' };
    const defaults = { DEMO_SIZE: '3', DEMO_DATA: '_CROSSBIND_DATA_PATH_/demo', THIRD: 'keep' };
    expect(environment(defaults, ['LANG', 'DEMO_*'], host)).toEqual({ DEMO_SIZE: '5', DEMO_DATA: '/data/demo', THIRD: 'keep', LANG: 'tr' });
    expect(environment({}, ['*'], host)).toEqual(host);
    expect(() => settingsFor({ passEnv: () => ['*'] }, {}, { library: true })).toThrow(/passEnv/);
    expect(() => settingsFor({ passEnv: ['X*Y'] }, {})).toThrow(/passEnv/);
});

test('an assemble-only output gets every selected machine, restores its files and reuses the result', () => {
    writeFiles(root, {
        'package.json': { name: 'example', type: 'module' },
        'crossbind.config.mjs': `import fs from 'node:fs';
            export default {
                platforms: ['wasm'], output: 'inventory', arch: ['wasm32', 'wasm64'], threading: 'st',
                extensions: [{ name: 'outside', contract: 13, root: import.meta.dirname, outputs: { inventory: {
                    runsOn: ({machine}) => machine.os === 'emscripten',
                    assemble({ work, targets }) {
                        fs.appendFileSync(work + '/inventory.txt', targets.map(item => item.arch).sort().join(','));
                        return ['inventory.txt'];
                    }
                } } }]
            };`,
    });
    const build = () => execFileSync(process.execPath, [upath.resolve(import.meta.dirname, '../src/cli.js'), 'build'], { cwd: root });
    const file = root + '/dist/inventory.txt';
    build();
    expect(fs.readFileSync(file, 'utf8')).toBe('wasm32,wasm64');
    fs.unlinkSync(file);
    build();
    expect(fs.readFileSync(file, 'utf8')).toBe('wasm32,wasm64');
});

test.each(['node', 'edge'])('%s only writes an entry for the single-thread wasm32 release', name => {
    const [output] = outputsOf().get(name);
    const release = { arch: 'wasm32', machine: { name: 'wasm-wasm32' }, threading: 'st', buildType: 'release' };
    const entry = targets => output.entry({ project: { name: 'demo' }, targets });
    const debug = { ...release, buildType: 'debug' };
    for (const other of [debug, { ...release, threading: 'mt' }, { ...release, arch: 'wasm64' }]) {
        expect(entry([other])?.file).toBeUndefined();
        expect(entry([other, release]).file).toBe(name + '/wasm.mjs');
        expect(entry([other, release]).imports.join(' ')).toContain('wasm32-st-release');
    }
    // A debug binary still needs the imported code even though it publishes no entry.
    if (name === 'node') expect(entry([debug]).hooks).toBe(true);
});

test('the Node module provides XMLHttpRequest only for Emscripten fetch', async () => {
    const { build } = node().outputs.node;
    for (const link of [[], ['-s', 'FETCH', '-sFETCH_SUPPORT_INDEXEDDB=0']]) {
        const [entry] = await build({
            project: { name: 'demo' }, machine: { name: 'wasm' }, buildType: 'release', threading: 'st',
            work: root, adapters: [], link, data: {}, toolchain: { buildEnv: { CXX: 'em++' }, compileFlags: [], linkFlags: [] },
            run(args) {
                fs.writeFileSync(upath.join(root, args[args.indexOf('-o') + 1]), 'export default () => new XMLHttpRequest();');
            },
        });
        expect(fs.readFileSync(upath.join(root, entry), 'utf8').includes("require('xhr2')")).toBe(link.includes('FETCH'));
    }
});

test.each(['release', 'debug'])('WASI commands and HTTP reactors link separately in %s', buildType => {
    const outputs = outputsOf();
    const project = { name: 'demo' };
    const machine = { os: 'wasi', name: 'wasi-wasm32' };
    for (const output of ['wasi-cli', 'wasi-http']) {
        const run = vi.fn();
        const spec = outputFor(outputs, { machine, output });
        const toolchain = { buildEnv: { CXX: 'clang++' }, compileFlags: ['--target=wasm32-wasip3'], linkFlags: ['-lm'] };
        const files = spec.build({ project, machine, threading: 'st', buildType, toolchain, link: ['source.a'], work: root, run });
        const reactor = output === 'wasi-http';
        expect(files).toEqual([`demo-wasi-wasm32-st-${buildType}${reactor ? '.http' : ''}.wasm`]);
        const [command] = run.mock.calls[0];
        expect(command.slice(0, 3)).toEqual(['clang++', '--target=wasm32-wasip3', buildType === 'debug' ? '-O0' : '-O3']);
        expect(command.slice(-4)).toEqual(['source.a', '-lm', '-o', files[0]]);
        expect(command.includes('-mexec-model=reactor')).toBe(reactor);
        expect(command.some(arg => arg.endsWith('/crossbind_http.c'))).toBe(reactor);
    }
});

test.each([
    ['linuxmusl', 'linux', 'musl', 'demo.linuxmusl-x64'],
    ['windows', 'windows', 'gnu', 'demo.win32-x64.exe'],
    ['macos', 'macos', undefined, 'demo.darwin-x64'],
])('the executable on %s passes the ordered link and uses static linking only for musl', (platform, os, variant, file) => {
    const [job] = selectJobs({ platforms: [platform], arch: 'x64', output: 'executable' });
    expect(job.machine).toMatchObject({ os });
    const spec = outputFor(outputsOf(), job);
    const run = vi.fn();
    const files = spec.build({ ...job, project: { name: 'demo' }, link: ['project.a', 'dependency.a'], toolchain: {}, work: root, run });
    expect(files).toEqual([file]);
    expect(run.mock.calls[0][0]).toEqual(expect.arrayContaining([
        '-DCROSSBIND_LINK_ARGS=project.a;dependency.a', '-DCROSSBIND_COMMAND_FILE=' + file,
        '-DCROSSBIND_STATIC=' + (variant === 'musl' ? 'ON' : 'OFF'),
    ]));
});

test('several commands share a standalone WASI starter and ship data beside the component', () => {
    const spec = outputsOf().get('wasi-cli')[0];
    const programs = [{ name: 'suite', commands: ['one', 'two'], file: 'build/suite' }];
    expect(spec.programs({ programs })).toEqual({ 'build/suite': 'suite.wasm' });
    const data = { 'source/proj': 'proj' };
    const options = { env: { PROJ_DATA: '_CROSSBIND_DATA_PATH_/proj' }, passEnv: ['PROJ_DEBUG'] };
    const files = spec.assemble({ work: root, targets: [{ files: ['suite.wasm'], ...options }], programs, data });
    expect(Object.values(files).sort()).toEqual(['bin/crossbind-start.mjs', 'bin/one.mjs', 'bin/two.mjs', 'data/proj']);
    for (const command of programs[0].commands) {
        const text = fs.readFileSync(upath.join(root, command + '.mjs'), 'utf8');
        expect(text).toContain("from './crossbind-start.mjs'");
        expect(JSON.parse(text.match(/start\((.*)\);/)[1])).toEqual({ name: 'suite', command, ...options, data: ['proj'] });
    }
});

test('licenses asks the chosen output for every machine and lists a shared component once', () => {
    writeFiles(root, {
        'package.json': { name: 'example', type: 'module', private: true },
        'crossbind.config.mjs': `export default {
            platforms: ['linux'], output: 'outside',
            extensions: [{ name: 'custom', contract: 13, root: import.meta.dirname, outputs: { outside: {
                runsOn: ({machine}) => machine.os === 'linux',
                build() { throw new Error('licenses must not build'); },
                bundled: ({arch}) => ['shared', arch].map(name => ({ name, version: '1', license: 'MIT' })),
            } } }],
        };`,
    });
    execFileSync(process.execPath, [upath.resolve(import.meta.dirname, '../src/cli.js'), 'licenses', '--json'], { cwd: root });
    const rows = JSON.parse(fs.readFileSync(root + '/licenses.json', 'utf8'));
    expect(rows.map(row => row.name).filter(name => ['shared', 'x64', 'arm64'].includes(name)).sort()).toEqual(['arm64', 'shared', 'x64']);
});

test.each([false, true])('the native loader keeps target environments separate and resolves optional packages (%s)', async installed => {
    const spec = (await import('../../../extensions/node-addon/index.js')).default().outputs['node-addon'];
    const optionalDependencies = installed ? { 'demo-linux-x64': '1' } : {};
    writeFiles(root, { 'package.json': { name: 'demo', optionalDependencies } });
    const project = { name: 'demo', packageName: 'demo', root };
    const machines = ['linux-arm64', 'linux-x64'];
    const targets = machines.map(name => {
        const machine = { name };
        return { machine, buildType: 'release', package: spec.packaged({ project, machine }), files: [], env: { FROM: 'from-' + name } };
    });
    expect(targets.map(target => target.package)).toEqual([undefined, installed ? 'demo-linux-x64' : undefined]);
    const files = await spec.assemble({ project, targets, work: root, data: { 'a/file': 'demo/file' } });
    expect(files).toEqual({ 'demo.native.cjs': 'demo.native.cjs', 'a/file': 'data/demo/file' });
    const loader = fs.readFileSync(root + '/demo.native.cjs', 'utf8');
    expect(loader).toContain('from-linux-x64');
    expect(loader.includes('from-linux-arm64')).toBe(!installed);
    expect(loader.includes('demo-{platform}-{arch}')).toBe(installed);
    expect(loader).toContain('demo.{platform}-{arch}.node');
});

test('a bindings build on Linux keeps the library environment of optional addons built elsewhere', () => {
    writeFiles(root, {
        'package.json': {
            name: 'demo', type: 'module', dependencies: { paper: '1.0.0' },
            optionalDependencies: { 'demo-linux-x64': '1', 'demo-darwin-arm64': '1' },
        },
        'crossbind.config.mjs': `import paper from 'paper';
            export default { platforms: ['linux', 'macos'], output: 'node-addon', extensions: [paper()] };`,
        'node_modules/paper/package.json': { name: 'paper', version: '1.0.0', type: 'module', exports: './index.js', keywords: ['crossbind-extension'] },
        'node_modules/paper/index.js': `export default () => ({
            name: 'paper', contract: 13, root: import.meta.dirname,
            library: { env: ({ platform, arch }) => ({ PAPER_DATA: 'paper-' + platform + '-' + arch }) },
        });`,
        'node_modules/paper/dist/prebuilt/linux-x64-mt-release/lib/libpaper.a': '',
    });
    execFileSync(process.execPath, [upath.resolve(import.meta.dirname, '../src/cli.js'), 'build', '-p', 'linux', '-a', 'x64'], { cwd: root });
    const loader = fs.readFileSync(root + '/dist/demo.native.cjs', 'utf8');
    expect(loader).toContain('paper-linux-x64');
    expect(loader).toContain('paper-macos-arm64');
});

describe('data that the libraries of several machines bring', () => {
    const machines = ['linux-x64', 'linux-arm64'];
    // Libraries by name, each with its data's files on a machine, and an output that has one folder for every machine.
    const build = (libraries) => {
        const names = Object.keys(libraries);
        writeFiles(root, {
            'package.json': { name: 'demo', type: 'module', dependencies: Object.fromEntries(names.map(name => [name, '1.0.0'])) },
            'crossbind.config.mjs': `${names.map(name => `import ${name} from '${name}';`).join('\n')}
                const kiosk = { name: 'kiosk', contract: 13, root: import.meta.dirname, outputs: { kiosk: {
                    runsOn: ({ platform }) => platform === 'linux',
                    assemble: ({ data }) => Object.fromEntries(Object.entries(data).map(([from, to]) => [from, 'data/' + to])),
                } } };
                export default { platforms: ['linux'], output: 'kiosk', extensions: [${names.map(name => name + '()').join(', ')}, kiosk] };`,
        });
        for (const [name, filesOn] of Object.entries(libraries)) {
            writeFiles(root + '/node_modules/' + name, {
                'package.json': { name, version: '1.0.0', type: 'module', exports: './index.js', keywords: ['crossbind-extension'] },
                'index.js': `export default () => ({ name: '${name}', contract: 13, root: import.meta.dirname, library: { data: { share: 'paper' } } });`,
                ...Object.fromEntries(machines.flatMap(machine => Object.entries({ [`lib/lib${name}.a`]: '', ...filesOn(machine) })
                    .map(([file, text]) => [`dist/prebuilt/${machine}-mt-release/${file}`, text]))),
            });
        }
        return spawnSync(process.execPath, [upath.resolve(import.meta.dirname, '../src/cli.js'), 'build'], { cwd: root, encoding: 'utf8' });
    };
    const paper = machine => ({ 'share/paper.db': machine === 'linux-x64' ? '0.1' : '0.10000000000000001', [`share/${machine}.so`]: machine });

    test('is one copy, with the files only one machine has', () => {
        const result = build({ paper });

        expect(result.status, result.stderr).toBe(0);
        const data = root + '/dist/data/paper/';
        expect(fs.readdirSync(data).sort()).toEqual([...machines.map(machine => machine + '.so'), 'paper.db'].sort());
        expect(['0.1', '0.10000000000000001']).toContain(fs.readFileSync(data + 'paper.db', 'utf8'));
    });

    test('stops the build where two libraries of one machine differ in a file', () => {
        const result = build({ paper, ink: () => ({ 'share/paper.db': 'ink' }) });

        expect(result.stderr).toContain('crossbind: duplicate output data/paper/paper.db.');
        expect(result.status).toBe(1);
    });
});

test('staging preserves unnamed files on cache hits and checks their contents before assembly', async () => {
    const step = { work: root + '/work', outDir: root + '/release', inputs: ['v1'], stageOnly: true };
    const make = vi.fn(() => {
        writeFiles(step.work, { 'one.bin': 'payload', extra: 'bits' });
        return { 'one.bin': 'public.bin', extra: { form: 'symbols' } };
    });
    const made = await publish(step, make);
    expect(await publish(step, make)).toEqual(made);
    expect(make).toHaveBeenCalledTimes(1);
    expect(fs.existsSync(step.outDir)).toBe(false);
    fs.writeFileSync(step.work + '/extra', 'changed');
    expect(await publish(step, make)).toEqual(made);
    expect(make).toHaveBeenCalledTimes(2);
});

import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import upath from 'upath';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { makeRoot, writeFiles } from './libraryTree.js';
import { outputFor, outputsOf } from '../src/config/outputs.js';
import { selectJobs } from '../src/config/jobs.js';
import { settingsFor } from '../src/config/settings.js';
import { destination, publish } from '../src/build/files.js';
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

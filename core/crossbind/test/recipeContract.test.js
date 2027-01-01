import fs from 'node:fs';
import { afterEach, beforeEach, expect, test } from 'vitest';
import { makeRoot, writeFiles } from './libraryTree.js';
import * as kit from '../src/kit/index.js';
import { prepareRecipe, runRecipe, withRecipeSources } from '../src/actions/recipe.js';

let root;
beforeEach(() => {
    root = makeRoot();
    writeFiles(root, { 'input/a': 'one one', 'b': 'two' });
});
afterEach(() => fs.rmSync(root, { recursive: true, force: true }));

function project(recipe, settings = {}) {
    return {
        general: { name: 'test' }, paths: { output: root + '/dist', build: root + '/build' }, allDependencies: [],
        library: { root, features: {}, ...settings, recipe: { source: 'input', build() {}, ...recipe } },
    };
}

const target = { platform: 'linux', arch: 'arm64', runtime: 'mt', buildType: 'release', path: 'linux-arm64-mt-release' };

function prepare(recipe, settings) {
    return prepareRecipe(project(recipe, settings), target);
}

test('the five recipe tools are public, and configure uses the target host and library kind', () => {
    const calls = [];
    const ctx = {
        source: root + '/input', work: root + '/work', prefix: root + '/prefix', libType: 'static',
        args: ['--opt'], toolchain: { triple: 'test-host' }, run: argv => calls.push(argv),
    };
    for (const name of ['cmake', 'configure', 'make', 'copySource', 'joinPrograms']) expect(kit[name]).toBeTypeOf('function');
    kit.configure(ctx);
    expect(calls[0]).toEqual(['./configure', '--disable-shared', '--host=test-host', '--opt', '--prefix=' + ctx.prefix]);
    expect(calls[1]).toContain('install');
    expect(fs.readFileSync(ctx.work + '/a', 'utf8')).toBe('one one');
});

test('a local source stays untouched, edits replace every match and inputs invalidate separately', async () => {
    let flag = '-DONE';
    const recipe = {
        args: () => [flag], edits: [{ files: ['a'], find: /one/, replace: 'two' }],
        copyToSource: { b: 'extra/b' }, sha256: () => { throw new Error('folder has no hash'); },
    };
    const first = await prepare(recipe);
    const edited = await prepare({ ...recipe, edits: [{ files: ['a'], find: /one/, replace: 'three' }] });
    expect(edited.key).not.toBe(first.key);
    expect(fs.readFileSync(edited.source + '/a', 'utf8')).toBe('three three');
    expect(fs.readFileSync(root + '/input/a', 'utf8')).toBe('one one');
    expect(fs.readFileSync(first.source + '/a', 'utf8')).toBe('two two');
    expect(fs.readFileSync(first.source + '/extra/b', 'utf8')).toBe('two');
    writeFiles(root, { 'input/.git/HEAD': 'ignore' });
    expect((await prepare(recipe)).key).toBe(first.key);
    flag = '-DTWO';
    const next = await prepare(recipe);
    expect(next.key).not.toBe(first.key);
    expect(next.source).toBe(first.source);
    writeFiles(root, { 'input/a': 'one' });
    expect((await prepare(recipe)).source).not.toBe(next.source);
});

test('a missed edit, an unpinned archive and a path outside the work tree stop before compilation', async () => {
    await expect(prepare({ edits: [{ files: ['a'], find: 'missing', replace: '!' }] })).rejects.toThrow(/edit.*a/);
    await expect(prepare({ source: 'https://example.org/lib.zip' })).rejects.toThrow(/sha256/);
    await expect(prepare({ copyToSource: { b: '../bad' } })).rejects.toThrow(/outside/);
});

test('only objects and archives written by this invocation move back a second for Apple make', async () => {
    const { ageObjects } = await import('../src/actions/createLib.js');
    writeFiles(root, { 'objects/current.o': '', 'libapp.a': '', 'old.o': '', 'old.a': '', 'input.cc': '' });
    fs.utimesSync(root + '/old.o', 100, 100);
    fs.utimesSync(root + '/old.a', 100, 100);
    const time = file => fs.statSync(root + '/' + file).mtimeMs;
    const compiled = time('objects/current.o');
    const archived = time('libapp.a');
    const input = time('input.cc');
    ageObjects(root, compiled - 10);
    expect(time('objects/current.o')).toBeCloseTo(compiled - 1000, 1);
    expect(time('libapp.a')).toBeCloseTo(archived - 1000, 1);
    expect(time('old.a')).toBe(100000);
    expect(time('input.cc')).toBe(input);
    expect(time('old.o')).toBe(100000);
});

test('a command package maps aliases to the one binary the recipe makes', async () => {
    const { programTools } = await import('../src/config/library.js');
    const tools = programTools({ programs: { show: ['show', 'read'] } }, {});
    expect(tools).toEqual({ show: { kind: 'binary', publish: true }, read: { kind: 'multicall-entry', publish: true } });
});

test('a package can stage its root inside itself without hashing generated files', async () => {
    writeFiles(root, { 'example/package.json': {}, 'example/main.cpp': 'read me', 'example/dist/bundle': 'old', 'node_modules/other/a': 'ignored' });
    writeFiles(root, { 'input/dist/header.h': 'source' });
    const first = await prepare({ source: '.' });
    expect(fs.readFileSync(first.source + '/input/dist/header.h', 'utf8')).toBe('source');
    expect(fs.readFileSync(first.source + '/example/main.cpp', 'utf8')).toBe('read me');
    for (const dir of ['build', 'example/dist', 'node_modules']) expect(fs.existsSync(first.source + '/' + dir)).toBe(false);
    writeFiles(root, { 'example/.crossbind/result': 'new', 'example/dist/bundle': 'new', 'dist/lib': 'new', 'build/tmp': 'new' });
    expect((await prepare({ source: '.' })).key).toBe(first.key);
    writeFiles(root, { 'input/a': 'changed' });
    expect((await prepare({ source: '.' })).key).not.toBe(first.key);
});

test('an edit needs a text replacement even when the source is cached', async () => {
    const edit = { files: ['a'], find: /one/, replace: 'two' };
    await prepare({ edits: [edit] });
    await expect(prepare({ edits: [{ ...edit, replace: () => 'three' }] })).rejects.toThrow(/replace.*string/);
});

test('a package root leaves out nested projects and its own outDir when built by a consumer', async () => {
    const stage = () => prepare({ source: '.' }, { outDir: 'lib' });
    writeFiles(root, { 'package.json': {}, 'demo/package.json': {}, 'demo/crossbind.config.mjs': 'export default {};' });
    const first = await stage();
    writeFiles(root, { 'demo/main.cpp': 'example', 'lib/prebuilt/linux/libdemo.a': 'archive' });
    const next = await stage();
    expect(next.key).toBe(first.key);
    expect(fs.existsSync(next.source + '/demo')).toBe(false);
    expect(fs.existsSync(next.source + '/lib')).toBe(false);
    writeFiles(root, { 'input/a': 'edited' });
    expect((await stage()).key).not.toBe(first.key);
});

test('a concurrent build cannot reclaim a tree while the first still reads it', async () => {
    const config = project({});
    let next;
    await withRecipeSources(config, [target], async plans => {
        const first = plans.get(target.path).source;
        writeFiles(root, { 'input/a': 'updated' });
        next = withRecipeSources(config, [target], second => second.get(target.path).source);
        await new Promise(resolve => setImmediate(resolve));
        expect(fs.readFileSync(first + '/a', 'utf8')).toBe('one one');
    });
    const second = await next;
    expect(fs.readFileSync(second + '/a', 'utf8')).toBe('updated');
    expect(fs.readdirSync(root + '/build/sources')).toHaveLength(1);
});

test('a source above the package skips projects inside the package and keeps its siblings', async () => {
    const stage = () => prepare({ source: '..' }, { root: root + '/js' });
    writeFiles(root, {
        'js/package.json': {}, 'js/crossbind.config.js': 'export default {};',
        'js/bindings.h': 'needed', 'js/examples/demo/package.json': {},
        'js/examples/demo/crossbind.config.js': 'export default {};',
        'vendor/package.json': {}, 'vendor/crossbind.config.js': 'export default {};', 'vendor/dependency.h': 'needed',
    });
    const first = await stage();
    expect(fs.existsSync(first.source + '/js/examples/demo')).toBe(false);
    expect(fs.existsSync(first.source + '/js/bindings.h')).toBe(true);
    expect(fs.existsSync(first.source + '/vendor/dependency.h')).toBe(true);
    writeFiles(root, { 'js/examples/demo/main.cpp': 'example alone' });
    expect((await stage()).key).toBe(first.key);
    writeFiles(root, { 'input/a': 'edited' });
    expect((await stage()).key).not.toBe(first.key);
});

test('separate target groups reuse their trees and retire only the last reference to a tree', async () => {
    const other = { ...target, platform: 'android', arch: 'arm64-v8a', path: 'android-arm64-v8a-mt-release' };
    const stage = (machine, replacement) => withRecipeSources(
        project({ edits: [{ files: ['a'], find: 'one', replace: replacement }] }), [machine],
        plans => plans.get(machine.path).source,
    );
    const linux = await stage(target, 'linux');
    const mac = await stage(other, 'mac');
    expect(fs.readFileSync(linux + '/a', 'utf8')).toBe('linux linux');
    expect(await stage(target, 'linux')).toBe(linux);
    expect(fs.readFileSync(mac + '/a', 'utf8')).toBe('mac mac');
    expect(await stage(other, 'linux')).toBe(linux);
    expect(fs.existsSync(mac)).toBe(false);
    const next = await stage(target, 'updated');
    expect(fs.existsSync(linux)).toBe(true);
    expect(await stage(other, 'updated')).toBe(next);
    expect(fs.existsSync(linux)).toBe(false);
    expect(fs.readdirSync(root + '/build/sources')).toHaveLength(1);
});

test('TurboJPEG prefixes its private error table alongside its other bundled zlib symbols', async () => {
    const { default: turbo } = await import('../../../extensions/jpegturbo/base/index.js');
    const file = 'src/spng/zlib/zconf.h';
    writeFiles(root, { ['input/' + file]: '#ifdef Z_PREFIX\n#  define Z_PREFIX_SET\n#endif\n' });
    const { source } = await prepare({ edits: turbo().library.recipe.edits });
    expect(fs.readFileSync(source + '/' + file, 'utf8')).toContain('#  define z_errmsg tj_z_errmsg\n#endif');
});

// The flags a program of the recipe finds in CFLAGS.
function flagsOf(build, { buildType = 'release', ...settings } = {}) {
    const seen = [];
    const config = project({ build, buildEnv: () => ({ CFLAGS: '-DRECIPE' }) }, settings);
    runRecipe(config, { ...target, buildType }, (program, args, stage, _, { params }) => {
        seen.push(params.find(param => param.startsWith('CFLAGS='))?.slice(7).split(' '));
    });
    return seen[0];
}

test('a release build optimizes what configure or make compiles, whose own -O2 our CFLAGS replace', () => {
    for (const program of ['./configure', './Configure', 'make']) {
        expect(flagsOf(({ run }) => run([program]))).toContain('-O2');
        expect(flagsOf(({ run }) => run([program]), { buildType: 'debug' })).not.toContain('-O2');
    }
});

test("a library's own -O comes after it, and CMake keeps its build type's", () => {
    const flags = flagsOf(({ run }) => run(['./configure']), { compileFlags: ['-Os'] });
    expect(flags.indexOf('-Os')).toBeGreaterThan(flags.indexOf('-O2'));
    expect(flags.indexOf('-DRECIPE')).toBeGreaterThan(flags.indexOf('-Os'));
    expect(flagsOf(({ run }) => run(['cmake', '/src']))).not.toContain('-O2');
});

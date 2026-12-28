import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import test from 'node:test';
import { checkRuntimePackages, stageRuntimePackages } from '../../extensions/node-addon/functions/runtimePackages.js';
import { elf, workspace } from './fixture.mjs';

const name = '@probe/runtime';
const files = ['index.cjs', 'data/info.json', 'build/{arch}/probe.node'];
const json = (dir, manifest) => fs.writeFileSync(join(dir, 'package.json'), JSON.stringify(manifest));

function fixture(t) {
    const base = workspace(t);
    const root = join(base, 'project');
    const dir = join(base, 'function');
    const pkg = join(base, 'store', 'runtime');
    fs.mkdirSync(dir);
    fs.mkdirSync(join(root, 'node_modules', '@probe'), { recursive: true });
    fs.mkdirSync(join(pkg, 'data'), { recursive: true });
    fs.symlinkSync(pkg, join(root, 'node_modules', name), 'dir');
    json(root, { dependencies: { [name]: '1.0.0' }, devDependencies: { dev: '1.0.0' } });
    json(pkg, { name, version: '1.0.0', main: 'index.cjs' });
    fs.writeFileSync(join(pkg, 'index.cjs'), "module.exports = key => require('./data/' + key + '.json').value;");
    fs.writeFileSync(join(pkg, 'data/info.json'), '{"value":42}');
    fs.writeFileSync(join(pkg, 'data/private.json'), '{}');
    fs.writeFileSync(join(pkg, '.env'), 'private');
    for (const arch of ['x64', 'arm64']) {
        fs.mkdirSync(join(pkg, 'build', arch), { recursive: true });
        fs.writeFileSync(join(pkg, 'build', arch, 'probe.node'), elf(arch === 'x64' ? 0x3e : 0xb7));
    }
    const stage = (selected, arch = 'x64') => stageRuntimePackages(root, dir, arch, selected);
    return { root, dir, pkg, stage };
}

for (const arch of ['x64', 'arm64']) {
    test('stage a linked scoped package and only its selected files for ' + arch, t => {
        const { dir, pkg, stage } = fixture(t);
        stage({ [name]: files }, arch);
        const installed = join(dir, 'node_modules', name);
        assert.ok(fs.lstatSync(installed).isDirectory());
        assert.deepEqual(fs.readdirSync(installed).sort(), ['build', 'data', 'index.cjs', 'package.json']);
        assert.deepEqual(fs.readdirSync(join(installed, 'data')), ['info.json']);
        assert.deepEqual(fs.readdirSync(join(installed, 'build')), [arch]);
        assert.deepEqual(fs.readFileSync(join(installed, 'build', arch, 'probe.node')), elf(arch === 'x64' ? 0x3e : 0xb7));
        fs.renameSync(pkg, pkg + '-unavailable');
        const load = createRequire(join(dir, 'handler.cjs'));
        assert.equal(load(name)('info'), 42);
    });
}

test('resolve an ordinary package alongside a scoped package without taking its other dependencies', t => {
    const { root, dir, stage } = fixture(t);
    const helper = join(root, 'node_modules', 'helper');
    fs.mkdirSync(helper);
    json(root, { dependencies: { helper: '1', [name]: '1' } });
    json(helper, { name: 'helper', exports: './run.cjs', dependencies: { [name]: '1', unused: '1' } });
    fs.writeFileSync(join(helper, 'run.cjs'), "module.exports = require('@probe/runtime')('info');");
    stage({ helper: ['run.cjs'], [name]: files });
    assert.deepEqual(fs.readdirSync(join(dir, 'node_modules')).sort(), ['@probe', 'helper']);
    assert.equal(createRequire(join(dir, 'handler.cjs'))('helper'), 42);
});

test('require a declared runtime dependency and a matching package manifest', t => {
    const { root, dir, pkg, stage } = fixture(t);
    assert.throws(() => stage({ dev: files }), /Declare a runtime dependency/);
    assert.throws(() => stage({ absent: files }), /Declare a runtime dependency/);
    json(pkg, { name: 'different' });
    assert.throws(() => stage({ [name]: files }), /package.json.name/);
    json(root, { dependencies: { missing: '1' } });
    assert.throws(() => stage({ missing: files }), /Install the handler dependency/);
    assert.deepEqual(fs.readdirSync(dir), []);
});

test('reject malformed selections, builtins, import subpaths and unsafe package names', t => {
    const { stage, dir } = fixture(t);
    stage(undefined);
    stage({});
    for (const invalid of [null, [], true, 'x', new Date()]) {
        assert.throws(() => stage(invalid), /runtimePackages/);
    }
    for (const key of ['fs', 'node:fs', '.bin', '@.scope/name', '@scope/.pkg', '../pkg', 'pkg/file',
        '@scope', '@scope/pkg/file', 'node_modules', '@scope/node_modules', 'a\\b', 'a%2fb']) {
        assert.throws(() => stage({ [key]: files }), /Invalid runtime package name/);
    }
    for (const list of [[], {}, 'index.cjs', [false], [null]]) {
        assert.throws(() => stage({ [name]: list }), /Expected.*file/);
    }
    assert.deepEqual(fs.readdirSync(dir), []);
});

test('reject unsafe POSIX paths, directories, missing files and duplicate destinations', t => {
    const { dir, stage } = fixture(t);
    for (const path of ['', '..', '.', './index.cjs', '/index.cjs', '../x', 'data/../index.cjs', 'data//info.json',
        'data/', 'data\\info.json', 'C:/x', 'data/*.json', 'data/[i]nfo.json', '{unknown}', 'node_modules/x', 'x\0y',
        '.git/config', 'data/.crossbind/cache', '.hidden/data.json', '.env']) {
        assert.throws(() => stage({ [name]: [path] }), /Unsafe runtime package file/);
    }
    for (const path of ['data', 'absent.cjs']) {
        assert.throws(() => stage({ [name]: [path] }), /regular runtime package file/);
    }
    for (const path of ['package.json', 'index.cjs', 'INDEX.CJS', 'build/x64/probe.node']) {
        assert.throws(() => stage({ [name]: [...files, path] }), /Duplicate runtime package file/);
    }
    assert.deepEqual(fs.readdirSync(dir), []);
});

test('reject symlinks in every path component below the package root', t => {
    const { stage, pkg, dir } = fixture(t);
    fs.symlinkSync('data', join(pkg, 'alias'), 'dir');
    fs.symlinkSync('data/private.json', join(pkg, 'alias.json'));
    fs.symlinkSync('../..', join(pkg, 'escape'), 'dir');
    for (const path of ['alias/info.json', 'alias.json', 'escape/project/package.json']) {
        assert.throws(() => stage({ [name]: [path] }), /without symlinks/);
    }
    fs.renameSync(join(pkg, 'package.json'), join(pkg, 'actual.json'));
    fs.symlinkSync('actual.json', join(pkg, 'package.json'));
    assert.throws(() => stage({ [name]: files }), /without symlinks/);
    assert.deepEqual(fs.readdirSync(dir), []);
});

test('check every addon and leave no staged files after a failed validation', t => {
    const { dir, pkg, stage } = fixture(t);
    assert.throws(() => stage({ [name]: files }, '../x64'), /x64 or arm64/);
    assert.throws(() => stage({ [name]: [...files, 'build/arm64/probe.node'] }), /ELF64.*x64/);
    fs.writeFileSync(join(pkg, 'build/arm64/probe.node'), elf(0xb7, 'libc.musl-aarch64.so.1'));
    assert.throws(() => stage({ [name]: files }, 'arm64'), /ELF64.*arm64/);
    assert.deepEqual(fs.readdirSync(dir), []);
});

test('doctor and staging check the target of ELF files without requiring Node-API symbols', t => {
    const { root, dir, pkg, stage } = fixture(t);
    const library = join(pkg, 'data/libprobe.so.1');
    const selected = { [name]: ['index.cjs', 'data/libprobe.so.1'] };
    fs.writeFileSync(library, elf(0x3e).subarray(0, 64));
    assert.throws(() => checkRuntimePackages(root, 'arm64', selected), /ELF64.*arm64/);
    assert.throws(() => stage(selected, 'arm64'), /ELF64.*arm64/);
    assert.deepEqual(fs.readdirSync(dir), []);
    checkRuntimePackages(root, 'x64', selected);
    stage(selected);
});

test('never stage into the source package or follow an existing output link', t => {
    const { root, dir, pkg, stage } = fixture(t);
    assert.throws(() => stageRuntimePackages(root, pkg, 'x64', { [name]: files }), /outside the runtime package/);
    fs.symlinkSync(pkg, join(dir, 'node_modules'), 'dir');
    assert.throws(() => stage({ [name]: files }), /existing node_modules/);
    assert.equal(fs.existsSync(join(pkg, name)), false);
    fs.unlinkSync(join(dir, 'node_modules'));
    stage({ [name]: files });
    assert.throws(() => stage({ [name]: files }), /existing node_modules/);
});

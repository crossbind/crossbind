import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { dirname, join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import harmonyos from '@crossbind/extension-harmonyos';

function project(t) {
    // Keep transient source files out of concurrent CLI scans of this extension's code.
    const root = fs.mkdtempSync(join(import.meta.dirname, '.test-harmony project-'));
    t.after(() => fs.rmSync(root, { recursive: true, force: true }));
    fs.mkdirSync(join(root, 'native'));
    fs.writeFileSync(join(root, 'native/bridge.cpp'), '#include "sum.h"\n');
    fs.writeFileSync(join(root, 'native/sum.h'), 'int sum(int x, int y);\n');
    fs.writeFileSync(join(root, 'native/sum.cc'), 'int sum(int x, int y) { return x + y; }\n');
    fs.writeFileSync(join(root, 'sum.rs'), 'pub fn sum(x: i32, y: i32) -> i32 { x + y }\n');
    fs.writeFileSync(join(root, 'index.d.ts'), 'export function sum(x: number, y: number): number;\n');
    fs.writeFileSync(join(root, 'Example.ets'), "import { sum } from 'libmath.so';\n");
    fs.writeFileSync(join(root, 'notes.txt'), 'private');
    const api = { bridge: 'native/bridge.cpp', types: 'index.d.ts' };
    const modules = { math: { ...api, cpp: ['native/sum.cc'] }, alt: { ...api, rust: 'sum.rs' } };
    return { root, modules, headers: ['native/sum.h'], ets: ['Example.ets'] };
}

test('the target toolchain uses the public Windows host name', () => {
    const found = execFileSync(process.execPath, ['--input-type=module', '-e', `
        Object.defineProperty(process, 'platform', { value: 'win32' });
        const { default: harmonyos } = await import('@crossbind/extension-harmonyos');
        process.stdout.write(harmonyos().platform.host);
    `], { cwd: import.meta.dirname, encoding: 'utf8' });
    assert.equal(found, 'windows');
});

test('discovery selects only release arm64 OHOS and keeps the Node host separate', () => {
    execFileSync(process.execPath, ['--no-addons', '--input-type=module', '-e',
        "import h from '@crossbind/extension-harmonyos'; if (!h().platform) process.exit(1);"],
    { cwd: import.meta.dirname, env: { PATH: '' } });
    const { name, platform, outputs, doctor } = harmonyos();
    assert.equal(name, 'harmonyos');
    assert.deepEqual(Object.keys(platform.machines), ['arm64']);
    assert.equal(platform.machines.arm64.os, 'ohos');
    const target = { platform: 'harmonyos', arch: 'arm64', buildType: 'release' };
    const host = { ...target, platform: process.platform === 'darwin' ? 'macos' : 'linux', arch: process.arch, threading: 'mt' };
    for (const output of [outputs.harmonyos, outputs['harmonyos-native']]) {
        assert.equal(output.runsOn(target), true);
        for (const override of [host, { arch: 'x64' }, { buildType: 'debug' }, { threading: 'mt' }]) {
            assert.equal(output.runsOn({ ...target, ...override }), false);
        }
    }
    assert.equal(outputs['harmonyos-node'].runsOn(target), false);
    assert.equal(outputs['harmonyos-node'].runsOn(host), ['darwin', 'linux'].includes(process.platform));
    assert.throws(() => platform.toolchain({ arch: 'x64' }), /arm64/);
    assert.deepEqual(doctor({ config: { output: 'app' } }), []);
    assert.match(doctor({ config: { output: 'harmonyos', arch: 'x64' } })[0].fail, /arm64/);
    assert.match(doctor({ config: { output: 'harmonyos-node', platforms: ['host'] } })[0].fail, /settings/);
    assert.match(doctor({ config: {} })[0].fail, /settings/);
});

test('project and module names cannot change CMake syntax, escape or collide', t => {
    const options = project(t);
    const { math } = options.modules;
    const module = spec => harmonyos({ ...options, modules: { math: { ...math, ...spec } } });
    assert.throws(() => harmonyos({ ...options, name: '../lib' }), /project name/);
    assert.throws(() => harmonyos({ ...options, modules: {} }), /at least one/);
    for (const key of ['dir/name', 'foo)', 'x;other', '\n', 'MATH']) {
        assert.throws(() => harmonyos({ ...options, modules: { math, [key]: math } }), /module name/);
    }
    assert.throws(() => module({ bridge: 'main.cmake' }), /bridge/);
    assert.throws(() => module({ types: 'other.ts' }), /declaration/);
    assert.throws(() => module({ cpp: [math.bridge] }), /already/);
    assert.throws(() => module({ rust: 'Cargo.toml' }), /Rust/);
    assert.throws(() => harmonyos({ ...options, ets: ['Example.ets', 'Example.ets'] }), /Duplicate/);
    assert.throws(() => module({ bridge: 'a;lib.cpp' }).outputs.harmonyos.inputs(), /Invalid page path/);
    assert.throws(() => module({ types: '../copy.d.ts' }).outputs.harmonyos.inputs(), /Invalid page path/);
});

test('ArkTS imports retain their relative paths below the common source directory', t => {
    const options = project(t);
    const files = ['scripts/Index.ets', 'scripts/a/Item.ets', 'scripts/b/Item.ets'];
    for (const file of files) {
        const path = join(options.root, file);
        fs.mkdirSync(dirname(path), { recursive: true });
        fs.writeFileSync(path, file);
    }
    const work = fs.mkdtempSync(join(options.root, 'build-'));
    harmonyos({ ...options, ets: files }).outputs.harmonyos.build({ work });
    for (const file of files) {
        const path = join(work, 'module/src/main/ets', file.slice('scripts/'.length));
        assert.equal(fs.readFileSync(path, 'utf8'), file);
    }
});

test('shared inputs are copied once, with declarations for each library and no SDK dependency', t => {
    const options = project(t);
    const { outputs, doctor } = harmonyos(options);
    const output = outputs.harmonyos;
    assert.equal(output.inputs().length, 6);
    assert.ok(doctor({ config: { output: 'harmonyos' }, settings: { OHOS_NDK_HOME: '/absent' } })[0].ok);
    const work = fs.mkdtempSync(join(options.root, 'build-'));
    const files = output.build({ work });
    const folder = join(work, 'module');
    const read = relative => fs.readFileSync(join(folder, relative), 'utf8');
    const cpp = 'src/main/cpp';
    assert.equal(files['module/src'], 'entry/src');
    const cmake = read(cpp + '/CMakeLists.txt');
    assert.ok(!cmake.includes(options.root));
    assert.ok(cmake.includes('"sources/native/sum.cc"'));
    assert.ok(cmake.includes('"sources/sum.rs"'));
    assert.deepEqual(fs.readdirSync(join(folder, cpp, 'sources')).sort(), ['native', 'sum.rs']);
    assert.deepEqual(fs.readdirSync(join(folder, cpp, 'sources/native')).sort(), ['bridge.cpp', 'sum.cc', 'sum.h']);
    assert.equal(read('src/main/ets/Example.ets'), fs.readFileSync(join(options.root, 'Example.ets'), 'utf8'));
    const manifest = JSON.parse(read('oh-package.json5'));
    assert.equal(manifest.name, 'entry');
    for (const name of ['libmath.so', 'libalt.so']) {
        const dir = manifest.dependencies[name].slice('file:'.length);
        const types = JSON.parse(read(dir + '/oh-package.json5'));
        assert.equal(types.name, name);
        assert.equal(read(join(dir, types.types)), fs.readFileSync(join(options.root, 'index.d.ts'), 'utf8'));
    }
    fs.renameSync(join(options.root, 'native'), join(options.root, 'other'));
    fs.symlinkSync('other', join(options.root, 'native'), 'dir');
    assert.throws(() => output.inputs(), /unsafe/);
    assert.throws(() => output.build({ work }), /unsafe/);
    assert.equal(read(cpp + '/CMakeLists.txt'), cmake);
});

test('the CLI retires removed sources while retaining unrelated files and the last valid module', t => {
    const options = project(t);
    const { root } = options;
    // An unrelated default native tree must not make an SDK-free project build consult the NDK.
    fs.mkdirSync(join(root, 'src/native'), { recursive: true });
    fs.writeFileSync(join(root, 'src/native/unrelated.cpp'), '#error not part of this module\n');
    const pkg = new URL(import.meta.resolve('crossbind/package.json'));
    const cli = fileURLToPath(new URL(JSON.parse(fs.readFileSync(pkg, 'utf8')).bin.crossbind, pkg));
    fs.writeFileSync(join(root, 'package.json'), '{"name":"demo","private":true,"version":"1.0.0"}');
    const run = () => {
        fs.writeFileSync(join(root, 'crossbind.config.mjs'), [
            "import harmonyos from '@crossbind/extension-harmonyos';",
            "export default { platforms: ['harmonyos'], arch: 'arm64', output: 'harmonyos',",
            'extensions: [harmonyos(' + JSON.stringify(options) + ')] };',
        ].join('\n'));
        execFileSync(process.execPath, [cli, 'build'], {
            cwd: root, stdio: 'pipe', timeout: 30000, env: { PATH: process.env.PATH, HOME: root, OHOS_NDK_HOME: root },
        });
    };
    const dir = join(root, 'dist/entry/src/main/cpp');
    run();
    assert.ok(fs.existsSync(join(dir, 'sources/sum.rs')));
    fs.writeFileSync(join(dir, 'extra.h'), 'keep');
    delete options.modules.alt;
    run();
    assert.ok(!fs.existsSync(join(dir, 'sources/sum.rs')));
    assert.ok(!fs.existsSync(join(dir, 'types/libalt/index.d.ts')));
    options.modules.math.types = 'missing.d.ts';
    assert.throws(run, /missing\.d\.ts/);
    assert.equal(fs.readFileSync(join(dir, 'extra.h'), 'utf8'), 'keep');
    assert.ok(fs.existsSync(join(dir, 'types/libmath/index.d.ts')));
});

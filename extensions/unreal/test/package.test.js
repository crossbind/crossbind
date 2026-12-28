import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { dirname, join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import unreal from '@crossbind/extension-unreal';

const descriptor = 'Counter/Counter.uplugin';
const rules = 'Counter/Source/Counter/Counter.Build.cs';
const source = 'Counter/Source/Counter/Private/Counter.cpp';
const dll = 'Counter/Binaries/Win64/Library.dll';
const files = [descriptor, rules, source, dll];
const zip = 'Counter-Win64.zip';

// A single PE32+ code section for testing headers without invoking a Windows toolchain.
function image() {
    const bytes = Buffer.alloc(1024);
    bytes.writeUInt16LE(0x5a4d);
    bytes.writeUInt32LE(64, 60);
    bytes.writeUInt32LE(0x4550, 64);
    bytes.writeUInt16LE(0x8664, 68);
    bytes.writeUInt16LE(1, 70);
    bytes.writeUInt16LE(240, 84);
    bytes.writeUInt16LE(0x2002, 86);
    bytes.writeUInt16LE(0x20b, 88);
    bytes.writeUInt32LE(16, 196);
    bytes.write('.text', 328);
    bytes.writeUInt32LE(512, 344);
    bytes.writeUInt32LE(512, 348);
    bytes.writeUInt32LE(0x60000020, 364);
    return bytes;
}

function project(t) {
    const root = fs.mkdtempSync(join(import.meta.dirname, 'plugin project-'));
    t.after(() => fs.rmSync(root, { recursive: true, force: true }));
    const work = join(root, 'work');
    fs.mkdirSync(work);
    const write = (file, value) => {
        fs.mkdirSync(dirname(join(root, file)), { recursive: true });
        fs.writeFileSync(join(root, file), value);
    };
    const entry = { Name: 'Counter', Type: 'Runtime', PlatformAllowList: ['Win64'] };
    const plugin = { FileVersion: 3, SupportedTargetPlatforms: ['Win64'], Modules: [entry] };
    write(descriptor, JSON.stringify(plugin));
    write(rules, 'public class Counter : ModuleRules {}');
    write(source, 'IMPLEMENT_MODULE(FDefaultModuleImpl, Counter)');
    write(dll, image());
    const output = options => unreal({ root, name: 'Counter', files, ...options }).outputs.unreal;
    const build = () => output().build({ work, arch: 'x64' });
    return { root, work, write, plugin, entry, output, build };
}

test('discovery needs no project, compiler or addon and selects only Windows x64 release', () => {
    const code = "import unreal from '@crossbind/extension-unreal'; if (!unreal().outputs.unreal) process.exit(1);";
    execFileSync(process.execPath, ['--no-addons', '--input-type=module', '-e', code], {
        cwd: import.meta.dirname, env: { PATH: '' },
    });
    const extension = unreal();
    assert.equal(extension.name, 'unreal');
    assert.equal(extension.contract, 13);
    const { runsOn, inputs } = extension.outputs.unreal;
    const target = { platform: 'windows', arch: 'x64', buildType: 'release' };
    assert.ok(runsOn(target));
    for (const other of [{ platform: 'linux' }, { arch: 'arm64' }, { buildType: 'debug' }]) {
        assert.ok(!runsOn({ ...target, ...other }));
    }
    assert.throws(inputs, /plugin name/);
});

test('packages exactly the declared plugin files and preserves their bytes across rebuilds', t => {
    const { root, work, write, output, build } = project(t);
    write('Counter/Binaries/Win64/Unlisted.dll', 'excluded');
    assert.deepEqual(output().inputs(), files.map(file => join(root, file)));
    assert.deepEqual(build(), { [zip]: { name: zip, arch: 'x64', form: 'unreal-plugin' } });
    const unzip = (...args) => execFileSync('unzip', args, { cwd: work, env: { PATH: process.env.PATH } });
    assert.deepEqual(unzip('-Z1', zip).toString().trim().split(/\r?\n/), files);
    for (const file of files) assert.deepEqual(unzip('-p', zip, file), fs.readFileSync(join(root, file)));
    const original = fs.readFileSync(join(work, zip));
    fs.utimesSync(join(root, dll), 1000000000, 1000000000);
    build();
    assert.deepEqual(fs.readFileSync(join(work, zip)), original);
});

test('the CLI packages Win64 DLLs without compiling an unrelated src/native tree', t => {
    const { root, write } = project(t);
    write('src/native/unrelated.cpp', '#error not part of this plugin\n');
    write('package.json', '{"name":"demo","private":true,"version":"1.0.0"}');
    write('crossbind.config.mjs', `import unreal from '@crossbind/extension-unreal';
        export default { platforms: ['windows'], arch: 'x64', output: 'unreal',
            extensions: [unreal({ name: 'Counter', files: ${JSON.stringify(files)} })] };`);
    const pkg = new URL(import.meta.resolve('crossbind/package.json'));
    const cli = fileURLToPath(new URL(JSON.parse(fs.readFileSync(pkg, 'utf8')).bin.crossbind, pkg));
    execFileSync(process.execPath, [cli, 'build'], {
        cwd: root, timeout: 30000, env: { PATH: process.env.PATH, HOME: root, CROSSBIND_RUNNER: 'local' },
    });
    assert.deepEqual(execFileSync('unzip', ['-p', join(root, 'dist', zip), dll]), image());
});

test('rejects unsafe plugin paths, missing sources, duplicate files and linked replacements', t => {
    const { root, output, build } = project(t);
    const inputs = options => output(options).inputs();
    assert.throws(() => inputs({ root: '.' }), /absolute/);
    assert.throws(() => inputs({ name: '../Counter' }), /plugin name/);
    assert.throws(() => inputs({ files: dll }), /array/);
    for (const item of files) assert.throws(() => inputs({ files: files.filter(file => file !== item) }), /Declare/);
    for (const file of ['Other/file.h', dll.replace('Win64', 'Linux'), dll.replace('.dll', '.exe')]) {
        assert.throws(() => inputs({ files: [...files, file] }), /Unexpected/);
    }
    assert.throws(() => inputs({ files: [...files, source.replace('Private', '..')] }), /Invalid page path/);
    assert.throws(() => inputs({ files: [...files, dll.replace('.dll', '.DLL')] }), /Duplicate/);
    assert.throws(() => inputs({ files: [...files, dll.replace('Library', 'Missing')] }), /Missing/);
    inputs();
    const directory = dirname(join(root, source));
    fs.renameSync(directory, directory + '-real');
    fs.symlinkSync(directory + '-real', directory, 'dir');
    assert.throws(build, /unsafe/);
});

test('rejects a conflicting descriptor and empty build rules or source before packaging', t => {
    const { write, plugin, entry, build } = project(t);
    for (const change of [
        { FileVersion: 2 }, { SupportedTargetPlatforms: ['Linux'] }, { Modules: [] }, { Modules: [entry, entry] },
        ...[{ Name: 'Other' }, { Type: 'Editor' }, { PlatformAllowList: ['Linux'] }, { PlatformDenyList: ['win64'] }, { PlatformDenyList: 1 }]
            .map(fields => ({ Modules: [{ ...entry, ...fields }] })),
    ]) {
        write(descriptor, JSON.stringify({ ...plugin, ...change }));
        assert.throws(build, /Win64 runtime module/);
    }
    write(descriptor, JSON.stringify(plugin));
    for (const file of [source, rules]) {
        write(file, ' ');
        assert.throws(build, /Empty Unreal source/);
        write(file, 'restored');
    }
});

test('invalid Win64 DLLs leave the previous ZIP and no staging directory', t => {
    const { write, work, build } = project(t);
    build();
    const previous = fs.readFileSync(join(work, zip));
    for (const [offset, value] of [[0, 0], [60, 1], [64, 0], [68, 0xaa64], [70, 0], [84, 16], [86, 2], [88, 0x10b],
        [196, 17], [348, 1], [366, 0]]) {
        const bytes = image();
        bytes.writeUInt16LE(value, offset);
        write(dll, bytes);
        assert.throws(build, /Windows x64 DLL/);
    }
    write(dll, image().subarray(0, -1));
    assert.throws(build, /Windows x64 DLL/);
    assert.deepEqual(fs.readdirSync(work), [zip]);
    assert.deepEqual(fs.readFileSync(join(work, zip)), previous);
});

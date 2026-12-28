import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import unity from '@crossbind/extension-unity';

const mac = { skip: process.platform !== 'darwin' };
const arch = process.arch;
const cpu = { arm64: 'ARM64', x64: 'x86_64' }[arch];
const name = 'org.example.counter';
const assembly = 'Example.Counter';
const version = '1.0.0';
const archive = name + '-' + version + '.tgz';
const plugin = 'Runtime/Plugins/macOS/libcounter.dylib';
const script = 'internal static class Counter {}';

function fixture(t) {
    const root = fs.mkdtempSync(join(import.meta.dirname, 'project-'));
    t.after(() => fs.rmSync(root, { recursive: true, force: true }));
    const work = join(root, 'work');
    const native = join(root, 'native');
    fs.mkdirSync(work);
    fs.mkdirSync(native);
    fs.writeFileSync(join(root, 'Counter.cs'), script);
    fs.writeFileSync(join(root, 'Private.cs'), 'not selected');
    fs.writeFileSync(join(native, 'counter.cpp'), '#include "counter.h"\nextern "C" int count() { return value; }');
    fs.writeFileSync(join(native, 'counter.h'), 'constexpr int value = 42;');
    const provider = overrides => unity({
        root, name, version, assembly, scripts: ['Counter.cs'],
        libraries: { counter: 'native/counter.cpp' }, headers: ['native/counter.h'], ...overrides,
    });
    const output = overrides => provider(overrides).outputs.unity;
    const build = overrides => output(overrides).build({ work, arch });
    const read = path => execFileSync('tar', ['-xOzf', join(work, archive), 'package/' + path]);
    const list = () => execFileSync('tar', ['-tzf', join(work, archive)], { encoding: 'utf8' }).trim().split('\n');
    return { root, native, work, provider, output, build, read, list };
}

test('Unity discovery needs no editor, toolchain, project files or native addons', () => {
    execFileSync(process.execPath, ['--no-addons', '--input-type=module', '-e', `
        import unity from '@crossbind/extension-unity';
        if (unity().name !== 'unity' || !unity().outputs.unity) process.exit(1);
    `], { cwd: import.meta.dirname, env: { ...process.env, PATH: '' } });
    const extension = unity();
    assert.equal(extension.contract, 13);
    assert.equal(extension.root, join(import.meta.dirname, '..'));
    assert.equal(extension.outputs.unity.native, false);
    assert.deepEqual(extension.outputs.unity.forms, { macos: ['upm'] });
    assert.deepEqual(extension.doctor({ config: { output: 'app' } }), []);
    assert.match(extension.doctor({ config: { output: 'unity' } })[0].fail, /package name/);
});

test('Unity inputs include only declared files and reject invalid names, paths, links and collisions', t => {
    const { root, native, work, output, provider } = fixture(t);
    const options = provider().options;
    assert.deepEqual(options, JSON.parse(JSON.stringify(options)));
    const files = ['Counter.cs', 'native/counter.h', 'native/counter.cpp'];
    assert.deepEqual(output().inputs(), files.map(file => join(root, file)));
    for (const [overrides, pattern] of [
        [{ root: 'relative' }, /absolute/],
        [{ name: '../escape' }, /package name/],
        [{ assembly: 'My/Assembly' }, /assembly/],
        [{ version: '01.0.0' }, /version/],
        [{ version: '1.0.0/escape' }, /version/],
        [{ displayName: '' }, /display name/],
        [{ scripts: [] }, /scripts/],
        [{ scripts: ['Counter.cs', 'other/counter.cs'] }, /Duplicate/],
        [{ scripts: [join(root, 'Counter.cs')] }, /Invalid page path/],
        [{ tests: ['../Other.cs'] }, /Invalid page path/],
        [{ tests: ['COUNTER.cs'] }, /Duplicate/],
        [{ tests: ['test.cpp'] }, /C#/],
        [{ headers: ['../shared.h'] }, /Invalid page path/],
        [{ libraries: {} }, /map/],
        [{ libraries: { '../lib': 'lib.dylib' } }, /library name/],
        [{ libraries: { foo: 'foo.cpp', Foo: 'bar.rs' } }, /duplicate/],
        [{ libraries: { lib: 'lib.so' } }, /macOS/],
        [{ libraries: { lib: '../lib.dylib' } }, /Invalid page path/],
        [{ libraries: { lib: 'missing.dylib' } }, /Missing/],
    ]) assert.throws(() => output(overrides).inputs(), pattern);
    if (process.platform !== 'win32') {
        fs.symlinkSync(native, join(root, 'link'));
        assert.throws(() => output({ libraries: { a: 'link/counter.cpp' } }).inputs(), /unsafe/);
        fs.symlinkSync(join(root, 'Counter.cs'), join(root, 'link.cs'));
        assert.throws(() => output({ scripts: ['link.cs'] }).inputs(), /unsafe/);
    }
    assert.deepEqual(fs.readdirSync(work), []);
});

test('Unity tracks selected compilers, search paths and the macOS SDK only for source builds', mac, t => {
    const { native, work, output } = fixture(t);
    fs.writeFileSync(join(native, 'count.rs'), '');
    fs.writeFileSync(join(native, 'count.dylib'), '');
    const stamp = join(work, 'compilers.json');
    const machine = { version: '11.0', sdk: 'macosx' };
    function versions(file) {
        const files = output({ libraries: { counter: file } }).inputs({ work, machine });
        return files.includes(stamp) ? JSON.parse(fs.readFileSync(stamp)) : undefined;
    }
    assert.equal(versions('native/count.dylib'), undefined);
    const cpp = versions('native/counter.cpp');
    assert.deepEqual(cpp.machine, machine);
    assert.ok(cpp.sdk && cpp.cpp && !cpp.rust);
    const rust = versions('native/count.rs');
    assert.ok(rust.sdk && !rust.cpp && rust.rust);
    const previous = process.env.CPATH;
    t.after(() => {
        if (previous === undefined) delete process.env.CPATH;
        else process.env.CPATH = previous;
    });
    process.env.CPATH = native;
    assert.notDeepEqual(versions('native/counter.cpp'), cpp);
    assert.equal(versions('native/count.dylib'), undefined);
});

test('Unity packages C++ and Rust with explicit headers, scripts, tests and stable asset GUIDs', mac, t => {
    const { root, native, work, provider, build, read, list } = fixture(t);
    fs.writeFileSync(join(root, 'CounterTests.cs'), 'class CounterTests {}');
    fs.writeFileSync(join(native, 'count.rs'), '#[unsafe(no_mangle)] pub extern "C" fn count() -> i32 { 42 }');
    const options = {
        libraries: { counter: 'native/counter.cpp', another: 'native/count.rs' },
        displayName: 'Counter tools', tests: ['CounterTests.cs'],
    };
    assert.ok(provider(options).doctor({ config: { output: 'unity' } })[0].ok);
    assert.deepEqual(build(options), { [archive]: { name: archive, arch, form: 'upm' } });
    assert.deepEqual(fs.readdirSync(work), [archive]);
    assert.deepEqual(JSON.parse(read('package.json')), { name, version, displayName: 'Counter tools', unity: '6000.3' });
    assert.equal(read('Runtime/Counter.cs').toString(), script);
    assert.equal(JSON.parse(read('Runtime/Example.Counter.asmdef')).name, assembly);
    assert.deepEqual(JSON.parse(read('Tests/Runtime/Example.Counter.Tests.asmdef')).references, [assembly, 'UnityEngine.TestRunner']);
    const entries = list();
    assert.ok(entries.includes('package/Runtime/Plugins/macOS/libanother.dylib'));
    assert.ok(entries.includes('package/Tests/Runtime/CounterTests.cs'));
    assert.ok(!entries.some(entry => /Private|\.cpp|\.rs|\.h$/.test(entry)));
    const guids = new Set();
    for (const entry of entries.filter(file => file !== 'package/' && !file.endsWith('.meta'))) {
        const meta = read(entry.slice('package/'.length).replace(/\/$/, '') + '.meta').toString();
        const guid = meta.match(/^guid: ([a-f0-9]{32})$/m)?.[1];
        assert.ok(guid && !guids.has(guid), entry);
        guids.add(guid);
    }
    const importer = read(plugin + '.meta').toString();
    assert.match(importer, /PluginImporter:/);
    assert.match(importer, /Standalone: OSXUniversal/);
    assert.deepEqual([...importer.matchAll(/CPU: (\S+)/g)].map(match => match[1]), [cpu, cpu]);
    const before = fs.readFileSync(join(work, archive));
    build(options);
    assert.deepEqual(fs.readFileSync(join(work, archive)), before);
    build();
    assert.equal(read(plugin + '.meta').toString(), importer);
    assert.ok(!list().some(entry => /Tests|another/.test(entry)));
});

test('prebuilt dylibs are copied, relocated and signed, and invalid replacements leave the package intact', mac, t => {
    const { root, native, work, build, read } = fixture(t);
    const input = join(native, 'original.dylib');
    const source = join(native, 'counter.cpp');
    execFileSync('c++', ['-dynamiclib', source, '-o', input]);
    const original = fs.readFileSync(input);
    const options = { libraries: { counter: 'native/original.dylib' }, headers: [] };
    build(options);
    assert.deepEqual(fs.readFileSync(input), original);
    assert.equal(JSON.parse(read('package.json')).displayName, assembly);
    const lib = join(root, 'libcounter.dylib');
    fs.writeFileSync(lib, read(plugin));
    execFileSync('codesign', ['--verify', lib]);
    assert.match(execFileSync('otool', ['-D', lib], { encoding: 'utf8' }), /@rpath\/libcounter\.dylib/);
    const before = fs.readFileSync(join(work, archive));
    build(options);
    assert.deepEqual(fs.readFileSync(join(work, archive)), before);
    execFileSync('c++', ['-arch', arch === 'arm64' ? 'x86_64' : 'arm64', '-dynamiclib', source, '-o', input]);
    assert.throws(() => build(options), /macOS dylib/);
    execFileSync('c++', ['-c', source, '-o', input]);
    assert.throws(() => build(options), /macOS dylib/);
    fs.unlinkSync(input);
    fs.symlinkSync(lib, input);
    assert.throws(() => build(options), /unsafe/);
    assert.deepEqual(fs.readdirSync(work), [archive]);
    assert.deepEqual(fs.readFileSync(join(work, archive)), before);
});

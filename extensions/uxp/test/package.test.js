import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import uxp from '@crossbind/extension-uxp';

const mac = { skip: process.platform !== 'darwin' };
const files = { 'main.js': 'plugin/entry.js', 'icons/logo.svg': 'plugin/logo.svg' };
const manifest = {
    manifestVersion: 6, id: 'org.example.counter', name: 'Counter', version: '1.0.0',
    host: { app: 'PS', minVersion: '24.2.0' }, main: 'main.js', addon: { name: 'counter.uxpaddon' },
    requiredPermissions: { enableAddon: true },
    entrypoints: [{ type: 'command', id: 'count', label: { default: 'Count' } }],
};

function fixture(t) {
    // Keep transient source files out of concurrent CLI scans of this extension's code.
    const root = fs.mkdtempSync(join(import.meta.dirname, '.test-plugin test-'));
    t.after(() => fs.rmSync(root, { recursive: true, force: true }));
    const work = join(root, 'work');
    fs.mkdirSync(work);
    fs.mkdirSync(join(root, 'plugin'));
    const write = changes => fs.writeFileSync(join(root, 'plugin/manifest.json'), JSON.stringify({ ...manifest, ...changes }));
    write({});
    fs.writeFileSync(join(root, 'plugin/entry.js'), "require('counter.uxpaddon');");
    fs.writeFileSync(join(root, 'plugin/logo.svg'), '<svg/>');
    fs.writeFileSync(join(root, 'plugin/private.js'), 'private');
    fs.writeFileSync(join(root, 'addon.cpp'), 'extern "C" int count() { return 42; }');
    const source = { root, files, cpp: ['addon.cpp'] };
    return { root, work, write, source };
}

test('both UXP outputs load without addons, a project, SDK or toolchain', () => {
    execFileSync(process.execPath, ['--no-addons', '--input-type=module', '-e', `
        import uxp from '@crossbind/extension-uxp';
        if (uxp().name !== 'uxp') process.exit(1);
    `], { cwd: import.meta.dirname, env: { PATH: '' } });
    const extension = uxp();
    assert.equal(extension.contract, 13);
    assert.equal(extension.root, join(import.meta.dirname, '..'));
    assert.deepEqual(extension.doctor({ config: { output: 'app' } }), []);
    assert.deepEqual(Object.keys(extension.outputs), ['uxp', 'uxp-node']);
    for (const output of Object.values(extension.outputs)) {
        assert.equal(output.native, false);
        const target = { arch: process.arch, buildType: 'release', platform: 'macos' };
        assert.equal(output.runsOn(target), process.platform === 'darwin');
        for (const change of [{ platform: 'windows' }, { arch: 'ia32' }, { buildType: 'debug' }]) {
            assert.equal(output.runsOn({ ...target, ...change }), false);
        }
    }
});

test('only declared native inputs and non-conflicting plugin destinations are accepted', t => {
    const { root, source } = fixture(t);
    assert.throws(() => uxp({ ...source, root: '..' }), /absolute/);
    assert.throws(() => uxp({ ...source, prebuilt: 'counter.uxpaddon' }), /sources or a prebuilt/);
    assert.throws(() => uxp({ root, files, prebuilt: 'counter.node' }), /prebuilt .uxpaddon/);
    assert.throws(() => uxp({ ...source, cpp: [] }), /C\+\+/);
    assert.throws(() => uxp({ ...source, rust: 'lib.a' }), /Rust/);
    assert.throws(() => uxp({ ...source, headers: 'one.h' }), /include/);
    const invalid = [
        '../entry.js', '/entry.js', 'C:/entry.js', 'bad\\entry.js', 'con.txt', 'icons//extra.svg', 'Manifest.json',
        'MAC/arm64/binary', 'win/x64/file', 'a.uxpaddon', 'a.node', 'Main.js', 'main.js/extra.js', 'ICONS',
    ];
    for (const name of invalid) {
        assert.throws(() => uxp({ ...source, files: { ...files, [name]: 'plugin/private.js' } }), /UXP destination/);
    }
});

test('manifest fields cannot redirect the plugin or select an unsupported host', t => {
    const { source, work, write } = fixture(t);
    const { inputs, build } = uxp(source).outputs.uxp;
    for (const [invalid, problem] of [
        [{ manifestVersion: 5 }, /v6/], [{ id: '../elsewhere' }, /plugin id/], [{ version: 1 }, /version/],
        [{ host: { app: 'ID', minVersion: '26.0.0' } }, /Photoshop/],
        [{ host: { app: 'PS', minVersion: '24.1.9' } }, /24\.2/],
        [{ addon: { name: '../../a.uxpaddon' } }, /addon.name/], [{ addon: { name: 'a.node' } }, /addon.name/],
        [{ requiredPermissions: { enableAddon: 'true' } }, /enableAddon/], [{ main: 'Main.js' }, /main/],
        [{ entrypoints: [] }, /entrypoint/], [{ entrypoints: [...manifest.entrypoints, ...manifest.entrypoints] }, /entrypoint/],
    ]) {
        write(invalid);
        assert.throws(() => inputs({ work }), problem);
        assert.throws(() => build({ work }), problem);
    }
    assert.deepEqual(fs.readdirSync(work), []);
});

test('both paths reject unsafe project inputs before reading or compiling them', t => {
    const { source, root, work } = fixture(t);
    fs.symlinkSync(join(root, 'plugin'), join(root, 'alias'), 'junction');
    for (const changes of [
        { manifest: 'alias/manifest.json' }, { cpp: ['../plugin/addon.cpp'] },
        { files: { ...files, 'extra.js': 'plugin/entry.js' } }, { headers: ['missing.h'] },
    ]) {
        for (const output of Object.values(uxp({ ...source, ...changes }).outputs)) {
            assert.throws(() => output.inputs({ work }), /unsafe|page path/);
        }
    }
    assert.deepEqual(fs.readdirSync(work), []);
});

test('Node checks do not require the Adobe SDK or trigger a plugin build', mac, t => {
    const { source, root, work } = fixture(t);
    const extension = uxp(source);
    const sdk = process.env.UXP_HYBRID_SDK;
    process.env.UXP_HYBRID_SDK = join(root, 'missing');
    try {
        const [sdkCheck, hostCheck] = extension.doctor({ config: { output: ['uxp', 'uxp-node'] } });
        assert.match(sdkCheck.fail, /UXP_HYBRID_SDK/);
        assert.ok(hostCheck.ok);
        assert.deepEqual(fs.readdirSync(work), []);
        const inputs = extension.outputs['uxp-node'].inputs({ work });
        assert.deepEqual(inputs.slice(0, 4), ['plugin/manifest.json', ...Object.values(files), 'addon.cpp'].map(file => join(root, file)));
        assert.ok(inputs.includes(join(work, 'compilers.json')));
        assert.throws(() => extension.outputs.uxp.build({ work }), /UXP_HYBRID_SDK/);
        assert.deepEqual(fs.readdirSync(work), ['compilers.json']);
    } finally {
        if (sdk === undefined) delete process.env.UXP_HYBRID_SDK;
        else process.env.UXP_HYBRID_SDK = sdk;
    }
});

test('the prebuilt layout contains only the selected files and a separate macOS library', mac, t => {
    const { root, work } = fixture(t);
    // Exercise Mach-O transport only. This library has no Adobe SDK registration.
    const prebuilt = 'original.uxpaddon';
    execFileSync('c++', ['-dynamiclib', 'addon.cpp', '-o', prebuilt], { cwd: root });
    const original = fs.readFileSync(join(root, prebuilt));
    const { outputs } = uxp({ root, files, prebuilt });
    assert.throws(() => outputs['uxp-node'].inputs(), /C\+\+ sources/);
    const { plugin } = outputs.uxp.build({ work });
    assert.deepEqual(plugin, { name: manifest.id, form: 'uxp-plugin', arch: process.arch });
    const directory = join(work, 'plugin');
    const binary = 'mac/' + process.arch + '/counter.uxpaddon';
    assert.deepEqual(fs.readdirSync(directory, { recursive: true }).sort(),
        ['manifest.json', 'main.js', 'mac', 'mac/' + process.arch, binary, 'icons', 'icons/logo.svg'].sort());
    assert.deepEqual(fs.readFileSync(join(directory, binary)), original);
    assert.equal(fs.readFileSync(join(directory, 'icons/logo.svg'), 'utf8'), '<svg/>');
    fs.mkdirSync(join(root, 'src/native'), { recursive: true });
    fs.writeFileSync(join(root, 'src/native/unrelated.cpp'), '#error not part of this plugin\n');
    fs.writeFileSync(join(root, 'package.json'), '{"name":"demo","private":true,"version":"1.0.0"}');
    fs.writeFileSync(join(root, 'crossbind.config.mjs'), `import uxp from '@crossbind/extension-uxp';
        export default { platforms: ['macos'], arch: process.arch, output: 'uxp',
            extensions: [uxp(${JSON.stringify({ files, prebuilt })})] };`);
    const pkg = new URL(import.meta.resolve('crossbind/package.json'));
    const cli = fileURLToPath(new URL(JSON.parse(fs.readFileSync(pkg, 'utf8')).bin.crossbind, pkg));
    execFileSync(process.execPath, [cli, 'build'], {
        cwd: root, timeout: 30000, env: { PATH: process.env.PATH, HOME: root, CROSSBIND_RUNNER: 'local' },
    });
    assert.deepEqual(fs.readFileSync(join(root, 'dist', manifest.id, binary)), original);
    fs.writeFileSync(join(root, prebuilt), 'invalid');
    assert.throws(() => outputs.uxp.build({ work }), /DYLIB/);
    assert.deepEqual(fs.readFileSync(join(directory, binary)), original);
    assert.deepEqual(fs.readdirSync(work), ['plugin']);
});

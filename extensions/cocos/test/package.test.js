import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import cocos, { install } from '@crossbind/extension-cocos';

const name = 'Inventory';
const asset = 'assets/scripts/Inventory.ts';
const hook = 'native/engine/mac/PreInventory.cmake';
const plugin = 'native/engine/mac/inventory/source.cpp';
const files = { [asset]: 'Inventory.ts', [hook]: 'register.cmake', [plugin]: 'source.cpp' };
const expected = { name, files: Object.keys(files) };

function fixture(t) {
    const root = fs.mkdtempSync(join(import.meta.dirname, 'source tree-'));
    t.after(() => fs.rmSync(root, { recursive: true, force: true }));
    const work = join(root, 'build');
    const project = join(root, 'project');
    fs.mkdirSync(work);
    fs.mkdirSync(join(project, 'native/engine/mac'), { recursive: true });
    fs.writeFileSync(join(project, 'package.json'), '{"creator":{"version":"3.8.7"}}');
    fs.writeFileSync(join(project, 'native/engine/mac/CMakeLists.txt'), '# Preserve this');
    fs.writeFileSync(join(root, 'Inventory.ts'), 'export const count = () => 3;');
    fs.writeFileSync(join(root, 'register.cmake'), 'list(APPEND CC_REGISTERED_PLUGINS inventory)');
    fs.writeFileSync(join(root, 'source.cpp'), 'int count() { return 3; }');
    const output = cocos({ root, name, files }).outputs.cocos;
    function build() {
        const result = output.build({
            work,
            run([tool, ...args], { in: cwd, env }) {
                assert.equal(tool, 'zip');
                execFileSync(tool, args, { cwd, env: { ...process.env, ZIPOPT: '-x assets/*', ...env } });
            },
        });
        const archive = 'Inventory-Creator-3.8.7.zip';
        assert.deepEqual(result, { [archive]: { name: archive, form: 'cocos-plugin' } });
        return join(work, archive);
    }
    return { root, work, project, build, output };
}

test('Creator discovery needs neither an engine nor native addons', () => {
    const script = "import cocos from '@crossbind/extension-cocos'; if (!cocos().outputs.cocos) process.exit(1);";
    execFileSync(process.execPath, ['--no-addons', '--input-type=module', '-e', script], {
        cwd: import.meta.dirname, env: { ...process.env, PATH: '' },
    });
    const descriptor = cocos();
    assert.equal(descriptor.contract, 13);
    assert.equal(descriptor.name, 'cocos');
    const { inputs, runsOn } = descriptor.outputs.cocos;
    assert.throws(inputs, /name and files/);
    const target = { platform: 'macos', arch: process.arch, buildType: 'release' };
    assert.equal(runsOn(target), ['arm64', 'x64'].includes(process.arch));
    for (const change of [{ platform: 'linux' }, { arch: 'other' }, { buildType: 'debug' }]) {
        assert.equal(runsOn({ ...target, ...change }), false);
    }
});

test('the CLI packages Creator sources in src/native without compiling them', t => {
    const { root } = fixture(t);
    const cpp = 'src/native/Inventory.cpp';
    const bytes = '#include "cocos/bindings/jswrapper/SeApi.h"\n';
    fs.mkdirSync(join(root, 'src/native'), { recursive: true });
    fs.writeFileSync(join(root, cpp), bytes);
    fs.writeFileSync(join(root, 'package.json'), '{"name":"demo","private":true,"version":"1.0.0"}');
    fs.writeFileSync(join(root, 'crossbind.config.mjs'), `import cocos from '@crossbind/extension-cocos';
        export default { platforms: ['macos'], arch: process.arch, output: 'cocos',
            extensions: [cocos(${JSON.stringify({ name, files: { ...files, [plugin]: cpp } })})] };`);
    const pkg = new URL(import.meta.resolve('crossbind/package.json'));
    const cli = fileURLToPath(new URL(JSON.parse(fs.readFileSync(pkg, 'utf8')).bin.crossbind, pkg));
    execFileSync(process.execPath, [cli, 'build'], {
        cwd: root, timeout: 30000, env: { PATH: process.env.PATH, HOME: root, CROSSBIND_RUNNER: 'local' },
    });
    const archive = join(root, 'dist/Inventory-Creator-3.8.7.zip');
    assert.equal(execFileSync('unzip', ['-p', archive, plugin], { encoding: 'utf8' }), bytes);
});

test('the builder and installer both reject unsafe or colliding destination lists', () => {
    assert.throws(() => cocos({ root: 'relative', name, files }), /absolute/);
    assert.throws(() => cocos({ name, files: [] }), /Map Creator/);
    for (const invalid of ['../outside', '-entry', 'folder/plugin', '*', '']) {
        assert.throws(() => cocos({ name: invalid, files }), /plugin name/);
    }
    for (const file of ['../outside.ts', 'assets/../../escape.ts', 'assets/a\\b.ts', 'assets/*.ts', 'assets/x\n.ts',
        'assets/scripts/inventory.ts', asset + '/child.ts', 'native/engine/mac/CMakeLists.txt', 'package.json']) {
        assert.throws(() => cocos({ name, files: { ...files, [file]: 'new.ts' } }), /Creator destination/);
        assert.throws(() => install('.', 'plugin.zip', { name, files: [...expected.files, file] }), /Creator destination/);
    }
    for (const missing of expected.files) {
        const partial = { ...files };
        delete partial[missing];
        assert.throws(() => cocos({ name, files: partial }), /TypeScript asset/);
    }
});

test('input checks run before cache lookup and again before staging', t => {
    const { root, work, build, output } = fixture(t);
    const { doctor } = cocos({ root, name, files });
    const config = { output: ['unity', 'cocos'] };
    assert.deepEqual(doctor({ config: { output: 'unity' } }), []);
    if (process.platform === 'darwin') assert.match(doctor({ config })[0].ok, /Creator sources/);
    assert.deepEqual(output.inputs().sort(), Object.values(files).map(file => join(root, file)).sort());
    const changed = join(root, 'source.cpp');
    fs.unlinkSync(changed);
    fs.symlinkSync('Inventory.ts', changed);
    assert.match(doctor({ config })[0].fail, /unsafe/);
    assert.throws(output.inputs, /unsafe/);
    assert.throws(build, /unsafe/);
    fs.unlinkSync(changed);
    fs.writeFileSync(changed, '');
    assert.throws(build, /nonempty/);
    fs.writeFileSync(changed, Buffer.alloc(1024 * 1024 + 1));
    assert.throws(build, /1 MiB/);
    assert.deepEqual(fs.readdirSync(work), []);
    const unsafe = cocos({ root, name, files: { ...files, [asset]: '../secret.ts' } });
    assert.throws(unsafe.outputs.cocos.inputs, /Invalid page path/);
});

test('a reproducible ZIP installs from the expected list alone and preserves local edits', t => {
    const { root, work, project, build } = fixture(t);
    const archive = build();
    const first = fs.readFileSync(archive);
    assert.deepEqual(fs.readFileSync(build()), first);
    fs.writeFileSync(join(root, 'source.cpp'), 'int count() { return 4; }');
    assert.notDeepEqual(fs.readFileSync(build()), first);
    for (const source of Object.values(files)) fs.unlinkSync(join(root, source));
    assert.deepEqual(fs.readdirSync(work), ['Inventory-Creator-3.8.7.zip']);
    assert.equal(install(project, archive, expected), 3);
    assert.equal(install(project, archive, expected), 0);
    assert.equal(fs.readFileSync(join(project, plugin), 'utf8'), 'int count() { return 4; }');
    fs.unlinkSync(join(project, asset));
    fs.writeFileSync(join(project, plugin), 'edited');
    assert.throws(() => install(project, archive, expected), /Preserving existing/);
    assert.equal(fs.existsSync(join(project, asset)), false);
    assert.equal(fs.readFileSync(join(project, plugin), 'utf8'), 'edited');
});

test('a wrong manifest, a new member or a redirected installation cannot add files', t => {
    const { root, project, build } = fixture(t);
    const archive = build();
    const redirected = join(project, 'native/engine/mac/inventory');
    fs.symlinkSync(root, redirected);
    assert.throws(() => install(project, archive, expected), /Unsafe project directory/);
    fs.unlinkSync(redirected);
    const update = file => execFileSync('zip', ['-qX', archive, file], { cwd: root, env: { PATH: process.env.PATH } });
    fs.writeFileSync(join(root, 'Inventory.json'), '{"creator":"3.8.6"}');
    update('Inventory.json');
    assert.throws(() => install(project, archive, expected), /3\.8\.7/);
    fs.writeFileSync(join(root, 'Inventory.json'), '{"creator":"3.8.7","sha256":{}}');
    update('Inventory.json');
    assert.throws(() => install(project, archive, expected), /digest list/);
    update('source.cpp');
    assert.throws(() => install(project, archive, expected), /package contents/);
    assert.equal(fs.existsSync(join(project, 'assets')), false);
    assert.equal(fs.existsSync(join(project, hook)), false);
    assert.equal(fs.existsSync(redirected), false);
});

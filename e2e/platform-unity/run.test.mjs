import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import config from './crossbind.config.mjs';
import { folders, name, plugins, readPackage, version } from './check.mjs';

function fixture(t) {
    const root = fs.mkdtempSync(join(import.meta.dirname, 'fixture-'));
    t.after(() => fs.rmSync(root, { recursive: true, force: true }));
    return root;
}

test('a standalone Player import never reuses a project or builds over a missing SDK', { skip: process.platform !== 'darwin' }, t => {
    const root = fixture(t);
    for (const file of ['player.mjs', 'check.mjs']) fs.copyFileSync(join(import.meta.dirname, file), join(root, file));
    const run = out => execFileSync(process.execPath, ['player.mjs', '--package', 'transported.tgz', '--out', out], {
        cwd: root, stdio: 'pipe', env: { ...process.env, CROSSBIND_UNITY_APP: join(root, 'missing.app') },
    });
    assert.throws(() => run(root), /Expected a new Unity project/);
    assert.throws(() => run('new'), /CROSSBIND_UNITY_APP/);
    assert.ok(!fs.existsSync(join(root, 'new')));
    assert.ok(!fs.existsSync(join(root, 'dist')));
});

test('UPM import rejects a different package, a non-dylib, a link and extra files', { skip: process.platform === 'win32' }, t => {
    const cwd = fixture(t);
    const file = join(cwd, 'bad.tgz');
    const root = join(cwd, 'package');
    const write = (entry, value = '') => fs.writeFileSync(join(root, entry), value);
    const attempt = () => {
        execFileSync('tar', ['-czf', file, 'package'], { cwd, env: { ...process.env, COPYFILE_DISABLE: '1' } });
        readPackage(file, 'ARM64');
    };
    for (const dir of folders) {
        fs.mkdirSync(join(root, dir), { recursive: true });
        write(dir + '.meta');
    }
    for (const path of ['package.json', 'Runtime/Probe.cs', 'Runtime/Crossbind.Probe.asmdef', 'Tests/Runtime/ProbeTests.cs',
        'Tests/Runtime/Crossbind.Probe.Tests.asmdef', plugins + '/libcrossbind_probe_cpp.dylib', plugins + '/libcrossbind_probe_rust.dylib']) {
        write(path);
        write(path + '.meta');
    }
    write('package.json', JSON.stringify({ name: 'other', version, unity: '6000.3' }));
    assert.throws(attempt, /Incorrect UPM manifest/);
    write('package.json', JSON.stringify({ name, version, unity: '6000.3' }));
    assert.throws(attempt, /ARM64 Mach-O dylib/);
    const probe = join(root, 'Runtime/Probe.cs');
    fs.unlinkSync(probe);
    fs.symlinkSync('../package.json', probe);
    assert.throws(attempt, /Incorrect UPM package contents/);
    fs.unlinkSync(probe);
    write('Runtime/Probe.cs');
    write('Runtime/Unexpected.cs');
    assert.throws(attempt, /Incorrect UPM package contents/);
});

test('Unity only builds release packages for the selected Mac architecture', () => {
    const { runsOn } = config.extensions[0].outputs.unity;
    const target = { platform: 'macos', arch: process.arch, buildType: 'release' };
    assert.ok(runsOn(target));
    assert.ok(!runsOn({ ...target, arch: process.arch === 'x64' ? 'arm64' : 'x64' }));
    assert.ok(!runsOn({ ...target, platform: 'ios' }));
    assert.ok(!runsOn({ ...target, buildType: 'debug' }));
});

test('a missing Unity SDK stops before replacing the last UPM package', { skip: process.platform !== 'darwin' }, () => {
    const cwd = import.meta.dirname;
    const manifest = new URL(import.meta.resolve('crossbind/package.json'));
    const cli = fileURLToPath(new URL(JSON.parse(fs.readFileSync(manifest, 'utf8')).bin.crossbind, manifest));
    const archive = join(cwd, 'dist/dev.crossbind.abi-probe-0.1.0.tgz');
    const read = () => fs.existsSync(archive) ? fs.readFileSync(archive) : null;
    const before = read();
    const result = spawnSync(process.execPath, [cli, 'build', '-o', 'unity'], {
        cwd, encoding: 'utf8', timeout: 20000, env: { ...process.env, CROSSBIND_UNITY_APP: join(cwd, 'absent.app') },
    });
    assert.equal(result.status, 1);
    assert.match(result.stderr, /CROSSBIND_UNITY_APP/);
    assert.deepEqual(read(), before);
});

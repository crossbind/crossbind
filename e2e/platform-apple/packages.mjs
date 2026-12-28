// node e2e/platform-apple/packages.mjs [watchos tvos visionos]
// Build a standalone SwiftUI project. All test edits stay in a copy of the fixture.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { cpSync, existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import config from './counter/crossbind.config.mjs';
import { outputDir, run, sdkTarget, selectSDKs, verifyMachine } from './probe.mjs';

const selected = selectSDKs(process.argv.slice(2), config.platforms);
const pkg = new URL(import.meta.resolve('crossbind/package.json'));
const cli = fileURLToPath(new URL(JSON.parse(readFileSync(pkg, 'utf8')).bin.crossbind, pkg));
const cwd = outputDir();
const dist = join(cwd, 'dist');
cpSync(join(import.meta.dirname, 'counter'), cwd, {
    recursive: true, filter: file => !['dist', '.crossbind', 'node_modules', 'target'].includes(basename(file)),
});

function invoke(args, failure) {
    const result = spawnSync(process.execPath, [cli, ...args], {
        cwd, encoding: 'utf8', timeout: 15 * 60_000, maxBuffer: 16 << 20,
        env: { ...process.env, CROSSBIND_RUNNER: 'local' },
    });
    if (result.error) throw result.error;
    const log = result.stdout + result.stderr;
    assert.equal(result.status, failure ? 1 : 0, log);
    if (failure) assert.match(log, failure);
    return log;
}

function verify(platform, arch, title) {
    const { sdk } = config.extensions.find(item => item.name === platform).platform.machines[arch];
    const target = sdkTarget(sdk, 'arm64');
    const directory = join(dist, platform, arch);
    const bundle = join(directory, 'Counter.app');
    const binary = join(bundle, 'Counter');
    const archive = join(directory, 'lib' + sdk + '-arm64.a');
    verifyMachine(archive, target, 2);
    assert.equal(verifyMachine(binary, target).includes('LC_CODE_SIGNATURE'), arch === 'simulator');
    if (arch === 'simulator') {
        const signature = spawnSync('codesign', ['--display', '--verbose=2', binary], { encoding: 'utf8' });
        assert.equal(signature.status, 0, signature.stderr);
        assert.match(signature.stderr, /^Signature=adhoc$/m);
        assert.doesNotMatch(signature.stderr, /^Authority=/m);
    }
    assert.equal(existsSync(join(bundle, '_CodeSignature')), false);
    assert.equal(existsSync(join(bundle, 'embedded.mobileprovision')), false);
    const info = JSON.parse(run('plutil', '-convert', 'json', '-o', '-', join(bundle, 'Info.plist')));
    assert.equal(info.CFBundleIdentifier, 'dev.crossbind.Counter');
    assert.equal(info.DTPlatformName, sdk);
    if (platform === 'watchos') assert.equal(info.WKWatchOnly, true);
    assert.equal(readFileSync(join(bundle, 'title.txt'), 'utf8'), title);
    for (const file of [archive, binary]) {
        const symbols = run('nm', '-U', file);
        assert.match(symbols, /\b[Tt] _cpp_double$/m);
        assert.match(symbols, /\b[Tt] _rust_double$/m);
    }
    const calls = run('otool', '-tvV', binary);
    assert.match(calls, /\bbl\s+_cpp_double\b/);
    assert.match(calls, /\bbl\s+_rust_double\b/);
}

const snapshot = () => readdirSync(dist, { recursive: true, withFileTypes: true })
    .filter(entry => entry.isFile())
    .map(entry => {
        const file = join(entry.parentPath, entry.name);
        return [file, createHash('sha256').update(readFileSync(file)).digest('hex')];
    }).sort();

const asset = join(cwd, 'assets/title.txt');
const initial = readFileSync(asset, 'utf8');
if (selected.length === config.platforms.length) invoke(['doctor']);
for (const platform of selected) {
    const args = ['build', '-o', 'swiftui', '-p', platform];
    const log = invoke(args);
    assert.match(log, /Verified unsigned/);
    assert.match(log, /Verified simulator/);
    for (const arch of config.arch) verify(platform, arch, initial);
    const before = snapshot();
    assert.doesNotMatch(invoke(args), /Verified (unsigned|simulator)/, 'An unchanged SwiftUI target was rebuilt.');
    assert.deepEqual(snapshot(), before);
    console.log('PASS standalone SwiftUI device, simulator and cache', platform);
}

const [platform] = selected;
const args = ['build', '-o', 'swiftui', '-p', platform, '-a', 'simulator'];
const updated = 'Double again';
writeFileSync(asset, updated);
assert.match(invoke(args), /Verified simulator/);
for (const name of selected) {
    verify(name, 'simulator', name === platform ? updated : initial);
    verify(name, 'device', initial);
}
const before = snapshot();
const source = join(cwd, 'counter.cpp');
const original = readFileSync(source);
writeFileSync(source, '#error invalid_counter_source\n');
invoke(args, /invalid_counter_source/);
assert.deepEqual(snapshot(), before);
writeFileSync(source, original);
invoke(args);
verify(platform, 'simulator', updated);
const cached = readdirSync(join(cwd, '.crossbind'), { recursive: true }).filter(file => file.endsWith('/Counter.app'));
assert.equal(cached.length, selected.length * config.arch.length, 'Expected one cached bundle per target.');
console.log('PASS selected SwiftUI resource update, failed C++ rebuild and recovery');

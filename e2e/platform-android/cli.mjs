// node e2e/platform-android/cli.mjs [tv|wear]
// Exercise the public package with only a consumer's Java, JNI, manifest and resources.
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { stageApp, verifyPackages } from './fixture.mjs';
import { buildTools } from './tools.mjs';

const root = import.meta.dirname;
const manifest = new URL(import.meta.resolve('crossbind/package.json'));
const cli = fileURLToPath(new URL(JSON.parse(readFileSync(manifest)).bin.crossbind, manifest));
const targets = process.argv.slice(2);
if (targets.length > 1 || (targets.length && !['tv', 'wear'].includes(targets[0]))) throw new Error('Choose tv or wear.');
const dist = join(root, 'dist');
mkdirSync(dist, { recursive: true });
for (const target of targets.length ? targets : ['tv', 'wear']) {
    const sdk = buildTools(target);
    const output = target === 'tv' ? 'android-tv' : 'wear-os';
    const project = mkdtempSync(join(dist, target + '-cli-'));
    console.log('CLI project', project);
    const main = stageApp(target, project, sdk.java);
    const bridge = target === 'tv' ? 'platform-android/bridge.cpp' : 'platform-android/wear/bridge.cpp';
    const header = 'platform-abi/host/probe.h';
    const cpp = [bridge, 'platform-abi/producer.cpp', 'platform-android/load.cpp'];
    for (const file of [...cpp, header]) {
        const destination = join(project, file);
        mkdirSync(dirname(destination), { recursive: true });
        copyFileSync(join(root, '..', file), destination);
    }
    writeFileSync(join(project, 'package.json'), JSON.stringify({
        name: 'screen', version: '1.0.0', private: true, dependencies: { ['@crossbind/extension-' + output]: '*' },
    }));
    const options = { id: 'dev.crossbind.' + target, cpp, headers: [header] };
    writeFileSync(join(project, 'crossbind.config.mjs'), `
import device from '@crossbind/extension-${output}';
export default {
    platforms: ['android'], arch: 'arm64', output: '${output}',
    extensions: [device(${JSON.stringify(options)})],
};
`);
    const run = (args, failure) => {
        const result = spawnSync(process.execPath, [cli, ...args], {
            cwd: project, encoding: 'utf8', timeout: 600000, maxBuffer: 16 << 20,
            env: { ...process.env, CROSSBIND_RUNNER: 'local' },
        });
        if (result.error) throw result.error;
        const log = result.stdout + result.stderr;
        if (failure) {
            assert.ok(result.status > 0, 'Expected the build to reject the invalid header');
            assert.match(log, failure);
        } else assert.equal(result.status, 0, log);
        return log;
    };
    const build = ['build', '-p', 'android', '-a', 'arm64', '-o', output];
    const base = join(project, 'dist', 'screen-' + output);
    const apk = base + '.apk';
    const bundle = base + '.aab';
    const snapshot = () => [apk, bundle].map(file => createHash('sha256').update(readFileSync(file)).digest('hex'));
    const raw = join(main, 'res/raw');
    mkdirSync(raw);
    const checkResources = name => {
        verifyPackages(target, sdk, main, apk, bundle);
        for (const [file, prefix] of [[apk, ''], [bundle, 'base/']]) {
            const files = execFileSync('unzip', ['-Z1', file], { encoding: 'utf8' }).split('\n');
            assert.ok(!files.some(entry => entry.endsWith('/.DS_Store')));
            const path = prefix + 'res/raw/' + name;
            assert.deepEqual(files.filter(entry => entry.startsWith(prefix + 'res/raw/')), [path]);
            assert.deepEqual(execFileSync('unzip', ['-p', file, path]), readFileSync(join(raw, name)));
        }
    };

    writeFileSync(join(raw, 'first.txt'), 'first');
    writeFileSync(join(main, '.DS_Store'), 'Finder');
    writeFileSync(join(raw, '.DS_Store'), 'Finder');
    assert.match(run(['doctor']), new RegExp(output + ': Android API ' + sdk.api));
    const rebuilding = new RegExp('Building Android package ' + output);
    assert.match(run(build), rebuilding);
    checkResources('first.txt');
    const first = snapshot();
    writeFileSync(join(raw, '.DS_Store'), 'Finder changed');
    assert.doesNotMatch(run(build), rebuilding);
    assert.deepEqual(snapshot(), first);
    console.log('PASS', output, 'unchanged APK and AAB from cache');

    const source = join(project, header);
    const saved = readFileSync(source);
    writeFileSync(source, '#error CrossbindHeaderChange\n');
    run(build, /CrossbindHeaderChange/);
    assert.deepEqual(snapshot(), first);
    console.log('PASS', output, 'a failed header edit preserved both packages');

    writeFileSync(source, saved);
    unlinkSync(join(raw, 'first.txt'));
    writeFileSync(join(raw, 'next.txt'), 'next');
    assert.match(run(build), rebuilding);
    checkResources('next.txt');
    console.log('PASS', output, 'resource refresh and recovery, removed file absent');
}

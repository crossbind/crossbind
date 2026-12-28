// node e2e/platform-android/run.mjs [tv|wear] [--check] with the Android SDK, JDK 17 and the app's cached Gradle dependencies.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import { runInNewContext } from 'node:vm';
import { stageApp, verifyPackages } from './fixture.mjs';
import { watchGradle } from './wear/hermes.mjs';
import { linkLibraries } from '../../extensions/app/src/devices/build.js';
import { buildTools } from './tools.mjs';

const root = import.meta.dirname;
const { positionals, values } = parseArgs({ allowPositionals: true, options: { check: { type: 'boolean' } } });
if (positionals.length > 1) throw new Error('Choose tv or wear.');
const [target = 'tv'] = positionals;
const sdk = buildTools(target);
const { tools, host: hostFlags, jdk, java, javac, gradle, env } = sdk;
if (values.check) process.exit(0);
const watch = target === 'wear';
const fixture = watch ? join(root, 'wear') : root;

const dist = join(root, 'dist');
mkdirSync(dist, { recursive: true });
const project = mkdtempSync(join(dist, target + '-'));
const main = stageApp(target, project, java);
const run = (tool, args, options) => execFileSync(tool, args, { cwd: project, encoding: 'utf8', ...options });
for (const file of ['build.gradle', 'settings.gradle', 'gradle.properties']) {
    copyFileSync(join(root, '../../extensions/app/android', file), join(project, file));
}
mkdirSync(join(project, 'gradle'));
copyFileSync(join(root, '../../extensions/app/android-verification-metadata.xml'), join(project, 'gradle/verification-metadata.xml'));
copyFileSync(join(root, '../../extensions/app/src/devices/build.gradle'), join(project, 'app/build.gradle'));
const assets = join(main, 'assets');

// Exercise the same Java and JNI code without an emulator. Only TV's WebView transport is simulated.
const native = [join(fixture, 'bridge.cpp'), join(root, '../platform-abi/producer.cpp')];
function verifyHost() {
    if (!hostFlags) return;
    const host = join(project, 'host');
    mkdirSync(host);
    const mainClass = join(main, 'java/dev/crossbind', target, watch ? 'Counter.java' : 'Screenings.java');
    run(javac, ['-d', host, mainClass, join(fixture, 'Probe.java')]);
    run('c++', ['-std=c++20', '-shared', '-fPIC', '-I' + join(jdk, 'include'), '-I' + join(jdk, 'include', process.platform),
        ...native, ...hostFlags, '-o', join(host, process.platform === 'darwin' ? 'libscreen.dylib' : 'libscreen.so')]);
    const args = ['-cp', host, '-Djava.library.path=' + host, 'dev.crossbind.' + target + '.Probe'];
    if (watch) return run(java, args, { stdio: 'inherit' });
    const status = { textContent: '' };
    const screenings = {
        postMessage(frame) {
            this.onmessage({ data: run(java, args, { input: Buffer.from(frame) }) });
        },
    };
    runInNewContext(readFileSync(join(assets, 'bridge.js'), 'utf8'), { window: { screenings }, document: { getElementById: () => status } });
    assert.match(status.textContent, /Native check passed/);
}
verifyHost();

linkLibraries({ target, project, sources: [...native, join(root, 'load.cpp')], library: 'screen', run, sdk });

// Reuse the pinned app toolchain offline. Put writes and the generated debug key in this fixture.
// The app's image pins the Linux AAPT2 artifact. Use the same local SDK tool that inspects this APK on a Mac.
run(gradle, ['--offline', '--no-daemon', '--max-workers=2', '-PdeviceAppId=dev.crossbind.' + target,
    '-Pandroid.aapt2FromMavenOverride=' + join(tools, 'aapt2'), ...(watch ? [watchGradle] : []),
    ':app:assembleDebug', ':app:bundleDebug'], {
    stdio: 'inherit', env,
});

const apk = join(project, 'app/build/outputs/apk/debug/app-debug.apk');
const bundle = join(project, 'app/build/outputs/bundle/debug/app-debug.aab');
verifyPackages(target, sdk, main, apk, bundle);

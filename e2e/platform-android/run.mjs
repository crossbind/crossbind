// node e2e/platform-android/run.mjs [tv|wear] with the Android SDK, JDK 17 and the app's cached Gradle dependencies.
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { copyFileSync, cpSync, existsSync, globSync, mkdirSync, mkdtempSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { basename, join } from 'node:path';
import { runInNewContext } from 'node:vm';
import android from '../../extensions/android/index.js';
import { copyPage } from '../platform-web/page.mjs';
import { hostHermes, prepareHermes, watchGradle } from './wear/hermes.mjs';

const root = import.meta.dirname;
const target = process.argv[2] || 'tv';
if (!['tv', 'wear'].includes(target)) throw new Error('Choose tv or wear.');
const watch = target === 'wear';
const fixture = watch ? join(root, 'wear') : root;
const api = watch ? '33' : '31';
const cache = process.env.GRADLE_USER_HOME || join(homedir(), '.gradle');
const sdk = process.env.ANDROID_HOME || process.env.ANDROID_SDK_ROOT;
if (!sdk) throw new Error('Set ANDROID_HOME to a local Android SDK with platform 36 and NDK 30.0.16248370.');
const bin = join(sdk, 'ndk/30.0.16248370/toolchains/llvm/prebuilt', process.platform + '-x86_64/bin');
const tools = join(sdk, 'build-tools/37.0.0');
for (const path of [bin, tools, join(sdk, 'platforms/android-36/android.jar')]) {
    if (!existsSync(path)) throw new Error('Missing Android SDK component: ' + path);
}

const dist = join(root, 'dist');
mkdirSync(dist, { recursive: true });
const project = mkdtempSync(join(dist, target + '-'));
const main = join(project, 'app/src/main');
const run = (tool, args, options) => execFileSync(tool, args, { cwd: project, encoding: 'utf8', ...options });
for (const file of ['build.gradle', 'settings.gradle', 'gradle.properties']) {
    copyFileSync(join(root, '../../extensions/app/android', file), join(project, file));
}
if (watch) {
    mkdirSync(join(project, 'gradle'));
    copyFileSync(join(root, '../../extensions/app/android-verification-metadata.xml'), join(project, 'gradle/verification-metadata.xml'));
}
cpSync(join(root, watch ? 'wear/src' : 'app/src'), join(project, 'app/src'), { recursive: true });
copyFileSync(join(root, 'app/build.gradle'), join(project, 'app/build.gradle'));
const resources = join(main, 'res/drawable-xhdpi');
mkdirSync(resources, { recursive: true });
run('java', ['-Djava.awt.headless=true', join(root, 'Banner.java'), resources, target]);
const assets = join(main, 'assets');
const linkHermes = watch && prepareHermes({ cache, project, assets, run, bin });
if (!watch) {
    copyPage(join(root, '../platform-web/tv'), assets, ['index.html', 'tv.js']);
    const html = join(assets, 'index.html');
    writeFileSync(html, readFileSync(html, 'utf8').replace('</body>', '<script src="./bridge.js"></script></body>'));
    copyFileSync(join(root, 'bridge.js'), join(assets, 'bridge.js'));
}

// Exercise the same Java and JNI code without an emulator. Only TV's WebView transport is simulated.
const native = [join(fixture, 'bridge.cpp'), join(root, '../platform-abi/producer.cpp')];
function verifyHost() {
    const extra = watch ? hostHermes() : [];
    if (!extra) {
        console.warn('SKIP Wear JNI host test: the app’s macOS Hermes framework is missing.');
        return;
    }
    const jdk = spawnSync('java', ['-XshowSettings:properties', '-version'], { encoding: 'utf8' })
        .stderr.match(/java\.home = (.+)/)[1].trim();
    const host = join(project, 'host');
    mkdirSync(host);
    const mainClass = join(main, 'java/dev/crossbind', target, watch ? 'Counter.java' : 'Screenings.java');
    run('javac', ['-d', host, mainClass, join(fixture, 'Probe.java')]);
    run('c++', ['-std=c++20', '-shared', '-fPIC', '-I' + join(jdk, 'include'), '-I' + join(jdk, 'include', process.platform),
        ...native, ...extra, '-o', join(host, process.platform === 'darwin' ? 'libscreen.dylib' : 'libscreen.so')]);
    const args = ['-cp', host, '-Djava.library.path=' + host, 'dev.crossbind.' + target + '.Probe'];
    if (watch) return run('java', args, { stdio: 'inherit' });
    const status = { textContent: '' };
    const screenings = {
        postMessage(frame) {
            this.onmessage({ data: run('java', args, { input: Buffer.from(frame) }) });
        },
    };
    runInNewContext(readFileSync(join(assets, 'bridge.js'), 'utf8'), { window: { screenings }, document: { getElementById: () => status } });
    assert.match(status.textContent, /Native check passed/);
}
verifyHost();

const abis = watch ? { 'arm64-v8a': 'aarch64', x86_64: 'x86_64' } : { 'armeabi-v7a': 'arm', 'arm64-v8a': 'aarch64' };
for (const [abi, cpu] of Object.entries(abis)) {
    const machine = { os: 'android', archInFiles: abi, cpu, version: api };
    const { buildEnv, compileFlags, linkFlags, triple } = android().platform.toolchain({ machine, threading: 'mt' });
    const directory = join(main, 'jniLibs', abi);
    mkdirSync(directory, { recursive: true });
    const compiler = join(bin, basename(buildEnv.CXX));
    const flags = [...compileFlags, '-std=c++20', '-fPIC', '-shared', '-nostdlib++', ...linkFlags, '-Wl,-z,defs,-z,max-page-size=16384'];
    const extra = watch ? linkHermes(abi, directory, compiler, flags, triple) : [];
    run(compiler, [...flags, '-fvisibility=hidden', ...native, ...extra, '-o', join(directory, 'libscreen.so')]);
}

// Reuse the pinned app toolchain offline. Put writes and the generated debug key in this fixture.
const gradle = process.env.GRADLE_HOME ? join(process.env.GRADLE_HOME, 'bin/gradle')
    : globSync(join(cache, 'wrapper/dists/gradle-9.8.1-bin/*/gradle-9.8.1/bin/gradle'))[0] || 'gradle';
// The app's image pins the Linux AAPT2 artifact. Use the same local SDK tool that inspects this APK on a Mac.
const wearArgs = watch ? [watchGradle, '-Pandroid.aapt2FromMavenOverride=' + join(tools, 'aapt2')] : [];
run(gradle, ['--offline', '--no-daemon', '--max-workers=2', ...wearArgs, ':app:assembleDebug', ':app:bundleDebug'], {
    stdio: 'inherit',
    env: {
        ...process.env, GRADLE_RO_DEP_CACHE: join(cache, 'caches'),
        GRADLE_USER_HOME: join(root, '.gradle/home'), ANDROID_USER_HOME: join(root, '.gradle/android'),
    },
});

const apk = join(project, 'app/build/outputs/apk/debug/app-debug.apk');
const bundle = join(project, 'app/build/outputs/bundle/debug/app-debug.aab');
const manifest = run(join(tools, 'aapt2'), ['dump', 'badging', apk]);
assert.ok(manifest.includes(`minSdkVersion:'${api}'`));
if (watch) {
    assert.match(manifest, /launchable-activity: name='dev\.crossbind\.wear\.MainActivity'/);
    assert.match(manifest, /uses-feature: name='android\.hardware\.type\.watch'/);
    const tree = run(join(tools, 'aapt2'), ['dump', 'xmltree', apk, '--file', 'AndroidManifest.xml']);
    assert.match(tree, /com\.google\.android\.wearable\.standalone.*\n.*android:value\(\w+\)=true/);
} else {
    assert.match(manifest, /leanback-launchable-activity: name='dev\.crossbind\.tv\.MainActivity'/);
    assert.match(manifest, /uses-feature: name='android\.software\.leanback'/);
    assert.match(manifest, /uses-feature-not-required: name='android\.hardware\.touchscreen'/);
    assert.match(manifest, /banner='res\/drawable-xhdpi-v4\/banner\.png'/);
}
assert.doesNotMatch(manifest, /android\.permission\.INTERNET/);
run(join(tools, 'apksigner'), ['verify', apk]);
run(join(tools, 'zipalign'), ['-c', '-P', '16', '4', apk]);
const libraries = watch ? ['libscreen.so', 'libhermesvm.so', 'libjsi.so', 'libfbjni.so', 'libc++_shared.so'] : ['libscreen.so'];
const system = ['libc.so', 'libdl.so', 'libm.so', 'libandroid.so', 'liblog.so'];
const machines = { 'armeabi-v7a': 'ARM', 'arm64-v8a': 'AArch64', x86_64: 'Advanced Micro Devices X86-64' };
const files = watch ? ['fbjni-LICENSE.txt', 'jsi-LICENSE.txt', 'libcxx-LICENSE.txt'] : ['index.html', 'tv.js', 'bridge.js'];
for (const file of [apk, bundle]) {
    const prefix = file === bundle ? 'base/' : '';
    const entries = run('unzip', ['-Z1', file]).trim().split('\n');
    const bytes = name => run('unzip', ['-p', file, prefix + name], { encoding: 'buffer', maxBuffer: 16 * 1024 * 1024 });
    if (file === bundle) assert.ok(entries.includes('BundleConfig.pb') && entries.includes('base/manifest/AndroidManifest.xml'));
    const dex = entries.filter(name => /(^|\/)classes\d*\.dex$/.test(name));
    assert.ok(dex.some(name => bytes(name.slice(prefix.length)).includes('Ldev/crossbind/' + target + '/MainActivity;')));
    if (watch) assert.ok(dex.some(name => bytes(name.slice(prefix.length)).includes('Lcom/facebook/jni/HybridData$Destructor;')));
    for (const asset of files) {
        assert.deepEqual(bytes('assets/' + asset), readFileSync(join(assets, asset)));
    }
    const image = bytes('res/drawable-xhdpi-v4/' + (watch ? 'icon.png' : 'banner.png'));
    assert.deepEqual([image.readUInt32BE(16), image.readUInt32BE(20)], watch ? [96, 96] : [320, 180]);
    assert.deepEqual(entries.filter(name => name.endsWith('.so')).sort(),
        Object.keys(abis).flatMap(abi => libraries.map(name => prefix + 'lib/' + abi + '/' + name)).sort());
    for (const abi of Object.keys(abis)) for (const name of libraries) {
        const data = bytes('lib/' + abi + '/' + name);
        const elf = run(join(bin, 'llvm-readelf'), ['-hlWd', '-'], { input: data });
        assert.equal(elf.match(/Machine:\s+(.+)/)[1], machines[abi]);
        if (name === 'libscreen.so') {
            const symbols = run(join(bin, 'llvm-readelf'), ['--dyn-syms', '-'], { input: data });
            assert.match(symbols, watch ? /GLOBAL\s+DEFAULT\s+\d+ Java_dev_crossbind_wear_Counter_step/
                : /GLOBAL\s+DEFAULT\s+\d+ Java_dev_crossbind_tv_Screenings_add/);
        }
        const segments = elf.split('\n').filter(line => /^\s*LOAD\s/.test(line));
        assert.ok(segments.length && segments.every(line => Number(line.trim().split(/\s+/).at(-1)) >= 16384));
        for (const [, dependency] of elf.matchAll(/NEEDED.*\[(.+?)\]/g)) assert.ok(system.includes(dependency) || libraries.includes(dependency), dependency);
    }
    console.log(`PASS ${file} (${statSync(file).size} bytes)`);
}

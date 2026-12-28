// node e2e/platform-android/run.mjs [tv|wear] [--check] with the Android SDK, JDK 17 and the app's cached Gradle dependencies.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { copyFileSync, cpSync, mkdirSync, mkdtempSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import { runInNewContext } from 'node:vm';
import { copyPage } from '../platform-web/page.mjs';
import { prepareHermes, watchGradle } from './wear/hermes.mjs';
import { buildTools, packageAssets } from './tools.mjs';

const root = import.meta.dirname;
const { positionals, values } = parseArgs({ allowPositionals: true, options: { check: { type: 'boolean' } } });
if (positionals.length > 1) throw new Error('Choose tv or wear.');
const [target = 'tv'] = positionals;
const { bin, tools, api, compilers, host: hostFlags, hermes, jdk, java, javac, gradle, env } = buildTools(target);
if (values.check) process.exit(0);
const watch = target === 'wear';
const fixture = watch ? join(root, 'wear') : root;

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
run(java, ['-Djava.awt.headless=true', join(root, 'Banner.java'), resources, target]);
const assets = join(main, 'assets');
const linkHermes = watch && prepareHermes({ hermes, project, assets, run, bin });
if (!watch) {
    copyPage(join(root, '../platform-web/tv'), assets, ['index.html', 'tv.js']);
    const html = join(assets, 'index.html');
    const page = readFileSync(html, 'utf8');
    assert.match(page, /<\/body>/, 'Expected the TV page to have a place for the Android bridge.');
    assert.doesNotMatch(page, /src="\.\/bridge\.js"/, 'The TV page already includes the Android bridge.');
    writeFileSync(html, page.replace('</body>', '<script src="./bridge.js"></script></body>'));
    copyFileSync(join(root, 'bridge.js'), join(assets, 'bridge.js'));
}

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

for (const [abi, { compiler, compileFlags, linkFlags, triple }] of Object.entries(compilers)) {
    const directory = join(main, 'jniLibs', abi);
    mkdirSync(directory, { recursive: true });
    const flags = [...compileFlags, '-std=c++20', '-fPIC', '-shared', '-nostdlib++', ...linkFlags, '-Wl,-z,defs,-z,max-page-size=16384'];
    const extra = watch ? linkHermes(abi, directory, compiler, flags, triple) : [];
    run(compiler, [...flags, '-fvisibility=hidden', ...native, ...extra, '-o', join(directory, 'libscreen.so')]);
}

// Reuse the pinned app toolchain offline. Put writes and the generated debug key in this fixture.
// The app's image pins the Linux AAPT2 artifact. Use the same local SDK tool that inspects this APK on a Mac.
const wearArgs = watch ? [watchGradle, '-Pandroid.aapt2FromMavenOverride=' + join(tools, 'aapt2')] : [];
run(gradle, ['--offline', '--no-daemon', '--max-workers=2', ...wearArgs, ':app:assembleDebug', ':app:bundleDebug'], {
    stdio: 'inherit', env,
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
for (const file of [apk, bundle]) {
    const prefix = file === bundle ? 'base/' : '';
    const entries = run('unzip', ['-Z1', file]).trim().split('\n');
    const bytes = name => run('unzip', ['-p', file, prefix + name], { encoding: 'buffer', maxBuffer: 16 * 1024 * 1024 });
    if (file === bundle) assert.ok(entries.includes('BundleConfig.pb') && entries.includes('base/manifest/AndroidManifest.xml'));
    const dex = entries.filter(name => /(^|\/)classes\d*\.dex$/.test(name));
    assert.ok(dex.some(name => bytes(name.slice(prefix.length)).includes('Ldev/crossbind/' + target + '/MainActivity;')));
    if (watch) assert.ok(dex.some(name => bytes(name.slice(prefix.length)).includes('Lcom/facebook/jni/HybridData$Destructor;')));
    for (const asset of packageAssets(target, entries, prefix)) {
        assert.deepEqual(bytes('assets/' + asset), readFileSync(join(assets, asset)));
    }
    const image = bytes('res/drawable-xhdpi-v4/' + (watch ? 'icon.png' : 'banner.png'));
    assert.deepEqual([image.readUInt32BE(16), image.readUInt32BE(20)], watch ? [96, 96] : [320, 180]);
    assert.deepEqual(entries.filter(name => name.endsWith('.so')).sort(),
        Object.keys(compilers).flatMap(abi => libraries.map(name => prefix + 'lib/' + abi + '/' + name)).sort());
    for (const abi of Object.keys(compilers)) for (const name of libraries) {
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

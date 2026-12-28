import assert from 'node:assert/strict';
import fs from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { device } from '../src/devices/index.js';
import { checkArchive, checkManifest, linkLibraries } from '../src/devices/build.js';
import { cachedDependencies } from '../src/devices/tools.js';

const id = 'org.example.player';
const tv = options => device('tv', { id, cpp: ['player.cpp'], ...options }, import.meta.dirname);

test('Android devices accept only explicit source lists and simple project-relative paths', () => {
    for (const options of [
        { root: '.' }, { main: '../app' }, { main: '/outside' }, { main: 'src\\main' },
        { id: 'demo' }, { id: 'demo.1app' }, { id: 'demo.app\n' }, { library: '../../x' }, { library: 'x.so' },
        { cpp: [] }, { cpp: 'player.cpp' }, { cpp: ['x.cpp', 'X.cpp'] }, { cpp: ['wrong.h'] },
        { cpp: ['src/../source.cpp'] }, { headers: 'header.h' }, { headers: ['.git/config'] },
    ]) assert.throws(() => tv(options));
    const list = ['player.cc', 'host/bridge.cxx'];
    const extension = tv({ cpp: list });
    list.push('extra.cpp');
    assert.deepEqual(extension.options.cpp, ['player.cc', 'host/bridge.cxx']);
    assert.equal(extension.options.main, 'app/src/main');
    assert.equal(extension.options.library, 'screen');
});

test('doctor and cache input collection reject symlinks and undeclared JNI payloads before resolving an SDK', t => {
    const root = fs.mkdtempSync(join(import.meta.dirname, 'project-'));
    t.after(() => fs.rmSync(root, { recursive: true, force: true }));
    fs.mkdirSync(join(root, 'main/assets'), { recursive: true });
    fs.writeFileSync(join(root, 'main/AndroidManifest.xml'), '<manifest/>');
    const check = (options, error) => {
        const descriptor = tv({ root, main: 'main', ...options });
        assert.match(descriptor.doctor({})[0].fail, error);
        assert.throws(() => descriptor.outputs['android-tv'].inputs({}), error);
    };
    check({}, /player\.cpp/);
    fs.writeFileSync(join(root, 'player.cpp'), '');
    fs.symlinkSync('main', join(root, 'alias'));
    check({ main: 'alias' }, /unsafe Android input/);
    check({ root: join(root, 'alias') }, /unsafe Android project root/);
    fs.symlinkSync('../../player.cpp', join(root, 'main/assets/private.txt'));
    check({}, /Unexpected Android source/);
    fs.unlinkSync(join(root, 'main/assets/private.txt'));
    fs.symlinkSync('../../player.cpp', join(root, 'main/assets/.DS_Store'));
    check({}, /Unexpected Android source/);
    fs.unlinkSync(join(root, 'main/assets/.DS_Store'));
    fs.mkdirSync(join(root, 'main/jniLibs'));
    check({}, /Unexpected Android source/);
    assert.throws(() => tv({ root, main: 'main' }).outputs['android-tv'].build({}), /Unexpected Android source/);
});

test('a cold Gradle cache identifies the missing plugin or target dependency before a build', t => {
    const cache = fs.mkdtempSync(join(import.meta.dirname, 'cache-'));
    t.after(() => fs.rmSync(cache, { recursive: true, force: true }));
    const add = (group, name, version, extension) => {
        const folder = join(cache, 'caches/modules-2/files-2.1', group, name, version, 'local');
        fs.mkdirSync(folder, { recursive: true });
        fs.writeFileSync(join(folder, name + '-' + version + '.' + extension), '');
    };
    assert.throws(() => cachedDependencies('tv', cache), /gradle-9\.4\.1\.jar.*prepare.*extension-android-tv/);
    add('com.android.tools.build', 'gradle', '9.4.1', 'jar');
    assert.throws(() => cachedDependencies('tv', cache), /webkit-1\.17\.1\.aar.*prepare.*extension-android-tv/);
    add('androidx.webkit', 'webkit', '1.17.1', 'aar');
    assert.doesNotThrow(() => cachedDependencies('tv', cache));
    assert.throws(() => cachedDependencies('wear', cache), /hermes-android.*prepare.*extension-wear-os/);
});

test('TV links a private C++ runtime, Wear shares Hermes’s runtime, both link Android and log', t => {
    for (const target of ['tv', 'wear']) {
        const project = fs.mkdtempSync(join(import.meta.dirname, 'jni-'));
        t.after(() => fs.rmSync(project, { recursive: true, force: true }));
        const compiler = { compiler: 'clang++', compileFlags: [], linkFlags: [], triple: 'aarch64-linux-android' };
        const sdk = { bin: 'bin', compilers: { 'arm64-v8a': compiler } };
        let linked;
        const run = (_, args) => { if (args.includes('code.cpp')) linked = args; };
        const build = () => linkLibraries({ target, project, sources: ['code.cpp'], library: 'test', run, sdk });
        build();
        for (const flag of ['-llog', '-landroid']) assert.ok(linked.indexOf(flag) > linked.indexOf('code.cpp'));
        assert.equal(linked.includes('-static-libstdc++'), target === 'tv');
        assert.equal(linked.includes('-nostdlib++'), target === 'wear');
        assert.equal(linked.includes('-lc++_shared'), target === 'wear');
        const license = join(project, 'app/src/main/assets/libcxx-LICENSE.txt');
        assert.match(fs.readFileSync(license, 'utf8'), /LLVM Project/);
        fs.writeFileSync(license, 'user asset');
        assert.throws(build, { code: 'EEXIST' });
        assert.equal(fs.readFileSync(license, 'utf8'), 'user asset');
    }
});

test('Android TV requires the selected id, API, launcher, banner and hardware features', () => {
    const lines = [
        `package: name='${id}' versionCode='1'`, "minSdkVersion:'31'", "application: label='Player' banner='res/banner.png'",
        `leanback-launchable-activity: name='${id}.Player'`, "uses-feature: name='android.software.leanback'",
        "uses-feature-not-required: name='android.hardware.touchscreen'",
    ];
    const verify = entries => checkManifest('tv', id, '31', entries.join('\n'));
    verify(lines);
    for (const removed of lines) assert.throws(() => verify(lines.filter(line => line !== removed)));
    assert.throws(() => verify(lines.map(line => line.replace("name='" + id + "'", "name='org.other'"))));
});

test('Wear OS requires its own launcher, hardware feature and standalone flag', () => {
    const lines = [
        `package: name='${id}' versionCode='1'`, "minSdkVersion:'33'", `launchable-activity: name='${id}.Player'`,
        "uses-feature: name='android.hardware.type.watch'",
    ];
    const tree = 'A: android:name="com.google.android.wearable.standalone"\n A: android:value(0x01010024)=true';
    const verify = (entries, xml) => checkManifest('wear', id, '33', entries.join('\n'), xml);
    verify(lines, tree);
    for (const removed of lines) assert.throws(() => verify(lines.filter(line => line !== removed), tree));
    assert.throws(() => verify(lines, tree.replace('true', 'false')));
    assert.throws(() => verify(lines, tree.replace('standalone', 'other')));
    assert.throws(() => verify(lines, tree.replace('com.google', 'other.com.google')));
});

test('APK and AAB retain their own DEX locations and exactly one native module per ABI', () => {
    const abis = ['arm64-v8a', 'armeabi-v7a'];
    for (const file of ['player.apk', 'player.aab']) {
        const bundle = file.endsWith('.aab');
        const entries = [
            ...(bundle ? ['base/dex/classes.dex', 'BundleConfig.pb', 'base/manifest/AndroidManifest.xml'] : ['classes.dex']),
            ...abis.map(abi => (bundle ? 'base/' : '') + 'lib/' + abi + '/libplayer.so'),
        ];
        const verify = list => checkArchive(list, file, abis, ['player']);
        verify(entries);
        assert.throws(() => verify([bundle ? 'base/classes.dex' : 'base/dex/classes.dex', ...entries.slice(1)]));
        assert.throws(() => verify(entries.slice(0, -1)));
        assert.throws(() => verify([...entries, entries[0]]));
    }
});

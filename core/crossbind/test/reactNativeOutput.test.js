import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import upath from 'upath';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { makeRoot, writeFiles } from './libraryTree.js';
import reactNative from '../../../extensions/react-native/index.js';
import { copyData, installLink, responseLine } from '../../../extensions/react-native/src/modules.js';
import { androidArch } from '../../../extensions/react-native/script/module.js';
import autolinking from '../../../extensions/react-native/react-native.config.js';
import { firstPlatform, jobsFor } from '../src/config/targets.js';
import { projectIntegrations } from '../src/integration/crossbind.js';
import { outputFor, outputsOf } from '../src/config/outputs.js';

const extension = reactNative();
const outputs = outputsOf([extension]);
const app = extension.outputs['react-native'];
let root;
beforeEach(() => { root = makeRoot(); });
afterEach(() => fs.rmSync(root, { recursive: true, force: true }));

test('a config wrapper may bring other extensions, as the Expo plugin brings the Android key', () => {
    const file = upath.resolve(import.meta.dirname, '../../../extensions/react-native/index.js');
    writeFiles(root, { 'crossbind.config.cjs': `module.exports = { output: 'react-native', extensions: [require(${JSON.stringify(file)}).default()] }` });
    expect(projectIntegrations(root).map(one => one.name)).toContain('react-native');
});

test.each(['ios', 'android'])('Metro sees the %s module before the app host and each output has its own runtime', platform => {
    expect(firstPlatform([], { CROSSBIND_PLATFORM: platform })).toBe(platform);
    const jobs = jobsFor([extension]).filter(job => job.platform === platform);
    expect(jobs[0].target.output).toBe('react-native-module');
    const byDefault = output => jobs.filter(job => job.target.output === output && !job.optIn);
    expect(byDefault('react-native-module')).toHaveLength(4);
    expect(byDefault('react-native')).toHaveLength(platform === 'ios' ? 2 : 4);
    expect(jobs.filter(job => job.target.output === 'react-native').every(job => job.arch !== 'simulator')).toBe(true);
});

test.each(['arm64', 'x64', 'arm'])('the %s Gradle configure keeps each parameter on one line and uses the app’s own React Native', arch => {
    writeFiles(root, { 'node_modules/react-native/package.json': { name: 'react-native' } });
    const context = { work: root, project: { root }, arch, platform: 'android', buildType: 'debug', output: 'react-native-module',
        args: ['-DPROJECT_NAME=wrong', '-DGLOB=a b;c', '-DCROSSBIND_LANGUAGE_LIBS=rust.a'] };
    const output = outputFor(outputs, context);
    expect(output.compiles).toBe(true);
    const name = `android-${arch}-debug.args`;
    expect(output.build(context)).toEqual({ [name]: 'react-native-module/' + name });
    expect(fs.readFileSync(upath.join(root, name), 'utf8').split('\n')).toEqual([
        '-DPROJECT_NAME=react-native-crossbind', '-DGLOB=a b;c', '-DCROSSBIND_LANGUAGE_LIBS=rust.a',
        '-DREACT_NATIVE_DIR=' + upath.join(root, 'node_modules/react-native'),
    ]);
});

test("Gradle's names of the processors are crossbind's machines, a TV's 32-bit one among them, which an app builds where it asks", () => {
    expect(['arm64-v8a', 'x86_64', 'armeabi-v7a', 'x86'].map(androidArch)).toEqual(['arm64', 'x64', 'arm', undefined]);
    const jobs = jobsFor([extension]).filter(job => job.platform === 'android' && job.target.output === 'react-native-module');
    expect([...new Set(jobs.filter(job => !job.optIn).map(job => job.arch))]).toEqual(['arm64', 'x64']);
    expect(jobs.some(job => job.arch === 'arm')).toBe(true);
});

test('the module passes the selected output directory to the native project on a cache hit', () => {
    const work = upath.join(root, 'work');
    const bridge = upath.join(root, 'one.i.cpp');
    writeFiles(root, {
        'work/metro.json': { hash: 'same', outputs: [bridge] },
        'work/metro.js': '', 'one.i.cpp': '',
    });
    const { imports } = outputFor(outputs, { platform: 'android', output: 'react-native-module' }).binding;
    const info = { project: { root }, platform: 'android', work, source: 'cmake', stamp: () => 'same',
        targets: [{ arch: 'x64', buildType: 'debug', data: { model: 'models' } }] };
    for (const dir of ['dist', 'another folder']) {
        const outDir = upath.join(root, dir);
        imports({ ...info, outDir });
        const file = 'react-native-module/android-x64-debug.args';
        expect(JSON.parse(fs.readFileSync(upath.join(root, '.crossbind', file + '.json'))))
            .toEqual({ file: upath.join(outDir, file), data: { model: 'models' }, source: 'cmake', stamp: 'same' });
    }
});

test('the Gradle asset task refreshes data and refuses paths outside its generated folder', () => {
    const script = upath.resolve(import.meta.dirname, '../../../extensions/react-native/script/build_android_assets.js');
    const dir = upath.join(root, 'generated/crossbindAssets');
    function copy(data) {
        writeFiles(root, { '.crossbind/react-native-module/android-arm64-release.args.json': { data } });
        return spawnSync(process.execPath, [script, 'arm64-v8a', dir], { cwd: root, encoding: 'utf8' });
    }
    writeFiles(root, { 'models/one.txt': 'one' });
    expect(copy({ models: 'data' }).status).toBe(0);
    const file = upath.join(dir, 'crossbind/data/one.txt');
    expect(fs.readFileSync(file, 'utf8')).toBe('one');
    expect(copy({ models: '../outside' }).stderr).toContain("outside the app's data folder");
    expect(fs.existsSync(file)).toBe(true);
    expect(copy({}).status).toBe(0);
    expect(fs.existsSync(file)).toBe(false);
});

test('data copies a folder two links name, and fails at a folder it reaches again: its copy, or one it came through', () => {
    writeFiles(root, { 'models/one.txt': 'one', 'shared/two.txt': 'two' });
    const models = upath.join(root, 'models');
    expect(() => copyData({ [models]: 'data' }, upath.join(models, 'out'))).toThrow('the folder it is copied to');
    expect(fs.existsSync(upath.join(models, 'out/data/out'))).toBe(false);
    fs.rmSync(upath.join(models, 'out'), { recursive: true });
    for (const link of ['a', 'b']) fs.symlinkSync(upath.join(root, 'shared'), upath.join(models, link), 'junction');
    copyData({ [models]: 'data' }, upath.join(root, 'out'));
    expect(['a', 'b'].map(link => fs.readFileSync(upath.join(root, 'out/data', link, 'two.txt'), 'utf8'))).toEqual(['two', 'two']);
    fs.symlinkSync(models, upath.join(models, 'loop'), 'junction');
    expect(() => copyData({ [models]: 'data' }, upath.join(root, 'out'))).toThrow('again');
    expect(fs.existsSync(upath.join(root, 'out/data/loop'))).toBe(false);
});

// React Native's autolinking hands CocoaPods the phase's position even when it has none, and pod install refuses an empty one.
test('the iOS data phase names a position CocoaPods takes', () => {
    const [phase] = autolinking.dependency.platforms.ios.scriptPhases;
    expect(['before_compile', 'after_compile', 'before_headers', 'after_headers', 'any']).toContain(phase.execution_position);
});

// Xcode runs the phase on a Mac alone.
test.skipIf(process.platform === 'win32')("the iOS app gets the SDK's data in crossbind/, as it is now, through its target's phase", () => {
    const [phase] = autolinking.dependency.platforms.ios.scriptPhases;
    expect(phase).toMatchObject({ name: 'crossbind data', always_out_of_date: '1' });
    const staged = upath.join(root, 'ios/.crossbind/ios/iphonesimulator.data');
    const app = upath.join(root, 'Build/Probe.app');
    const env = { ...process.env, PODS_ROOT: upath.join(root, 'ios/Pods'), PLATFORM_NAME: 'iphonesimulator',
        TARGET_BUILD_DIR: upath.join(root, 'Build'), UNLOCALIZED_RESOURCES_FOLDER_PATH: 'Probe.app' };
    function build(data) {
        copyData(data, staged);
        const run = spawnSync('sh', ['-c', phase.script], { env, encoding: 'utf8' });
        expect(run.stderr).toBe('');
        expect(run.status).toBe(0);
    }
    writeFiles(root, { 'models/one.txt': 'one', 'outside.txt': 'linked', 'ios/Pods/Manifest.lock': '', 'Build/Probe.app/Info.plist': 'plist' });
    fs.symlinkSync(upath.join(root, 'outside.txt'), upath.join(root, 'models/link.txt'));
    const models = { [upath.join(root, 'models')]: 'data' };
    build(models);
    expect(fs.readFileSync(upath.join(app, 'crossbind/data/one.txt'), 'utf8')).toBe('one');
    expect(fs.lstatSync(upath.join(app, 'crossbind/data/link.txt')).isFile()).toBe(true);
    fs.writeFileSync(upath.join(root, 'models/one.txt'), 'two');
    build(models);
    expect(fs.readFileSync(upath.join(app, 'crossbind/data/one.txt'), 'utf8')).toBe('two');
    build({});
    expect(fs.readdirSync(upath.join(app, 'crossbind'))).toEqual([]);
    expect(fs.readdirSync(app).sort()).toEqual(['Info.plist', 'crossbind']);
    expect(() => copyData({ [upath.join(root, 'models')]: '../../outside' }, staged)).toThrow("outside the app's data folder");
});

test('the iOS link keeps argument order, quotes paths, and wakes Xcode only on a changed list', () => {
    const bridge = upath.join(root, 'one bridge.a');
    writeFiles(root, { 'one bridge.a': 'bridge' });
    const context = { work: root, platform: 'ios', arch: 'device', output: 'react-native-module', buildType: 'release',
        link: ['libone.a', '-Wl,-force_load,' + bridge] };
    const output = outputFor(outputs, context);
    expect(output.build(context)).toEqual({ 'ios-device-release.link': 'react-native-module/ios-device-release.link' });
    const link = fs.readFileSync(upath.join(root, 'ios-device-release.link'), 'utf8');
    expect(link).toBe(`libone.a\n"-Wl,-force_load,${bridge}"\n`);
    installLink(root, 'iphoneos', link);
    fs.utimesSync(bridge, 1, 1);
    installLink(root, 'iphoneos', link);
    expect(fs.statSync(bridge).mtimeMs).toBe(1000);
    installLink(root, 'iphoneos', link.replace('libone', 'libtwo'));
    expect(fs.statSync(bridge).mtimeMs).toBeGreaterThan(1000);
    expect(() => responseLine('bad\nline')).toThrow(/argument/);
});

test.each([false, true])('changing bridge folders wakes the previous link through the project archive (whole %s)', whole => {
    const source = upath.join(root, 'Source-Debug/libapp.a');
    const dependency = upath.join(root, 'libother.a');
    const bridges = ['Bridge-a', 'Bridge-b'].map(dir => upath.join(root, dir, 'libapp.a'));
    const force = '-Wl,-force_load,';
    writeFiles(root, { 'Source-Debug/libapp.a': 'source', 'libother.a': 'dependency',
        'Bridge-a/libapp.a': 'first', 'Bridge-b/libapp.a': 'second' });
    const install = index => installLink(root, 'iphonesimulator', [
        force + dependency, (whole ? force : '') + source, force + bridges[index], '-lc++',
    ].map(responseLine).join('\n') + '\n');
    fs.utimesSync(dependency, 1, 1);
    install(0);
    for (const next of [1, 0]) {
        fs.utimesSync(source, 1, 1);
        install(next);
        expect(fs.statSync(source).mtimeMs).toBeGreaterThan(1000);
        fs.utimesSync(source, 1, 1);
        install(next);
        expect(fs.statSync(source).mtimeMs).toBe(1000);
    }
    expect(fs.statSync(dependency).mtimeMs).toBe(1000);
});

test('switching builders invalidates the local archive Xcode previously read, even if the new list shares none', () => {
    const old = '.crossbind/build/Source-Debug/ios/libapp.a';
    const other = upath.join(root, 'other.a');
    writeFiles(root, { [old]: 'source', 'module.a': 'module', 'other.a': 'unrelated' });
    const source = upath.join(root, old);
    const link = file => responseLine('-Wl,-force_load,' + file) + '\n';
    const install = content => installLink(root, 'iphoneos', content);
    const module = link(upath.join(root, 'module.a'));
    install(responseLine(source) + '\n' + link(upath.join(root, 'Bridge-a/libapp.a')));
    fs.utimesSync(source, 1, 1);
    install(module);
    expect(fs.statSync(source).mtimeMs).toBeGreaterThan(1000);

    // A stale or hand-edited response file must never cause a touch outside the build folders.
    writeFiles(root, { 'ios/.crossbind/ios/iphoneos.link': link(other) });
    fs.utimesSync(other, 1, 1);
    install(module);
    expect(fs.statSync(other).mtimeMs).toBe(1000);
});

test('the Android app gets its own version and asks Gradle only for the store format', () => {
    writeFiles(root, { 'android/app/build.gradle': 'applicationId "dev.demo"\nversionName "2.3"\nversionCode 5\nbuildTypes { release { signingConfig signingConfigs.debug } }' });
    const context = { platform: 'android', project: { root }, settings: {}, run: vi.fn(), forms: ['aab'], number: 8 };
    expect(app.product.facts(context)).toMatchObject({ id: 'dev.demo', version: '2.3', number: 5, isSigned: false });
    expect(Object.values(app.assemble(context))).toEqual([{ name: 'app-release.aab', form: 'aab' }]);
    const [args, options] = context.run.mock.calls[0];
    expect(args.slice(3)).toEqual(['bundleRelease']);
    expect(options.env.CROSSBIND_BUILD_NUMBER).toBe('8');
});

test('an unsigned Android release keeps its name even if an earlier signed APK is present', () => {
    const dir = 'android/app/build/outputs/apk/release';
    writeFiles(root, {
        [dir + '/app-release.apk']: 'old',
        [dir + '/app-release-unsigned.apk']: 'current',
        [dir + '/output-metadata.json']: JSON.stringify({ elements: [{ outputFile: 'app-release-unsigned.apk' }] }),
    });
    const made = app.assemble({ platform: 'android', project: { root }, settings: {}, run: vi.fn(), forms: ['apk'] });
    expect(Object.values(made)).toEqual([{ name: 'app-release-unsigned.apk', form: 'apk' }]);
});

test('the iOS archive uses the app target, not the first dependency in the workspace', () => {
    writeFiles(root, { 'ios/Demo.xcworkspace/contents.xcworkspacedata': '' });
    const run = vi.fn().mockReturnValueOnce(JSON.stringify([
        { buildSettings: { PRODUCT_NAME: 'Library' } },
        { buildSettings: { PRODUCT_TYPE: 'com.apple.product-type.application', PRODUCT_NAME: 'Demo', MARKETING_VERSION: '1.2' } },
    ]));
    const context = { platform: 'ios', project: { root }, work: root, settings: {}, log: vi.fn(), run };
    expect(app.product.facts(context)).toMatchObject({ name: 'Demo', version: '1.2' });
    expect(app.assemble(context)).toEqual({ 'Demo.xcarchive': { name: 'Demo.xcarchive', form: 'xcarchive' } });
    expect(run.mock.calls[1][0]).toContain('CODE_SIGNING_ALLOWED=NO');
    expect(run.mock.calls[1][0]).not.toContain('CURRENT_PROJECT_VERSION=undefined');
});

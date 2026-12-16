import fs from 'node:fs';
import upath from 'upath';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { makeRoot, writeFiles } from './libraryTree.js';
import reactNative from '../../../extensions/react-native/index.js';
import { installLink, responseLine } from '../../../extensions/react-native/src/modules.js';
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
    expect(jobs[0].target.runtimeEnv).toBe('react-native-module');
    expect(jobs.filter(job => job.target.runtimeEnv === 'react-native-module')).toHaveLength(4);
    expect(jobs.filter(job => job.target.runtimeEnv === 'react-native')).toHaveLength(platform === 'ios' ? 2 : 4);
    expect(jobs.filter(job => job.target.runtimeEnv === 'react-native').every(job => job.arch !== 'simulator')).toBe(true);
});

test.each(['arm64', 'x64'])('the %s Gradle configure keeps each parameter on one line and uses the app’s own React Native', arch => {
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

test('the Android app gets its own version and asks Gradle only for the store format', () => {
    writeFiles(root, { 'android/app/build.gradle': 'applicationId "dev.demo"\nversionName "2.3"\nversionCode 5\nbuildTypes { release { signingConfig signingConfigs.debug } }' });
    const context = { platform: 'android', project: { root }, settings: {}, run: vi.fn(), forms: ['aab'], number: 8 };
    expect(app.product.facts(context)).toMatchObject({ id: 'dev.demo', version: '2.3', number: 5, isSigned: false });
    expect(Object.values(app.assemble(context))).toEqual([{ name: 'app-release.aab', form: 'aab' }]);
    const [args, options] = context.run.mock.calls[0];
    expect(args.slice(3)).toEqual(['bundleRelease']);
    expect(options.env.CROSSBIND_BUILD_NUMBER).toBe('8');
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

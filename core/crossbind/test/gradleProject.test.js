import './hostFixture.js';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { PNG } from 'pngjs';
import upath from 'upath';
import { describe, expect, test, vi } from 'vitest';

const state = { config: { general: { name: 'demo-app' }, target: {}, app: {}, paths: {}, extensions: [] }, targets: [] };
vi.mock('./projectFixture.js', () => ({ default: state }));

const { default: pagePermissions } = await import('../../../extensions/page-permissions/index.js');
const { default: writeGradleProject } = await import('../../../extensions/app/src/actions/gradleProject.js');
const { androidVersion, appBuildNumber, appOutputName, publishApp } = await import('../../../extensions/app/src/actions/buildApp.js');
const { extensionPart } = await import('../../../extensions/app/src/utils/appExtensions.js');
const { extensionsOnTv, partsFor, partsOf } = await import('../../../extensions/app/src/product/parts.js');
const { default: quest } = await import('../../../extensions/quest/index.js');
const { default: openxr } = await import('../../../extensions/openxr/app.js');
const { default: androidTV } = await import('../../../extensions/android-tv/index.js');

function part(root, arch) {
    const dir = path.join(root, `demo-app.android-${arch}`);
    fs.mkdirSync(path.join(dir, 'lib'), { recursive: true });
    fs.mkdirSync(path.join(dir, 'app', 'page'), { recursive: true });
    ['libcrossbind_app.so', 'libjsi.so', 'libc++_shared.so'].forEach((lib) => fs.writeFileSync(path.join(dir, 'lib', lib), `${arch} ${lib}`));
    fs.writeFileSync(path.join(dir, 'app', 'host.hbc'), 'bytecode');
    return { arch, dir };
}

describe("an Android app's Gradle project", () => {
    test("lists the app's languages for the system's setting, and keeps the page as the language changes", ({ onTestFinished }) => {
        const root = fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-gradle-'));
        onTestFinished(() => fs.rmSync(root, { recursive: true, force: true }));
        const written = (name, languages) => {
            const to = upath.join(root, name);
            writeGradleProject(to, { parts: [part(root, 'x86_64')], id: 'com.example.demo', label: 'Demo', version: { name: '1', code: 1 }, languages });
            const main = upath.join(to, 'app/src/main');
            const list = upath.join(main, 'res/xml/crossbind_languages.xml');
            return { manifest: fs.readFileSync(upath.join(main, 'AndroidManifest.xml'), 'utf8'), list: fs.existsSync(list) && fs.readFileSync(list, 'utf8') };
        };
        const many = written('many', ['en', 'ar', 'zh-CN']);
        expect(many.list).toContain('<locale android:name="en" />\n    <locale android:name="ar" />\n    <locale android:name="zh-CN" />');
        expect(many.manifest).toContain('<application android:localeConfig="@xml/crossbind_languages" android:supportsRtl="true" ');
        expect(many.manifest).toMatch(/android:configChanges="[^"]*\|fontScale\|locale\|layoutDirection"/);
        const one = written('one', []);
        expect(one.list).toBe(false);
        expect(one.manifest).not.toMatch(/localeConfig|supportsRtl|layoutDirection/);
    });

    test('only an OpenXR app requiring head tracking starts its launcher in immersive mode', ({ onTestFinished }) => {
        const root = fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-gradle-'));
        onTestFinished(() => fs.rmSync(root, { recursive: true, force: true }));
        const to = upath.join(root, 'demo-android');
        const manifest = upath.join(root, 'headset.xml');
        const parts = [part(root, 'arm64-v8a')];
        function launch(required, permissions) {
            fs.writeFileSync(manifest, `<manifest><uses-feature android:required="${required}" android:name="android.hardware.vr.headtracking" /></manifest>`);
            writeGradleProject(to, {
                parts, id: 'com.example.demo', label: 'Demo', version: { name: '1', code: 1 },
                manifests: [{ name: 'headset', file: manifest }], extensionPermissions: permissions,
            });
            return fs.readFileSync(upath.join(to, 'app/src/main/AndroidManifest.xml'), 'utf8');
        }
        const permissions = ['org.khronos.openxr.permission.OPENXR'];
        const gradleOf = () => fs.readFileSync(upath.join(to, 'app/build.gradle'), 'utf8');
        const activityOf = (xml) => xml.match(/<activity android:name="dev\.crossbind\.app\.CrossbindActivity"[^>]*>/)[0];
        for (const flat of [launch(false, permissions), launch(true, [])]) {
            expect(flat).not.toContain('IMMERSIVE_HMD');
            expect(activityOf(flat)).not.toContain('excludeFromRecents');
            expect(gradleOf()).toMatch(/compileSdk 36\n[\s\S]*targetSdk 36\n/);
        }
        const xr = launch(true, permissions);
        expect(activityOf(xr)).toContain('android:screenOrientation="landscape" android:resizeableActivity="false" android:excludeFromRecents="true"');
        const launcher = xr.match(/<intent-filter>[\s\S]*?<\/intent-filter>/)[0];
        expect(launcher).toContain('android.intent.category.LAUNCHER');
        expect(launcher).toContain('org.khronos.openxr.intent.category.IMMERSIVE_HMD');
        expect(launcher).toContain('com.oculus.intent.category.VR');
        expect(gradleOf()).toContain("launchMode: 'singleTask', appTheme: '@android:style/Theme.Black.NoTitleBar.Fullscreen'");
        // The one level Meta's store takes for a VR app, which compiles against the app's own all the same.
        expect(gradleOf()).toMatch(/compileSdk 36\n[\s\S]*targetSdk 34\n/);
    });

    test('a hybrid app starts as a panel and opens OpenXR in its own private task', ({ onTestFinished }) => {
        const root = fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-gradle-'));
        onTestFinished(() => fs.rmSync(root, { recursive: true, force: true }));
        const to = upath.join(root, 'demo-android');
        const parts = [part(root, 'arm64-v8a')];
        let targetSystem;
        function build(...extensions) {
            const config = { platform: 'android', options: {}, app: { fileTypes: [], urlSchemes: [] }, project: {} };
            const { manifests, java, window, maven, permissions } = extensionPart(partsFor(partsOf(extensions), config), 'android');
            writeGradleProject(to, {
                parts, id: 'com.example.demo', label: 'Demo', version: { name: '1', code: 1 },
                manifests, java, window, maven, extensionPermissions: permissions, targetSystem,
            });
            return fs.readFileSync(upath.join(to, 'app/src/main/AndroidManifest.xml'), 'utf8');
        }
        const panel = quest({ hybrid: true, window: { width: 900 } });
        expect(() => build(panel)).toThrow(/hybrid: true.*openxr\(\)/);
        expect(() => build(quest(), openxr())).toThrow(/immersive OpenXR app has none/);
        expect(build(quest())).not.toMatch(/ImmersiveActivity|headtracking|metavr|oculus.intent/);
        const immersive = build(openxr());
        expect(immersive).not.toMatch(/ImmersiveActivity|metavr|category.2D/);
        expect(immersive).toContain('android:name="android.hardware.vr.headtracking" android:required="true"');
        const xml = build(panel, openxr());
        expect(xml).not.toMatch(/pvr\.|handtracking|HAND_TRACKING/);
        expect(xml).toContain('metavr:minSdkVersion="69" metavr:targetSdkVersion="207"');
        expect(xml).toContain('android:name="android.hardware.vr.headtracking" android:required="false"');
        expect(xml).toContain('android:name="android.hardware.screen.landscape" android:required="false"');
        // Meta's store asks for the graphics version of any app that opens VR.
        expect(xml).toContain('<uses-feature android:glEsVersion="0x00030000" android:required="true" />');
        for (const name of ['installLocation', 'com.oculus.supportedDevices', 'android.intent.category.LAUNCHER', 'ImmersiveActivity']) {
            expect(xml.split(name)).toHaveLength(2);
        }
        const launcher = xml.match(/<activity android:name="dev\.crossbind\.app\.CrossbindActivity"[\s\S]*?<\/activity>/)[0];
        expect(launcher).toContain('android:defaultWidth="900dp"');
        expect(launcher).toContain('android.intent.category.LAUNCHER');
        expect(launcher).toContain('com.oculus.intent.category.2D');
        expect(launcher).not.toMatch(/IMMERSIVE_HMD|category.VR|screenOrientation|excludeFromRecents/);
        const activity = xml.match(/<activity android:name="dev\.crossbind\.extension\.openxr\.ImmersiveActivity"[\s\S]*?<\/activity>/)[0];
        expect(activity).toContain('android:exported="false"');
        expect(activity).toContain('android:taskAffinity="${applicationId}.immersive"');
        expect(activity).toContain('android:screenOrientation="landscape"');
        expect(activity).toContain('@android:style/Theme.Black.NoTitleBar.Fullscreen');
        expect(activity).toContain('com.oculus.intent.category.VR');
        expect(activity).toContain('org.khronos.openxr.intent.category.IMMERSIVE_HMD');
        expect(activity).not.toMatch(/LAUNCHER|<layout/);
        const gradle = fs.readFileSync(upath.join(to, 'app/build.gradle'), 'utf8');
        // Google Play asks for the newest level, and Meta's store for an older one, which the upload to it names.
        expect(gradle).toContain('targetSdk 36');
        targetSystem = '34';
        build(panel, openxr());
        expect(fs.readFileSync(upath.join(to, 'app/build.gradle'), 'utf8')).toMatch(/compileSdk 36\n[\s\S]*targetSdk 34\n/);
        expect(gradle).toContain("launchMode: 'standard', appTheme: '@android:style/Theme.DeviceDefault.DayNight'");
        const hands = build(openxr({ handTracking: true }), panel);
        expect(hands).toContain('com.oculus.permission.HAND_TRACKING');
        expect(hands).toContain('android:name="oculus.software.handtracking" android:required="false"');
        expect(hands.match(/com\.oculus\.supportedDevices/g)).toHaveLength(1);
    });

    test("may sit on external storage where an extension's manifest says so, and nowhere else by itself", ({ onTestFinished }) => {
        const root = fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-gradle-'));
        onTestFinished(() => fs.rmSync(root, { recursive: true, force: true }));
        const to = upath.join(root, 'demo-android');
        const parts = [part(root, 'arm64-v8a')];
        const written = (...locations) => {
            const manifests = locations.map((location, index) => {
                const file = upath.join(root, `${index}.xml`);
                fs.writeFileSync(file, `<manifest xmlns:android="http://schemas.android.com/apk/res/android" android:installLocation="${location}"></manifest>`);
                return { name: 'headset', file };
            });
            writeGradleProject(to, { parts, id: 'com.example.demo', label: 'Demo', version: { name: '1', code: 1 }, manifests });
            return fs.readFileSync(upath.join(to, 'app/src/main/AndroidManifest.xml'), 'utf8');
        };
        expect(written()).not.toContain('installLocation');
        const [element] = written('auto', 'auto').match(/<manifest [^>]*>/);
        expect(element.match(/android:installLocation="auto"/g)).toHaveLength(1);
        expect(() => written('preferExternal')).toThrow('gives its <manifest> android:installLocation="preferExternal", of which it takes auto alone.');
    });

    test('opens in a window of the size an extension gives, which an immersive app has none of', ({ onTestFinished }) => {
        const root = fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-gradle-'));
        onTestFinished(() => fs.rmSync(root, { recursive: true, force: true }));
        const to = upath.join(root, 'demo-android');
        const parts = [part(root, 'arm64-v8a')];
        const written = (options) => {
            writeGradleProject(to, { parts, id: 'com.example.demo', label: 'Demo', version: { name: '1', code: 1 }, ...options });
            return fs.readFileSync(upath.join(to, 'app/src/main/AndroidManifest.xml'), 'utf8');
        };
        const owner = 'the extension headset';
        expect(written({})).not.toContain('<layout');
        const activityOf = (manifest) => manifest.match(/<activity android:name="dev\.crossbind\.app\.CrossbindActivity"[\s\S]*?<\/activity>/)[0];
        expect(activityOf(written({ window: { owner, width: 1024, height: 640 } }))).toContain('<layout android:defaultWidth="1024dp" android:defaultHeight="640dp" />');
        expect(activityOf(written({ window: { owner, width: 800, height: 600, minWidth: 360, minHeight: 500 }, urlSchemes: [{ scheme: 'demo' }] })))
            .toContain('<layout android:defaultWidth="800dp" android:defaultHeight="600dp" android:minWidth="360dp" android:minHeight="500dp" />');
        const manifest = upath.join(root, 'headset.xml');
        fs.writeFileSync(manifest, '<manifest><uses-feature android:name="android.hardware.vr.headtracking" android:required="true" /></manifest>');
        expect(() => written({
            window: { owner, width: 1024, height: 640 },
            manifests: [{ name: 'openxr', file: manifest }], extensionPermissions: ['org.khronos.openxr.permission.OPENXR'],
        })).toThrow('crossbind: the extension headset gives the app a window, and an immersive OpenXR app has none: list one of them in crossbind.config.js.');
    });

    test('writes Android extension IDs as non-translatable resources', ({ onTestFinished }) => {
        const root = fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-gradle-'));
        onTestFinished(() => fs.rmSync(root, { recursive: true, force: true }));
        const to = upath.join(root, 'demo-android');
        writeGradleProject(to, {
            parts: [part(root, 'arm64-v8a')], id: 'com.example.demo', label: 'Demo',
            version: { name: '1', code: 1 }, strings: { demo_id: 'ca-app-pub-123~123' },
        });
        expect(fs.readFileSync(upath.join(to, 'app/src/main/res/values/extension_ids.xml'), 'utf8'))
            .toContain('<string name="demo_id" translatable="false">ca-app-pub-123~123</string>');
    });

    test("packages each ABI's libraries and the app's files, under the app's id, name and version", () => {
        const root = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-gradle-'));
        const to = path.join(root, 'with space', 'demo-app-android');

        writeGradleProject(to, {
            parts: [part(root, 'arm64-v8a'), part(root, 'x86_64')],
            id: 'com.example.demo',
            label: "Demo's App",
            version: { name: '1.2.3-beta.1', code: 1002003 },
        });

        const main = path.join(to, 'app', 'src', 'main');
        const gradle = fs.readFileSync(path.join(to, 'app', 'build.gradle'), 'utf8');
        expect(fs.readFileSync(path.join(main, 'jniLibs', 'x86_64', 'libcrossbind_app.so'), 'utf8')).toBe('x86_64 libcrossbind_app.so');
        expect(fs.readFileSync(path.join(main, 'jniLibs', 'arm64-v8a', 'libc++_shared.so'), 'utf8')).toBe('arm64-v8a libc++_shared.so');
        expect(fs.readFileSync(path.join(main, 'assets', 'app', 'host.hbc'), 'utf8')).toBe('bytecode');
        expect(fs.existsSync(path.join(main, 'java', 'dev', 'crossbind', 'app', 'CrossbindActivity.java'))).toBe(true);
        expect(fs.readFileSync(path.join(main, 'java', 'dev', 'crossbind', 'app', 'Extensions.java'), 'utf8'))
            .toContain('        Map<String, Extension> all = new LinkedHashMap<>();\n        ALL = Collections.unmodifiableMap(all);\n');
        expect(gradle).toContain("applicationId 'com.example.demo'");
        expect(gradle).toContain('versionCode 1002003');
        expect(gradle).toContain("versionName '1.2.3-beta.1'");
        expect(gradle).toContain("abiFilters 'arm64-v8a', 'x86_64'");
        expect(gradle).toContain("manifestPlaceholders = [appName: 'Demo\\'s App', appIcon: '@android:drawable/sym_def_app_icon', launchMode: 'standard', appTheme: '@android:style/Theme.DeviceDefault.DayNight']");
        expect(fs.existsSync(path.join(main, 'res', 'mipmap-anydpi'))).toBe(false);
        expect(gradle).toMatch(/implementation\('com\.facebook\.hermes:hermes-android:\d+\.\d+\.\d+'\)/);
        // Android's default pattern would leave out the page's _app and .well-known directories.
        expect(gradle).toContain("ignoreAssetsPattern = '!.svn:!.git:!.ds_store:!*.scc:!CVS:!thumbs.db:!picasa.ini:!*~'");
        if (process.platform !== 'win32') expect(fs.statSync(path.join(to, 'gradlew')).mode & 0o111).not.toBe(0);
        fs.rmSync(root, { recursive: true, force: true });
    });

    test("sends plain http to any address where an extension asks for it, and else to the device's own loopback alone", () => {
        const root = upath.normalize(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-gradle-')));
        const config = (to) => fs.readFileSync(upath.join(to, 'app', 'src', 'main', 'res', 'xml', 'network_security_config.xml'), 'utf8');
        const plain = upath.join(root, 'plain-android');
        writeGradleProject(plain, { parts: [part(root, 'x86_64')], id: 'com.example.demo', label: 'Demo', version: { name: '1.0.0', code: 1 } });
        expect(config(plain)).not.toContain('<base-config');
        expect(config(plain)).toContain('<domain includeSubdomains="false">127.0.0.1</domain>');
        const cleartext = upath.join(root, 'cleartext-android');
        writeGradleProject(cleartext, { parts: [part(root, 'x86_64')], id: 'com.example.demo', label: 'Demo', version: { name: '1.0.0', code: 1 }, cleartext: true });
        expect(config(cleartext)).toContain('<base-config cleartextTrafficPermitted="true" />');
        expect(fs.readFileSync(upath.join(cleartext, 'app', 'src', 'main', 'AndroidManifest.xml'), 'utf8')).toContain('android:networkSecurityConfig="@xml/network_security_config"');
        fs.rmSync(root, { recursive: true, force: true });
    });

    test('writes the project anew in the folder it had, emptied, which a container that holds the folder goes on seeing', () => {
        const root = upath.normalize(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-gradle-')));
        const to = upath.join(root, 'demo-app-android');
        const write = () => writeGradleProject(to, { parts: [part(root, 'x86_64')], id: 'com.example.demo', label: 'Demo', version: { name: '1.0.0', code: 1 } });
        write();
        const { ino } = fs.statSync(to);
        fs.writeFileSync(upath.join(to, 'stale.txt'), 'from an earlier build');

        write();

        expect(fs.statSync(to).ino).toBe(ino);
        expect(fs.existsSync(upath.join(to, 'stale.txt'))).toBe(false);
        expect(fs.existsSync(upath.join(to, 'app', 'src', 'main', 'AndroidManifest.xml'))).toBe(true);
        fs.rmSync(root, { recursive: true, force: true });
    });

    test('asks Maven for nothing the android-app image did not resolve, so the image builds it offline', () => {
        const root = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-gradle-'));
        const to = path.join(root, 'demo-app-android');
        writeGradleProject(to, { parts: [part(root, 'arm64-v8a'), part(root, 'x86_64')], id: 'com.example.demo', label: 'demo-app', version: { name: '1.0.0', code: 1 } });
        const image = path.join(import.meta.dirname, '..', '..', '..', 'tooling', 'docker', 'android-app');
        const read = (file) => fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
        for (const file of ['settings.gradle', 'build.gradle', 'gradle.properties']) {
            expect(read(path.join(image, file))).toBe(read(path.join(to, file)));
        }
        // The image's verification metadata, which an app whose extensions ask Maven for more verifies by, with theirs.
        expect(read(upath.join(import.meta.dirname, '..', '..', '..', 'extensions', 'app', 'android-verification-metadata.xml')))
            .toBe(read(path.join(image, 'gradle', 'verification-metadata.xml')));
        expect(fs.existsSync(path.join(to, 'gradle', 'verification-metadata.xml'))).toBe(false);
        const written = read(path.join(to, 'app', 'build.gradle'));
        const warmed = read(path.join(image, 'app', 'build.gradle'));
        const block = (text, name) => text.match(new RegExp(`^( *)${name} \\{[\\s\\S]*?^\\1\\}`, 'm'))?.[0];
        for (const name of ['lint', 'packaging', 'dependencies']) {
            expect(block(warmed, name)).toBeTruthy();
            expect(block(warmed, name)).toBe(block(written, name));
        }
        expect(warmed.match(/^ {4}compileSdk \d+$/m)?.[0]).toBe(written.match(/^ {4}compileSdk \d+$/m)?.[0]);
        fs.rmSync(root, { recursive: true, force: true });
    });

    test("launches with the app's icon: its foregrounds, and the adaptive icon that puts them on white", () => {
        const root = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-gradle-'));
        const to = path.join(root, 'demo-app-android');
        const icons = { 'mipmap-mdpi/ic_launcher_foreground.png': 'mdpi png', 'mipmap-xxxhdpi/ic_launcher_foreground.png': 'xxxhdpi png' };
        writeGradleProject(to, { parts: [part(root, 'x86_64')], id: 'com.example.demo', label: 'Demo', version: { name: '1.0.0', code: 1 }, icons });
        const res = path.join(to, 'app', 'src', 'main', 'res');
        expect(fs.readFileSync(path.join(res, 'mipmap-xxxhdpi', 'ic_launcher_foreground.png'), 'utf8')).toBe('xxxhdpi png');
        expect(fs.readFileSync(path.join(res, 'mipmap-anydpi', 'ic_launcher.xml'), 'utf8'))
            .toContain('<foreground android:drawable="@mipmap/ic_launcher_foreground" />');
        expect(fs.readFileSync(path.join(to, 'app', 'build.gradle'), 'utf8')).toContain("appIcon: '@mipmap/ic_launcher'");
        expect(fs.readFileSync(path.join(to, 'app', 'src', 'main', 'AndroidManifest.xml'), 'utf8')).toContain('android:icon="${appIcon}"');
        fs.rmSync(root, { recursive: true, force: true });
    });

    test('shows app({ window: { backgroundColor } }) in its theme until the page paints, and none without it', () => {
        const root = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-gradle-'));
        const projectOf = (background) => {
            const to = path.join(root, `demo-${background ?? 'none'}`);
            writeGradleProject(to, { parts: [part(root, 'x86_64')], id: 'com.example.demo', label: 'Demo', version: { name: '1.0.0', code: 1 }, background });
            const main = path.join(to, 'app', 'src', 'main');
            return {
                manifest: fs.readFileSync(path.join(main, 'AndroidManifest.xml'), 'utf8'),
                gradle: fs.readFileSync(path.join(to, 'app', 'build.gradle'), 'utf8'),
                values: fs.readFileSync(path.join(main, 'res', 'values', 'background.xml'), 'utf8'),
            };
        };
        const colored = projectOf('#1e1e1e');
        expect(colored.manifest).toContain('android:theme="${appTheme}"');
        expect(colored.gradle).toContain("appTheme: '@style/CrossbindBackground'");
        expect(colored.values).toContain('<color name="crossbind_background">#1e1e1e</color>');
        expect(colored.values).toContain('<style name="CrossbindBackground" parent="@android:style/Theme.DeviceDefault.DayNight">');
        expect(colored.values).toContain('<item name="android:windowBackground">@color/crossbind_background</item>');
        const plain = projectOf(null);
        expect(plain.gradle).toContain("appTheme: '@android:style/Theme.DeviceDefault.DayNight'");
        expect(plain.values).toContain('<color name="crossbind_background">#00000000</color>');
        fs.rmSync(root, { recursive: true, force: true });
    });

    test('shows the dark one of app({ window: { backgroundColor } }) while the system is dark', () => {
        const root = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-gradle-'));
        const nightOf = (darkBackground) => {
            const to = path.join(root, `demo-${darkBackground ?? 'light'}`);
            writeGradleProject(to, {
                parts: [part(root, 'x86_64')], id: 'com.example.demo', label: 'Demo', version: { name: '1.0.0', code: 1 }, background: '#efece4', darkBackground,
            });
            return path.join(to, 'app', 'src', 'main', 'res', 'values-night', 'background.xml');
        };
        expect(fs.readFileSync(nightOf('#0c0d10'), 'utf8')).toContain('<color name="crossbind_background">#0c0d10</color>');
        expect(fs.existsSync(nightOf(null))).toBe(false);
        fs.rmSync(root, { recursive: true, force: true });
    });

    test('opens the links of app({ urlSchemes }) in its one activity, which a link that comes while it runs reaches as well', () => {
        const root = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-gradle-'));
        const projectOf = (urlSchemes) => {
            const to = path.join(root, `demo-${urlSchemes.length}`);
            writeGradleProject(to, { parts: [part(root, 'x86_64')], id: 'com.example.demo', label: 'Demo', version: { name: '1.0.0', code: 1 }, urlSchemes });
            return {
                manifest: fs.readFileSync(path.join(to, 'app', 'src', 'main', 'AndroidManifest.xml'), 'utf8'),
                gradle: fs.readFileSync(path.join(to, 'app', 'build.gradle'), 'utf8'),
            };
        };
        const { manifest, gradle } = projectOf(['myapp', 'other']);
        expect(manifest).toContain('android:launchMode="${launchMode}"');
        expect(gradle).toContain("launchMode: 'singleTask'");
        expect(manifest).toContain([
            '                <action android:name="android.intent.action.VIEW" />',
            '                <category android:name="android.intent.category.DEFAULT" />',
            '                <category android:name="android.intent.category.BROWSABLE" />',
            '                <data android:scheme="myapp" />',
            '                <data android:scheme="other" />',
            '            </intent-filter>',
            '        </activity>',
        ].join('\n'));
        const plain = projectOf([]);
        expect(plain.manifest).not.toContain('android.intent.action.VIEW');
        expect(plain.gradle).toContain("launchMode: 'standard'");
        fs.rmSync(root, { recursive: true, force: true });
    });

    test("opens app({ fileTypes })' files by their MIME types, else their extensions, and app({ links })' https links, which Android verifies", () => {
        const root = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-gradle-'));
        const to = path.join(root, 'demo');
        writeGradleProject(to, {
            parts: [part(root, 'x86_64')], id: 'com.example.demo', label: 'Demo', version: { name: '1.0.0', code: 1 },
            fileTypes: [
                { name: 'GeoJSON', extensions: ['geojson'], mimeTypes: ['application/geo+json'], role: 'editor', contentTypes: [] },
                { name: 'Track', extensions: ['trk'], mimeTypes: [], role: 'viewer', contentTypes: [] },
            ],
            links: ['example.com/invite', '*.example.org'],
        });
        const manifest = fs.readFileSync(path.join(to, 'app', 'src', 'main', 'AndroidManifest.xml'), 'utf8');
        const data = (lines) => lines.map((line) => `                <data ${line} />`).join('\n');
        expect(manifest).toContain(data(['android:scheme="content"', 'android:mimeType="application/geo+json"']));
        expect(manifest).not.toContain('android:scheme="file"');
        expect(manifest).toContain(data([
            'android:scheme="content"', 'android:host="*"', 'android:mimeType="*/*"',
            'android:pathPattern=".*\\\\.trk"', 'android:pathPattern=".*\\\\..*\\\\.trk"',
        ]));
        expect(manifest).toContain([
            '            <intent-filter android:autoVerify="true">',
            '                <action android:name="android.intent.action.VIEW" />',
            '                <category android:name="android.intent.category.DEFAULT" />',
            '                <category android:name="android.intent.category.BROWSABLE" />',
            data(['android:scheme="https"', 'android:host="example.com"', 'android:pathPrefix="/invite"']),
            '            </intent-filter>',
        ].join('\n'));
        expect(manifest).toContain(data(['android:scheme="https"', 'android:host="*.example.org"']));
        expect(fs.readFileSync(path.join(to, 'app', 'build.gradle'), 'utf8')).toContain("launchMode: 'singleTask'");
        fs.rmSync(root, { recursive: true, force: true });
    });

    test("shows app.shortcutItems as its icon's static shortcuts, with the app's icon, which the host's trampoline hands its activity", () => {
        const root = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-gradle-'));
        const projectOf = (shortcutItems, icons = null) => {
            const to = path.join(root, `demo-${shortcutItems.length}-${Boolean(icons)}`);
            writeGradleProject(to, { parts: [part(root, 'x86_64')], id: 'com.example.demo', label: 'Demo', version: { name: '1.0.0', code: 1 }, icons, shortcutItems });
            const main = path.join(to, 'app', 'src', 'main');
            const read = (file) => (fs.existsSync(path.join(main, file)) ? fs.readFileSync(path.join(main, file), 'utf8') : null);
            return {
                manifest: read('AndroidManifest.xml'), shortcuts: read('res/xml/shortcuts.xml'), labels: read('res/values/shortcuts.xml'),
                gradle: fs.readFileSync(path.join(to, 'app', 'build.gradle'), 'utf8'),
            };
        };
        const items = [
            { type: 'new-note', title: 'Tom\'s "new" note & <more>', subtitle: 'iOS alone', icon: 'compose' },
            { type: 'com.example.scan', title: '@scan 50% off\\', subtitle: null, icon: null },
            { type: '1', title: ' ?attr', subtitle: null, icon: null },
        ];
        const icons = { 'mipmap-mdpi/ic_launcher_foreground.png': 'mdpi png' };
        const { manifest, shortcuts, labels, gradle } = projectOf(items, icons);
        expect(manifest).toContain([
            '            <meta-data android:name="android.app.shortcuts" android:resource="@xml/shortcuts" />',
            '        </activity>',
        ].join('\n'));
        expect(manifest).toContain('<activity android:name="dev.crossbind.app.CrossbindShortcutActivity" android:exported="false" android:taskAffinity=""');
        expect(gradle).toContain("launchMode: 'singleTask'");
        expect(shortcuts).toContain([
            '    <shortcut android:shortcutId="new-note" android:icon="@mipmap/ic_launcher" android:shortcutShortLabel="@string/crossbind_shortcut_0">',
            '        <intent android:action="dev.crossbind.app.SHORTCUT" android:targetPackage="com.example.demo" android:targetClass="dev.crossbind.app.CrossbindShortcutActivity">',
            '            <extra android:name="dev.crossbind.app.shortcut" android:value="type:new-note" />',
            '        </intent>',
            '    </shortcut>',
        ].join('\n'));
        expect(shortcuts).toContain('<shortcut android:shortcutId="com.example.scan" android:icon="@mipmap/ic_launcher" android:shortcutShortLabel="@string/crossbind_shortcut_1">');
        expect(labels).toContain('    <string name="crossbind_shortcut_0" formatted="false">Tom\\\'s \\"new\\" note &amp; &lt;more&gt;</string>');
        expect(labels).toContain('    <string name="crossbind_shortcut_1" formatted="false">\\@scan 50% off\\\\</string>');
        // Android reads an extra of digits as a number, and a label that starts with ? after a space as a reference.
        expect(shortcuts).toContain('<extra android:name="dev.crossbind.app.shortcut" android:value="type:1" />');
        expect(labels).toContain('    <string name="crossbind_shortcut_2" formatted="false"> \\?attr</string>');
        // Without the app's icon, Android shows the launcher's own.
        expect(projectOf(items).shortcuts).toContain('<shortcut android:shortcutId="new-note" android:shortcutShortLabel="@string/crossbind_shortcut_0">');
        const plain = projectOf([]);
        expect(plain.manifest).not.toContain('android.app.shortcuts');
        expect([plain.shortcuts, plain.labels]).toEqual([null, null]);
        expect(plain.gradle).toContain("launchMode: 'standard'");
        fs.rmSync(root, { recursive: true, force: true });
    });

    test("asks Maven for its extensions' libraries, checking each file Gradle resolves by the image's metadata and theirs", () => {
        const root = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-gradle-'));
        const to = path.join(root, 'demo-app-android');
        const verification = path.join(root, 'verification-metadata.xml');
        fs.writeFileSync(verification, [
            '<verification-metadata>', '   <components>', '      <component group="com.example" name="demo-library" version="1.0.0">',
            '         <artifact name="demo-library-1.0.0.jar">', '            <sha256 value="91c7" origin="Generated by Gradle"/>', '         </artifact>',
            '      </component>', '   </components>', '</verification-metadata>', '',
        ].join('\n'));
        writeGradleProject(to, {
            parts: [part(root, 'x86_64')], id: 'com.example.demo', label: 'Demo', version: { name: '1.0.0', code: 1 },
            maven: [{ name: 'probe', coordinates: ['com.example:demo-library:1.0.0'], verification }],
        });
        expect(fs.readFileSync(path.join(to, 'app', 'build.gradle'), 'utf8')).toContain("    implementation 'com.example:demo-library:1.0.0'\n}\n");
        const merged = fs.readFileSync(path.join(to, 'gradle', 'verification-metadata.xml'), 'utf8');
        expect(merged).toContain('<component group="com.example" name="demo-library" version="1.0.0">');
        expect(merged).toContain('<component group="androidx.webkit" name="webkit"');
        fs.rmSync(root, { recursive: true, force: true });
    });

    test('combines Adapty and AppsFlyer backup exclusions only when both libraries are present', () => {
        const root = fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-gradle-'));
        const to = upath.join(root, 'demo-android');
        const main = upath.join(to, 'app/src/main');
        const manifest = () => fs.readFileSync(upath.join(main, 'AndroidManifest.xml'), 'utf8');
        const build = (names) => writeGradleProject(to, {
            parts: [part(root, 'arm64-v8a')], id: 'com.example.demo', label: 'Demo', version: { name: '1', code: 1 },
            maven: names.map((name) => {
                const dir = upath.resolve(import.meta.dirname, '../../../extensions', name, 'native');
                const verification = upath.join(dir, 'verification.xml');
                const [, group, artifact, version] = fs.readFileSync(verification, 'utf8')
                    .match(/<component group="([^"]+)" name="([^"]+)" version="([^"]+)">/);
                return { name, verification, coordinates: [[group, artifact, version].join(':')] };
            }),
        });
        try {
            for (const name of ['adapty', 'appsflyer']) {
                build([name]);
                expect(manifest()).not.toContain('android:fullBackupContent');
            }
            build(['appsflyer', 'adapty']);
            expect(manifest()).toContain('tools:replace="android:fullBackupContent,android:dataExtractionRules"');
            const rules = (file) => fs.readFileSync(upath.join(main, 'res/xml', file), 'utf8');
            for (const file of ['AdaptySDKPrefs.xml', 'appsflyer-data', 'appsflyer-purchase-data', 'afpurchases.db']) {
                expect(rules('crossbind_backup.xml')).toContain(`path="${file}"`);
                expect(rules('crossbind_extraction.xml').split(`path="${file}"`)).toHaveLength(3);
            }
        } finally {
            fs.rmSync(root, { recursive: true, force: true });
        }
    });

    test("takes each extension's Java beside the activity, which calls its class and knows the holder of each role, and refuses one that brings a file the project has", () => {
        const root = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-gradle-'));
        const to = path.join(root, 'demo-app-android');
        const javaOf = (name, file, className, roles = []) => {
            const dir = path.join(root, name, 'android');
            fs.mkdirSync(path.dirname(path.join(dir, file)), { recursive: true });
            fs.writeFileSync(path.join(dir, file), `package ${className.replace(/\.[^.]+$/, '')};`);
            return { name, dir, className, roles };
        };
        const write = (java) => writeGradleProject(to, { parts: [part(root, 'x86_64')], id: 'com.example.demo', label: 'Demo', version: { name: '1.0.0', code: 1 }, java });
        const clipboard = path.join('dev', 'crossbind', 'clipboard', 'ClipboardExtension.java');
        const kotlin = path.join('dev', 'crossbind', 'storage', 'Keychain.kt');
        const storage = javaOf('secure-storage', path.join('dev', 'crossbind', 'storage', 'StorageExtension.java'), 'dev.crossbind.storage.StorageExtension');
        fs.writeFileSync(path.join(storage.dir, kotlin), 'package dev.crossbind.storage');
        write([javaOf('clipboard', clipboard, 'dev.crossbind.clipboard.ClipboardExtension', ['page-dialogs', 'page-files']), storage]);
        const sources = path.join(to, 'app', 'src', 'main', 'java');
        expect(fs.readFileSync(path.join(sources, clipboard), 'utf8')).toBe('package dev.crossbind.clipboard;');
        // Kotlin beside the Java, which the Android Gradle plugin compiles with it.
        expect(fs.readFileSync(path.join(sources, kotlin), 'utf8')).toBe('package dev.crossbind.storage');
        expect(fs.existsSync(path.join(sources, 'dev', 'crossbind', 'app', 'CrossbindActivity.java'))).toBe(true);
        // In the extensions' order, in which each hears what the activity does.
        expect(fs.readFileSync(path.join(sources, 'dev', 'crossbind', 'app', 'Extensions.java'), 'utf8')).toContain(`        Map<String, Extension> all = new LinkedHashMap<>();
        all.put("clipboard", new dev.crossbind.clipboard.ClipboardExtension());
        all.put("secure-storage", new dev.crossbind.storage.StorageExtension());
        ALL = Collections.unmodifiableMap(all);
        Map<String, Extension> roles = new HashMap<>();
        roles.put("page-dialogs", all.get("clipboard"));
        roles.put("page-files", all.get("clipboard"));
        ROLES = Collections.unmodifiableMap(roles);
`);
        for (const [name, file] of [['activity', 'CrossbindActivity.java'], ['registry', 'Extensions.java']]) {
            const shadow = path.join('dev', 'crossbind', 'app', file);
            expect(() => write([javaOf(name, shadow, 'dev.crossbind.app.Shadow')]))
                .toThrow(`crossbind: the extension ${name} has ${shadow} in its Java, which the app's Gradle project has already.`);
        }
        fs.rmSync(root, { recursive: true, force: true });
    });

    test("an old WebView's screen opens Google Play, which Android shows an app that asks for it alone", () => {
        const main = upath.join(import.meta.dirname, '../../../extensions/app/android/app/src/main');
        const [, play] = fs.readFileSync(upath.join(main, 'java/dev/crossbind/app/OldWebView.java'), 'utf8').match(/setPackage\("([^"]+)"\)/);

        expect(fs.readFileSync(upath.join(main, 'AndroidManifest.xml'), 'utf8')).toMatch(new RegExp(`<queries>\\s*<package android:name="${play}" />\\s*</queries>`));
    });

    test('is not written from no part at all', () => {
        expect(() => writeGradleProject(path.join(os.tmpdir(), 'crossbind-none'), { parts: [], id: 'a.b', version: { name: '1', code: 1 } }))
            .toThrow('no part of the Android app demo-app is built');
    });

    test("takes only an Android application id, which it makes from the project's name without app({ id })", () => {
        const android = { platform: 'android', arch: 'x86_64', buildType: 'release' };
        const to = path.join(os.tmpdir(), 'crossbind-android-id');
        state.config.app = { id: 'com.example.my-app' };
        expect(() => publishApp(android, { to })).toThrow('"com.example.my-app" (app({ id }), else made from the project\'s name) is no Android application id');
        state.config.app = {};
        // dev.crossbind.demo_app passes, and only the missing parts stop the project.
        expect(() => publishApp(android, { to })).toThrow('no part of the Android app demo-app is built');
        state.config.general.name = '3d-viewer';
        expect(() => publishApp(android, { to })).toThrow('"dev.crossbind.3d_viewer" (app({ id }), else made');
        state.config.general.name = 'demo-app';
    });

    test('asks for the Android permissions behind app({ permissions }), and no other', () => {
        const root = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-gradle-'));
        const manifestOf = (permissions) => {
            const to = path.join(root, `demo-${permissions.length}`);
            writeGradleProject(to, { parts: [part(root, 'x86_64')], id: 'com.example.demo', label: 'Demo', version: { name: '1.0.0', code: 1 }, permissions });
            return fs.readFileSync(path.join(to, 'app', 'src', 'main', 'AndroidManifest.xml'), 'utf8');
        };
        expect(manifestOf(['camera', 'location'])).toContain([
            '    <uses-permission android:name="android.permission.INTERNET" />',
            '    <uses-permission android:name="android.permission.CAMERA" />',
            '    <uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />',
            '    <uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />',
        ].join('\n'));
        expect(manifestOf(['microphone'])).toContain('android.permission.RECORD_AUDIO');
        const plain = manifestOf([]);
        expect(plain).toContain('android.permission.INTERNET');
        expect(plain.match(/uses-permission/g)).toHaveLength(1);
        // The page may ask for the devices app({ permissions }) lists alone, whatever an extension's Java asks for.
        const listed = (count) => fs.readFileSync(path.join(root, `demo-${count}`, 'app', 'src', 'main', 'res', 'values', 'permissions.xml'), 'utf8');
        expect(listed(2)).toContain('<string-array name="crossbind_permissions">\n        <item>camera</item>\n        <item>location</item>\n    </string-array>');
        expect(listed(0)).toContain('<string-array name="crossbind_permissions">\n    </string-array>');
        fs.rmSync(root, { recursive: true, force: true });
    });

    test('needs no hardware for app({ permissions }), which Google Play takes a permission for, unless an extension says so', () => {
        const root = upath.normalize(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-gradle-')));
        const file = upath.join(root, 'AndroidManifest.xml');
        const featuresOf = (options) => {
            const to = upath.join(root, 'demo');
            writeGradleProject(to, { parts: [part(root, 'x86_64')], id: 'com.example.demo', label: 'Demo', version: { name: '1.0.0', code: 1 }, ...options });
            const manifest = fs.readFileSync(upath.join(to, 'app', 'src', 'main', 'AndroidManifest.xml'), 'utf8');
            return [...manifest.matchAll(/<uses-feature android:name="([^"]+)" android:required="(true|false)" \/>/g)].map(([, name, required]) => [name, required]);
        };
        expect(featuresOf({ permissions: ['camera', 'microphone', 'location'] })).toEqual([
            ['android.hardware.camera', 'false'],
            ['android.hardware.camera.autofocus', 'false'],
            ['android.hardware.microphone', 'false'],
            ['android.hardware.location', 'false'],
        ]);
        expect(featuresOf({})).toEqual([]);
        fs.writeFileSync(file, '<manifest xmlns:android="x">\n<uses-feature android:name="android.hardware.camera" android:required="true" />\n</manifest>');
        expect(featuresOf({ permissions: ['camera'], manifests: [{ name: 'scanner', file }] })).toEqual([
            ['android.hardware.camera', 'true'],
            ['android.hardware.camera.autofocus', 'false'],
        ]);
        fs.rmSync(root, { recursive: true, force: true });
    });

    test("asks for its extensions' permissions too, each once, and takes their manifests' elements and their resources", () => {
        const root = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-gradle-'));
        const to = path.join(root, 'demo-app-android');
        const file = path.join(root, 'share', 'AndroidManifest.xml');
        fs.mkdirSync(path.join(root, 'share', 'res', 'xml'), { recursive: true });
        fs.writeFileSync(file, [
            '<?xml version="1.0" encoding="utf-8"?>',
            '<!-- <application android:label="not this one"> -->',
            '<!<!---->-- <application android:label="nor this one, which one pass of removing comments leaves"> -->',
            '<manifest xmlns:android="http://schemas.android.com/apk/res/android" xmlns:tools="http://schemas.android.com/tools">',
            '    <queries>',
            '        <intent><action android:name="android.intent.action.SEND" /></intent>',
            '    </queries>',
            '    <application>',
            '        <provider android:name="androidx.core.content.FileProvider" android:authorities="${applicationId}.share"',
            '            android:exported="false" android:grantUriPermissions="true">',
            '            <meta-data android:name="android.support.FILE_PROVIDER_PATHS" android:resource="@xml/share_paths" />',
            '        </provider>',
            '    </application>',
            '</manifest>',
        ].join('\n'));
        fs.writeFileSync(path.join(root, 'share', 'res', 'xml', 'share_paths.xml'), '<paths><cache-path name="shared" path="shared/" /></paths>\n');
        writeGradleProject(to, {
            parts: [part(root, 'x86_64')], id: 'com.example.demo', label: 'Demo', version: { name: '1.0.0', code: 1 }, permissions: ['camera'],
            extensionPermissions: ['android.permission.CAMERA', 'android.permission.READ_CONTACTS'], manifests: [{ name: 'share', file }],
            resources: [{ name: 'share', dir: path.join(root, 'share', 'res') }],
        });
        const main = path.join(to, 'app', 'src', 'main');
        const manifest = fs.readFileSync(path.join(main, 'AndroidManifest.xml'), 'utf8');
        expect(manifest).toContain([
            '    <uses-permission android:name="android.permission.INTERNET" />',
            '    <uses-permission android:name="android.permission.CAMERA" />',
            '    <uses-permission android:name="android.permission.READ_CONTACTS" />',
            '    <queries>',
            '        <intent><action android:name="android.intent.action.SEND" /></intent>',
            '    </queries>',
        ].join('\n'));
        expect(manifest).toContain([
            '        <provider android:name="androidx.core.content.FileProvider" android:authorities="${applicationId}.share"',
            '            android:exported="false" android:grantUriPermissions="true">',
            '            <meta-data android:name="android.support.FILE_PROVIDER_PATHS" android:resource="@xml/share_paths" />',
            '        </provider>',
            '    </application>',
        ].join('\n'));
        expect(manifest).not.toContain('not this one');
        expect(manifest.match(/android\.permission\.CAMERA/g)).toHaveLength(1);
        expect(fs.readFileSync(path.join(main, 'res', 'xml', 'share_paths.xml'), 'utf8')).toContain('cache-path');
        fs.rmSync(root, { recursive: true, force: true });
    });

    test("puts its extensions' assets beside the app's, and replaces none", () => {
        const root = upath.normalize(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-gradle-')));
        const to = upath.join(root, 'demo-app-android');
        const write = (name, file) => {
            fs.mkdirSync(upath.dirname(upath.join(root, name, file)), { recursive: true });
            fs.writeFileSync(upath.join(root, name, file), name);
            return { name, dir: upath.join(root, name) };
        };
        const made = (assets) => writeGradleProject(to, {
            parts: [part(root, 'x86_64')], id: 'com.example.demo', label: 'Demo', version: { name: '1.0.0', code: 1 }, assets,
        });
        const engine = write('engine', '.engine/list.cfg');
        made([engine]);
        expect(fs.readFileSync(upath.join(to, 'app', 'src', 'main', 'assets', '.engine', 'list.cfg'), 'utf8')).toBe('engine');
        expect(() => made([engine, write('other', '.engine/list.cfg')])).toThrow(/the extension other has \.engine[\\/]list\.cfg in its assets, which the app's Gradle project has already\./);
        expect(() => made([write('taker', 'app/page/index.html')])).toThrow("crossbind: the extension taker has app/ in its assets, which is the app's own.");
        fs.rmSync(root, { recursive: true, force: true });
    });

    test('takes the Java alone of folders that hold a manifest and resources too, as two extensions of that layout have', () => {
        const root = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-gradle-'));
        const to = path.join(root, 'demo-app-android');
        const extensionOf = (name) => {
            const dir = path.join(root, name, 'android');
            const className = `dev.crossbind.${name}.Extension`;
            fs.mkdirSync(path.join(dir, 'dev', 'crossbind', name), { recursive: true });
            fs.mkdirSync(path.join(dir, 'res', 'values'), { recursive: true });
            fs.writeFileSync(path.join(dir, 'dev', 'crossbind', name, 'Extension.java'), `package dev.crossbind.${name};`);
            fs.writeFileSync(path.join(dir, 'AndroidManifest.xml'), `<manifest xmlns:android="x"><application><meta-data android:name="${name}" android:value="a$&b$'" /></application></manifest>`);
            fs.writeFileSync(path.join(dir, 'res', 'values', `${name}.xml`), '<resources />');
            return {
                java: { name, dir, className }, manifest: { name, file: path.join(dir, 'AndroidManifest.xml') }, resources: { name, dir: path.join(dir, 'res') },
            };
        };
        const extensions = [extensionOf('first'), extensionOf('second')];

        writeGradleProject(to, {
            parts: [part(root, 'x86_64')],
            id: 'com.example.demo',
            label: 'Demo',
            version: { name: '1.0.0', code: 1 },
            java: extensions.map(({ java }) => java),
            manifests: extensions.map(({ manifest }) => manifest),
            resources: extensions.map(({ resources }) => resources),
        });

        const main = path.join(to, 'app', 'src', 'main');
        expect(fs.readdirSync(path.join(main, 'java'))).toEqual(['dev']);
        expect(fs.existsSync(path.join(main, 'java', 'dev', 'crossbind', 'second', 'Extension.java'))).toBe(true);
        expect(fs.existsSync(path.join(main, 'res', 'values', 'first.xml'))).toBe(true);
        const manifest = fs.readFileSync(path.join(main, 'AndroidManifest.xml'), 'utf8');
        expect(manifest).toContain('<meta-data android:name="first" android:value="a$&b$\'" />');
        expect(manifest).toContain('<meta-data android:name="second" android:value="a$&b$\'" />');
        fs.rmSync(root, { recursive: true, force: true });
    });

    test("refuses an extension's manifest that gives the app's application attributes or a prefix of its own, and a resource the app has", () => {
        const root = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-gradle-'));
        const to = path.join(root, 'demo-app-android');
        const write = (options) => writeGradleProject(to, { parts: [part(root, 'x86_64')], id: 'com.example.demo', label: 'Demo', version: { name: '1.0.0', code: 1 }, ...options });
        const manifestOf = (text) => {
            const file = path.join(root, `manifest-${text.length}.xml`);
            fs.writeFileSync(file, text);
            return [{ name: 'share', file }];
        };
        expect(() => write({ manifests: manifestOf('<manifest xmlns:android="x"><application android:label="Share"></application></manifest>') }))
            .toThrow("gives its <application> attributes, which are the app's own: it holds what the extension adds to the app's alone.");
        expect(() => write({ manifests: manifestOf('<manifest xmlns:dist="y"><uses-feature android:name="a" /></manifest>') }))
            .toThrow("declares the prefix dist, which the app's has not: it takes android and tools.");
        expect(() => write({ manifests: manifestOf('<uses-permission android:name="a" />') })).toThrow('is no <manifest> of elements, as an AndroidManifest.xml is.');
        expect(() => write({ manifests: manifestOf('<manifest xmlns:android="x" package="com.example.share"><application /></manifest>') }))
            .toThrow("gives its <manifest> package, which is the app's own.");
        expect(() => write({ manifests: manifestOf('<manifest xmlns:android="x">\n<uses-permission android:name="android.permission.CAMERA"/>\n</manifest>') }))
            .toThrow('asks for a permission with <uses-permission>, which its app.android.permissions lists, as the app asks for each once.');
        // A refused manifest leaves the project written before as it was.
        write({});
        fs.writeFileSync(path.join(to, 'kept.txt'), 'kept');
        expect(() => write({ manifests: manifestOf('<manifest xmlns:dist="y"></manifest>') })).toThrow('declares the prefix dist');
        expect(fs.existsSync(path.join(to, 'kept.txt'))).toBe(true);
        fs.mkdirSync(path.join(root, 'res', 'values'), { recursive: true });
        fs.writeFileSync(path.join(root, 'res', 'values', 'background.xml'), '<resources />');
        expect(() => write({ resources: [{ name: 'theme', dir: path.join(root, 'res') }] }))
            .toThrow(`crossbind: the extension theme has ${path.join('values', 'background.xml')} in its resources, which the app's Gradle project has already.`);
        fs.rmSync(root, { recursive: true, force: true });
    });

    test('takes app({ window: { backgroundColor } }) as #rrggbb alone, before it writes the project', () => {
        const android = { platform: 'android', arch: 'x86_64', buildType: 'release' };
        state.config.app = { window: { backgroundColor: 'red' } };
        expect(() => publishApp(android, { to: upath.join(os.tmpdir(), 'crossbind-android-color') })).toThrow('app({ window: { backgroundColor } }) "red" is no color');
        state.config.app = {};
    });

    test("a TV's package takes every TV from Android 12 on, shows the banner in its list and leaves out what no TV has", ({ onTestFinished }) => {
        const root = upath.normalize(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-gradle-')));
        const { extensions, paths } = state.config;
        onTestFinished(() => {
            Object.assign(state.config, { extensions, paths });
            fs.rmSync(root, { recursive: true, force: true });
        });
        const banner = (width, height) => {
            const file = `${width}x${height}.png`;
            fs.writeFileSync(upath.join(root, file), PNG.sync.write(new PNG({ width, height })));
            return file;
        };
        const parts = ['arm64-v8a', 'armeabi-v7a'].map((arch) => part(root, arch));
        const build = (output, ...given) => {
            const target = { platform: 'android', arch: 'arm64-v8a', buildType: 'debug', output };
            Object.assign(state.config, { paths: { build: root, project: root }, extensions: output === 'android-tv' ? extensionsOnTv(given) : given });
            const to = publishApp(target, { to: upath.join(root, appOutputName(target)), group: parts.map(({ arch, dir }) => ({ arch, appName: path.basename(dir) })) });
            const read = (file) => fs.readFileSync(upath.join(to, 'app', file), 'utf8');
            return { to, manifest: read('src/main/AndroidManifest.xml'), gradle: read('build.gradle') };
        };
        const headset = [quest({ hybrid: true }), openxr()];
        const tv = build('android-tv', androidTV({ banner: banner(320, 180) }), ...headset);

        expect(upath.basename(tv.to)).toBe('demo-app-android-tv');
        expect(tv.gradle).toContain("minSdk 31\n");
        expect(tv.gradle).toContain("abiFilters 'arm64-v8a', 'armeabi-v7a'");
        expect(tv.gradle).not.toContain('openxr');
        expect(tv.manifest).toMatch(/<category android:name="android\.intent\.category\.LAUNCHER" \/>\s*<category android:name="android\.intent\.category\.LEANBACK_LAUNCHER" \/>/);
        expect(tv.manifest).toContain('<application android:banner="@drawable/crossbind_banner" ');
        expect(tv.manifest).toContain('<uses-feature android:name="android.software.leanback" android:required="true" />');
        expect(tv.manifest).toContain('<uses-feature android:name="android.hardware.touchscreen" android:required="false" />');
        expect(tv.manifest).not.toMatch(/oculus|headtracking|metavr/);
        expect(fs.readFileSync(upath.join(tv.to, 'app/src/main/res/drawable-xhdpi/crossbind_banner.png'))).toEqual(fs.readFileSync(upath.join(root, '320x180.png')));

        const phone = build('app', androidTV({ banner: '320x180.png' }), ...headset);
        expect(upath.basename(phone.to)).toBe('demo-app-android');
        expect(phone.gradle).toContain('minSdk 31\n');
        expect(phone.manifest).toContain('com.oculus.intent.category.2D');
        expect(phone.manifest).not.toMatch(/LEANBACK|leanback|banner/);
        expect(fs.existsSync(upath.join(phone.to, 'app/src/main/res/drawable-xhdpi'))).toBe(false);

        expect(() => build('android-tv', androidTV({ banner: 'none.png' }))).toThrow(/androidTV\(\{ banner \}\) names .*none\.png, which does not exist/);
        expect(() => build('android-tv', androidTV({ banner: banner(300, 300) }))).toThrow(/300 × 300 pixels.*320 × 180/);
    });

    test('targets the Android level a store asks for, and the newest one else', ({ onTestFinished }) => {
        const root = upath.normalize(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-gradle-')));
        const { paths } = state.config;
        onTestFinished(() => {
            state.config.paths = paths;
            fs.rmSync(root, { recursive: true, force: true });
        });
        const { arch, dir } = part(root, 'x86_64');
        state.config.paths = { build: root };
        const android = { platform: 'android', arch, buildType: 'debug' };
        const levelFor = (needs) => {
            const to = publishApp(android, { to: upath.join(root, 'demo-android'), group: [{ arch, appName: upath.basename(upath.normalize(dir)) }], needs });
            return fs.readFileSync(upath.join(to, 'app/build.gradle'), 'utf8').match(/targetSdk (\d+)/)[1];
        };
        expect(levelFor({ targetSystem: '34' })).toBe('34');
        expect(levelFor({})).toBe('36');
        expect(levelFor()).toBe('36');
    });

    test("warns of a permission an extension's store takes no app with, and builds the app", ({ onTestFinished }) => {
        const root = upath.normalize(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-gradle-')));
        const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
        const { extensions, paths } = state.config;
        onTestFinished(() => {
            warn.mockRestore();
            Object.assign(state.config, { extensions, paths, app: {} });
            fs.rmSync(root, { recursive: true, force: true });
        });
        const { dir } = part(root, 'x86_64');
        const given = (name, android) => ({ name, contract: 13, root, gives: { 'app:part': { android } } });
        Object.assign(state.config, {
            paths: { build: root },
            app: { permissions: { camera: 'To scan a code' } },
            extensions: [
                pagePermissions(),
                given('contacts', { permissions: ['android.permission.READ_CONTACTS'] }),
                given('headset', { window: { width: 1024, height: 640 }, prohibitedPermissions: ['android.permission.READ_CONTACTS', 'android.permission.CAMERA'] }),
            ],
        });
        const to = upath.join(root, 'out');
        publishApp({ platform: 'android', arch: 'x86_64', buildType: 'debug' }, { to, group: [{ arch: 'x86_64', appName: upath.basename(dir) }] });
        expect(warn.mock.calls.map(([line]) => line)).toEqual([
            'crossbind: app({ permissions }) asks for android.permission.CAMERA, and the store the extension headset is for takes no app with it.',
            'crossbind: the extension contacts asks for android.permission.READ_CONTACTS, and the store the extension headset is for takes no app with it.',
        ]);
        expect(fs.readFileSync(upath.join(to, 'app/src/main/AndroidManifest.xml'), 'utf8')).toContain('<layout android:defaultWidth="1024dp" android:defaultHeight="640dp" />');
    });

    test('takes the devices of app({ permissions }) alone, before it writes the project', () => {
        const android = { platform: 'android', arch: 'x86_64', buildType: 'release' };
        state.config.app = { permissions: { contacts: 'To invite friends' } };
        expect(() => publishApp(android, { to: path.join(os.tmpdir(), 'crossbind-android-permissions') })).toThrow('contacts is none of them');
        state.config.app = {};
    });
});

describe("a mobile app's build number", () => {
    test('is CROSSBIND_APP_BUILD_NUMBER, a whole number both stores take, else none', () => {
        expect(appBuildNumber({})).toBe(null);
        expect(appBuildNumber({ CROSSBIND_APP_BUILD_NUMBER: '42' })).toBe(42);
        for (const value of ['0', '-1', '1.5', '01', 'x', '2100000001']) {
            expect(() => appBuildNumber({ CROSSBIND_APP_BUILD_NUMBER: value })).toThrow(`CROSSBIND_APP_BUILD_NUMBER ${JSON.stringify(value)} is no build number, which is a whole number from 1 to 2100000000`);
        }
    });

    test("is an Android app's version code, else its version's numbers make one", () => {
        state.config.package = { version: '1.2.3-beta.1' };
        expect(androidVersion({})).toEqual({ name: '1.2.3-beta.1', code: 1002003 });
        expect(androidVersion({ CROSSBIND_APP_BUILD_NUMBER: '7' })).toEqual({ name: '1.2.3-beta.1', code: 7 });
        delete state.config.package;
    });

    test('stops a build it cannot number before its project is written', () => {
        vi.stubEnv('CROSSBIND_APP_BUILD_NUMBER', 'next');
        const android = { platform: 'android', arch: 'x86_64', buildType: 'release' };
        expect(() => publishApp(android, { to: path.join(os.tmpdir(), 'crossbind-android-number') })).toThrow('CROSSBIND_APP_BUILD_NUMBER "next" is no build number');
        vi.unstubAllEnvs();
    });
});

describe("an Android release's native debug symbols", () => {
    test("sit by ABI in the Gradle project's symbols/, as each part kept its libraries as linked", () => {
        const root = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-gradle-symbols-'));
        const arm = part(root, 'arm64-v8a');
        fs.mkdirSync(path.join(arm.dir, 'symbols'));
        fs.writeFileSync(path.join(arm.dir, 'symbols', 'libcrossbind_app.so'), 'unstripped');
        const to = path.join(root, 'demo-app-android');
        writeGradleProject(to, { parts: [arm, part(root, 'x86_64')], id: 'com.example.demo', label: 'Demo', version: { name: '1.0.0', code: 1 } });
        expect(fs.readFileSync(path.join(to, 'symbols', 'arm64-v8a', 'libcrossbind_app.so'), 'utf8')).toBe('unstripped');
        expect(fs.existsSync(path.join(to, 'symbols', 'x86_64'))).toBe(false);
        expect(fs.existsSync(path.join(to, 'app', 'src', 'main', 'jniLibs', 'arm64-v8a', 'symbols'))).toBe(false);
        fs.rmSync(root, { recursive: true, force: true });
    });
});

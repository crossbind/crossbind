import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { buildTools } from './tools.js';
import { prepareHermes, watchGradle } from './hermes.js';

const appRoot = join(import.meta.dirname, '../..');
const gradle = ['build.gradle', 'settings.gradle', 'gradle.properties'].map(file => join(appRoot, 'android', file));
const metadata = join(appRoot, 'android-verification-metadata.xml');
export const gradleInputs = [...gradle, metadata];

export function checkManifest(target, id, api, manifest, tree) {
    if (!manifest.startsWith(`package: name='${id}' `) || !manifest.includes(`minSdkVersion:'${api}'`)) {
        throw new Error(`Expected an Android package named ${id} for API ${api}.`);
    }
    if (target === 'wear') {
        if (!/^launchable-activity: name='[^']+'/m.test(manifest)
            || !manifest.includes("uses-feature: name='android.hardware.type.watch'")
            || !/android:name(?:\(\w+\))?="com\.google\.android\.wearable\.standalone".*\r?\n.*android:value\(\w+\)=true\b/.test(tree)) {
            throw new Error('Wear OS needs a launchable standalone app with the watch feature.');
        }
    } else if (!/^leanback-launchable-activity: name='[^']+'/m.test(manifest)
        || !manifest.includes("uses-feature: name='android.software.leanback'")
        || !manifest.includes("uses-feature-not-required: name='android.hardware.touchscreen'")
        || !/^(?:application|leanback-launchable-activity): .*banner='[^']+'/m.test(manifest)) {
        throw new Error('Android TV needs a Leanback launcher and feature, a banner and an optional touchscreen.');
    }
}

export function checkArchive(entries, file, abiNames, libraries) {
    const prefix = file.endsWith('.aab') ? 'base/' : '';
    const expected = abiNames.flatMap(abi => libraries.map(lib => prefix + 'lib/' + abi + '/lib' + lib + '.so'));
    const actual = entries.filter(path => path.endsWith('.so'));
    if (new Set(entries).size !== entries.length || !entries.includes(prefix ? 'base/dex/classes.dex' : 'classes.dex')
        || (prefix && (!entries.includes('BundleConfig.pb') || !entries.includes('base/manifest/AndroidManifest.xml')))
        || actual.length !== expected.length || !expected.every(path => actual.includes(path))) {
        throw new Error('Unexpected Android package contents in ' + file);
    }
}

export function buildDevice(target, app, work, name) {
    if (!/^[a-z0-9_][a-z0-9_.-]*$/i.test(name)) throw new Error('Expected a simple Android output name.');
    const watch = target === 'wear';
    const { bin, tools, api, compilers, hermes, gradle: launcher, env } = buildTools(target, work);
    // Start with a fresh project. Only the Gradle home and its debug key survive a rebuild.
    using scratch = fs.mkdtempDisposableSync(join(work, 'gradle-'));
    const project = scratch.path;
    const run = (tool, args, options) => execFileSync(tool, args, { cwd: project, encoding: 'utf8', env, ...options });
    const main = join(project, 'app/src/main');
    for (const file of gradle) fs.copyFileSync(file, join(project, basename(file)));
    fs.mkdirSync(join(project, 'gradle'));
    fs.copyFileSync(metadata, join(project, 'gradle/verification-metadata.xml'));
    fs.cpSync(join(app.root, app.main), main, { recursive: true });
    fs.copyFileSync(join(import.meta.dirname, 'build.gradle'), join(project, 'app/build.gradle'));

    // Mirror the selected native files, keeping local includes relative to each translation unit.
    const native = join(project, 'native');
    for (const file of [...app.cpp, ...app.headers]) {
        const dest = join(native, file);
        fs.mkdirSync(dirname(dest), { recursive: true });
        fs.copyFileSync(join(app.root, file), dest, fs.constants.COPYFILE_EXCL);
    }
    const linkHermes = watch && prepareHermes({ hermes, project, assets: join(main, 'assets'), run, bin });
    for (const [abi, { compiler, compileFlags, linkFlags, triple }] of Object.entries(compilers)) {
        const directory = join(main, 'jniLibs', abi);
        fs.mkdirSync(directory, { recursive: true });
        const flags = [...compileFlags, '-std=c++20', '-fPIC', '-shared', '-nostdlib++', ...linkFlags, '-Wl,-z,defs,-z,max-page-size=16384'];
        const extra = watch ? linkHermes(abi, directory, compiler, flags, triple) : [];
        run(compiler, [...flags, '-fvisibility=hidden', ...app.cpp.map(file => join(native, file)), ...extra,
            '-o', join(directory, 'lib' + app.library + '.so')]);
    }
    run(launcher, ['--offline', '--no-daemon', '--max-workers=2', '-PdeviceAppId=' + app.id,
        '-Pandroid.aapt2FromMavenOverride=' + join(tools, 'aapt2'), ...(watch ? [watchGradle] : []),
        ':app:assembleDebug', ':app:bundleDebug'], { stdio: 'inherit' });

    const apk = join(project, 'app/build/outputs/apk/debug/app-debug.apk');
    const bundle = join(project, 'app/build/outputs/bundle/debug/app-debug.aab');
    const aapt = join(tools, 'aapt2');
    checkManifest(target, app.id, api, run(aapt, ['dump', 'badging', apk]),
        watch && run(aapt, ['dump', 'xmltree', apk, '--file', 'AndroidManifest.xml']));
    run(join(tools, 'apksigner'), ['verify', apk]);
    run(join(tools, 'zipalign'), ['-c', '-P', '16', '4', apk]);
    const libraries = [app.library, ...(watch ? ['hermesvm', 'jsi', 'fbjni', 'c++_shared'] : [])];
    for (const file of [apk, bundle]) {
        checkArchive(run('unzip', ['-Z1', file]).trim().split(/\r?\n/), file, Object.keys(compilers), libraries);
    }
    fs.renameSync(apk, join(work, name + '.apk'));
    fs.renameSync(bundle, join(work, name + '.aab'));
    return [name + '.apk', name + '.aab'];
}

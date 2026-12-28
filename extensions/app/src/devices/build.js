import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, dirname, join } from 'node:path';
import { buildTools, cachedDependencies } from './tools.js';
import { prepareHermes, watchGradle } from './hermes.js';

const appRoot = join(import.meta.dirname, '../..');
const gradle = ['build.gradle', 'settings.gradle', 'gradle.properties'].map(file => join(appRoot, 'android', file));
const metadata = join(appRoot, 'android-verification-metadata.xml');
const libcxx = join(appRoot, 'third_party/libcxx/LICENSE.TXT');
export const gradleInputs = [...gradle, metadata, libcxx];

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

export function linkLibraries({ target, project, sources, library, run, sdk: { bin, compilers, hermes } }) {
    const main = join(project, 'app/src/main');
    const assets = join(main, 'assets');
    fs.mkdirSync(assets, { recursive: true });
    fs.copyFileSync(libcxx, join(assets, 'libcxx-LICENSE.txt'), fs.constants.COPYFILE_EXCL);
    // TV owns one JNI library. Keep its static C++ runtime private. Wear shares one runtime with Hermes and JSI.
    const watch = target === 'wear';
    const runtime = watch ? ['-nostdlib++'] : ['-static-libstdc++', '-Wl,--exclude-libs,ALL'];
    const linkHermes = watch && prepareHermes({ hermes, project, assets, run, bin });
    for (const [abi, { compiler, compileFlags, linkFlags, triple }] of Object.entries(compilers)) {
        const directory = join(main, 'jniLibs', abi);
        fs.mkdirSync(directory, { recursive: true });
        const flags = [...compileFlags, '-std=c++20', '-fPIC', '-shared', ...runtime, ...linkFlags, '-Wl,-z,defs,-z,max-page-size=16384'];
        const extra = watch ? linkHermes(abi, directory, compiler, flags, triple) : [];
        run(compiler, [...flags, '-fvisibility=hidden', ...sources, ...extra, '-llog', '-landroid',
            '-o', join(directory, 'lib' + library + '.so')]);
    }
}

function stageGradle(project) {
    for (const file of gradle) fs.copyFileSync(file, join(project, basename(file)));
    fs.mkdirSync(join(project, 'gradle'));
    fs.copyFileSync(metadata, join(project, 'gradle/verification-metadata.xml'));
    fs.mkdirSync(join(project, 'app'));
    fs.copyFileSync(join(import.meta.dirname, 'build.gradle'), join(project, 'app/build.gradle'));
}

function gradleArgs(target, id, tools) {
    return ['--no-daemon', '--max-workers=2', '--dependency-verification', 'strict', '-PdeviceAppId=' + id,
        '-Pandroid.aapt2FromMavenOverride=' + join(tools, 'aapt2'), ...(target === 'wear' ? [watchGradle] : []),
        ':app:assembleDebug', ':app:bundleDebug'];
}

// Only an explicit prepare call may fetch dependencies. Never run a consumer's build scripts online.
export function prepareDevice(target) {
    using scratch = fs.mkdtempDisposableSync(join(tmpdir(), 'crossbind-android-'));
    const project = scratch.path;
    const { gradle: launcher, tools, env } = buildTools(target, project, { prepare: true });
    stageGradle(project);
    const main = join(project, 'app/src/main');
    fs.mkdirSync(main, { recursive: true });
    fs.writeFileSync(join(main, 'AndroidManifest.xml'), '<manifest><application /></manifest>');
    execFileSync(launcher, gradleArgs(target, 'dev.crossbind.prepare', tools), { cwd: project, env, stdio: 'inherit' });
    cachedDependencies(target, env.GRADLE_USER_HOME);
}

export function buildDevice(target, app, work, name) {
    if (!/^[a-z0-9_][a-z0-9_.-]*$/i.test(name)) throw new Error('Expected a simple Android output name.');
    const watch = target === 'wear';
    const sdk = buildTools(target, work);
    const { tools, api, compilers, gradle: launcher, env } = sdk;
    // Start with a fresh project. Only the Gradle home and its debug key survive a rebuild.
    using scratch = fs.mkdtempDisposableSync(join(work, 'gradle-'));
    const project = scratch.path;
    const run = (tool, args, options) => execFileSync(tool, args, { cwd: project, encoding: 'utf8', env, ...options });
    const main = join(project, 'app/src/main');
    stageGradle(project);
    fs.cpSync(join(app.root, app.main), main, { recursive: true, filter: path => basename(path) !== '.DS_Store' });

    // Mirror the selected native files, keeping local includes relative to each translation unit.
    const native = join(project, 'native');
    for (const file of [...app.cpp, ...app.headers]) {
        const dest = join(native, file);
        fs.mkdirSync(dirname(dest), { recursive: true });
        fs.copyFileSync(join(app.root, file), dest, fs.constants.COPYFILE_EXCL);
    }
    linkLibraries({ target, project, sources: app.cpp.map(file => join(native, file)), library: app.library, run, sdk });
    run(launcher, ['--offline', ...gradleArgs(target, app.id, tools)], { stdio: 'inherit' });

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

import fs from 'node:fs';
import path from 'node:path';
import { pythonFor } from './python.js';

const archive = path.join(import.meta.dirname, 'androidArchive.py');
const executable = process.platform === 'win32' ? '.exe' : '';
const java = name => process.env.JAVA_HOME ? path.join(process.env.JAVA_HOME, 'bin', name + executable) : name;

// Stock APKs take these levels from the template. Godot's target_sdk setting only applies to Gradle builds.
function checkPlaySdk(source, compile, target) {
    if (Number(target) >= 36 && Number(compile) >= Number(target)) return;
    throw new Error(`crossbind: ${source} has compile SDK ${compile ?? 'unknown'} and target SDK ${target ?? 'unknown'}. `
        + 'Google Play phone bundles need target API 36 or later and a matching or newer compile SDK. Use Godot 4.6.3 or later with matching export templates.');
}

export function checkBundleTemplate(run, tools, template) {
    const badging = run([tools.aapt, 'dump', 'badging', template], { isRead: true });
    const compile = badging.match(/^package: .*\bcompileSdkVersion='(\d+)'/m)?.[1];
    const target = badging.match(/^targetSdkVersion:'(\d+)'/m)?.[1];
    checkPlaySdk('the Godot Android release template', compile, target);
    return target;
}

export function toolsFor(bundle, run) {
    const sdk = process.env.ANDROID_HOME || process.env.ANDROID_SDK_ROOT;
    if (!sdk) throw new Error('crossbind: set ANDROID_HOME to the Android SDK used by Godot.');
    const root = path.resolve(sdk, 'build-tools');
    const versions = fs.existsSync(root) ? fs.readdirSync(root).filter(version => /^\d+\.\d+\.\d+$/.test(version) && parseInt(version, 10) >= 35) : [];
    const tool = (version, name) => path.join(root, version, name + executable);
    for (const version of versions.sort((a, b) => b.localeCompare(a, 'en', { numeric: true }))) {
        const tools = { aapt: tool(version, 'aapt2'), align: tool(version, 'zipalign'), signer: path.join(root, version, 'lib/apksigner.jar') };
        if (!Object.values(tools).every(file => fs.statSync(file, { throwIfNoEntry: false })?.isFile())) continue;
        if (bundle && !process.env.BUNDLETOOL_CLASSPATH) throw new Error('crossbind: set BUNDLETOOL_CLASSPATH to the local bundletool JAR and its dependencies for an Android App Bundle.');
        return { ...tools, bundletool: process.env.BUNDLETOOL_CLASSPATH, python: pythonFor(run, { archive: true }) };
    }
    throw new Error(`crossbind: install Android SDK Build Tools 35 or newer in ${root} for Godot Android.`);
}

// Keep passwords in the run service's secret environment, off the command line and out of the Godot project.
function signing({ settings, work, run, warn, buildType }, upload) {
    if (upload) {
        if (!fs.statSync(upload.keystore, { throwIfNoEntry: false })?.isFile()) throw new Error('crossbind: CROSSBIND_ANDROID_KEYSTORE must name an Android keystore file.');
        return {
            key: upload.keystore, alias: settings.ANDROID_KEY_ALIAS || 'upload',
            secrets: { STORE_PASS: settings.ANDROID_KEYSTORE_PASSWORD, KEY_PASS: settings.ANDROID_KEY_PASSWORD || settings.ANDROID_KEYSTORE_PASSWORD },
        };
    }
    if (buildType === 'release') warn('godot: signing the APK for testing only. Set an Android upload key to produce a signed AAB.');
    const key = path.join(work, 'debug.p12');
    const alias = 'androiddebugkey';
    const secrets = { STORE_PASS: 'android', KEY_PASS: 'android' };
    if (!fs.existsSync(key)) {
        run([java('keytool'), '-genkeypair', '-alias', alias, '-dname', 'CN=Android Debug,O=Android,C=US',
            '-keyalg', 'RSA', '-validity', '10000', '-keystore', key, '-storetype', 'PKCS12', '-storepass:env', 'STORE_PASS'], { secrets });
    }
    return { key, alias, secrets };
}

function signApk(run, { tools, folder, unsigned, options }, { key, alias, secrets }, apk) {
    const aligned = path.join(folder, 'aligned.apk');
    run([tools.align, '-f', '-P', '16', '4', unsigned, aligned]);
    const signer = [java('java'), '-jar', tools.signer];
    run([...signer, 'sign', '--ks', key, '--ks-key-alias', alias, '--ks-pass', 'env:STORE_PASS', '--key-pass', 'env:KEY_PASS', '--out', apk, aligned], { secrets });
    run([...signer, 'verify', apk]);
    run([tools.align, '-c', '-P', '16', '4', apk]);
    const badging = run([tools.aapt, 'dump', 'badging', apk], { isRead: true });
    if (!badging.includes(`package: name='${options.id}' versionCode='${options.code}' versionName='${options.version}'`)) {
        throw new Error(`crossbind: Godot exported a different Android package or version than ${options.id} ${options.version} (${options.code}).`);
    }
}

function signBundle(run, { tools, folder, unsigned, options }, { key, alias, secrets }, bundle) {
    const bundletool = [java('java'), '-cp', tools.bundletool, 'com.android.tools.build.bundletool.BundleToolMain'];
    run([tools.python, archive, 'bundle', unsigned, tools.aapt, folder]);
    run([...bundletool, 'build-bundle', `--modules=${folder}/base.zip`, `--output=${bundle}`, '--overwrite']);
    const signer = [java('jarsigner'), '-keystore', key, '-storepass:env', 'STORE_PASS'];
    run([...signer, '-keypass:env', 'KEY_PASS', bundle, alias], { secrets });
    run([...signer, '-verify', '-strict', bundle, alias], { secrets });
    run([...bundletool, 'validate', `--bundle=${bundle}`], { isRead: true });
    const manifest = run([...bundletool, 'dump', 'manifest', `--bundle=${bundle}`], { isRead: true });
    checkPlaySdk('the Android bundle', manifest.match(/<manifest\b[^>]*\bandroid:compileSdkVersion="(\d+)"/)?.[1],
        manifest.match(/<uses-sdk\b[^>]*\bandroid:targetSdkVersion="(\d+)"/)?.[1]);
    if (manifest.match(/<manifest\b[^>]*\bpackage="([^"]+)"/)?.[1] !== options.id || !manifest.includes(`android:versionCode="${options.code}"`) || /android:debuggable="true"/.test(manifest)) {
        throw new Error('crossbind: the Android bundle must have the requested package id and build number and must not be debuggable.');
    }
}

export function packageAndroid(context, plan) {
    const { run, forms = [] } = context;
    const { base, folder, unsigned, template, expected, upload, bundle, tools } = plan;
    run([tools.python, archive, 'prepare', unsigned, template]);
    const key = signing(context, upload);
    const made = {};
    const add = (form, sign) => {
        const name = `${base}.${form}`;
        const file = path.join(folder, name);
        fs.rmSync(file, { force: true });
        sign(run, plan, key, file);
        if (!fs.lstatSync(file, { throwIfNoEntry: false })?.isFile()) throw new Error(`crossbind: missing Android ${file}.`);
        run([tools.python, archive, 'verify', file, expected]);
        made[file] = { name, form };
    };
    if (!bundle || !forms.length || forms.includes('apk')) add('apk', signApk);
    if (bundle) add('aab', signBundle);
    return made;
}

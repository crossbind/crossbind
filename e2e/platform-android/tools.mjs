import { spawnSync } from 'node:child_process';
import { accessSync, constants, globSync, statSync } from 'node:fs';
import { homedir } from 'node:os';
import { basename, join, resolve } from 'node:path';
import android from '../../extensions/android/index.js';
import { cachedHermes, hostHermes } from './wear/hermes.mjs';

const root = import.meta.dirname;

function required(file, executable = false) {
    try {
        if (!statSync(file).isFile()) throw new Error('Not a file');
        accessSync(file, executable ? constants.X_OK : constants.R_OK);
    } catch (cause) {
        throw new Error('Missing or unusable Android build input: ' + file, { cause });
    }
    return file;
}

// Resolve the exact tools the selected target uses before creating a Gradle project.
export function sdkTools(target, sdk) {
    if (!['tv', 'wear'].includes(target)) throw new Error('Choose tv or wear.');
    if (!sdk) throw new Error('Set ANDROID_HOME to a local Android SDK with platform 36 and NDK 30.0.16248370.');
    const watch = target === 'wear';
    const api = watch ? '33' : '31';
    const bin = resolve(sdk, 'ndk/30.0.16248370/toolchains/llvm/prebuilt', process.platform + '-x86_64/bin');
    const tools = resolve(sdk, 'build-tools/37.0.0');
    required(join(sdk, 'platforms/android-36/android.jar'));
    for (const name of ['aapt2', 'apksigner', 'zipalign']) required(join(tools, name), true);
    required(join(bin, 'llvm-readelf'), true);
    if (watch) required(join(bin, 'llvm-strip'), true);
    const abis = watch ? { 'arm64-v8a': 'aarch64', x86_64: 'x86_64' } : { 'armeabi-v7a': 'arm', 'arm64-v8a': 'aarch64' };
    const compilers = {};
    for (const [abi, cpu] of Object.entries(abis)) {
        const machine = { os: 'android', archInFiles: abi, cpu, version: api };
        const { buildEnv, compileFlags, linkFlags, triple } = android().platform.toolchain({ machine, threading: 'mt' });
        const compiler = required(join(bin, basename(buildEnv.CXX)), true);
        if (watch) required(join(bin, '../sysroot/usr/lib', triple, 'libc++_shared.so'));
        compilers[abi] = { compiler, compileFlags, linkFlags, triple };
    }
    return { bin, tools, api, compilers };
}

function version(tool, args, env) {
    const result = spawnSync(tool, args, { cwd: root, env, encoding: 'utf8', timeout: 20000 });
    if (result.status !== 0) throw new Error('Cannot run ' + tool + ': ' + (result.error?.message ?? result.stderr));
    return result.stdout + result.stderr;
}

export function buildTools(target) {
    const sdk = sdkTools(target, process.env.ANDROID_HOME || process.env.ANDROID_SDK_ROOT);
    const cache = resolve(process.env.GRADLE_USER_HOME || join(homedir(), '.gradle'));
    const host = target === 'wear' ? hostHermes() : [];
    const hermes = target === 'wear' && cachedHermes(cache);
    const launcher = process.env.JAVA_HOME ? resolve(process.env.JAVA_HOME, 'bin/java') : 'java';
    const settings = version(launcher, ['-XshowSettings:properties', '-version']);
    const jdk = settings.match(/java\.home = (.+)/)?.[1].trim();
    const javaVersion = settings.match(/java\.specification\.version = (\d+)/)?.[1];
    if (!jdk || !(Number(javaVersion) >= 17)) throw new Error('Set JAVA_HOME to JDK 17 or newer.');
    const java = required(join(jdk, 'bin/java'), true);
    const javac = required(join(jdk, 'bin/javac'), true);
    if (host) {
        required(join(jdk, 'include/jni.h'));
        required(join(jdk, 'include', process.platform, 'jni_md.h'));
        version('c++', ['--version']);
    }
    version('unzip', ['-v']);
    const gradle = process.env.GRADLE_HOME ? resolve(process.env.GRADLE_HOME, 'bin/gradle')
        : globSync(join(cache, 'wrapper/dists/gradle-9.8.1-bin/*/gradle-9.8.1/bin/gradle'))[0] || 'gradle';
    const env = {
        ...process.env, JAVA_HOME: jdk, GRADLE_RO_DEP_CACHE: join(cache, 'caches'),
        GRADLE_USER_HOME: join(root, '.gradle/home'), ANDROID_USER_HOME: join(root, '.gradle/android'),
    };
    const gradleVersion = version(gradle, ['--offline', '--version'], env).match(/Gradle ([\d.]+)/)?.[1];
    if (!gradleVersion) throw new Error('Set GRADLE_HOME to a Gradle installation.');
    console.log(`${target} tools: API ${sdk.api}, ${Object.keys(sdk.compilers).join(', ')}, JDK ${javaVersion}, Gradle ${gradleVersion}`);
    if (!host) console.warn('SKIP Wear JNI host test: the app’s macOS Hermes framework is missing.');
    return { ...sdk, host, hermes, jdk, java, javac, gradle, env };
}

export function packageAssets(target, entries, prefix) {
    const files = target === 'wear' ? ['fbjni-LICENSE.txt', 'jsi-LICENSE.txt', 'libcxx-LICENSE.txt'] : ['index.html', 'tv.js', 'bridge.js'];
    const actual = entries.filter(file => /^(?:[^/]+\/)?assets\//.test(file) && !file.endsWith('/')).sort();
    const expected = files.map(file => prefix + 'assets/' + file).sort();
    if (actual.length !== expected.length || actual.some((file, i) => file !== expected[i])) {
        throw new Error(`Unexpected ${target} package assets. Expected ${expected.join(', ')}, found ${actual.join(', ')}`);
    }
    return files;
}

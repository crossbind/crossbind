import { spawnSync } from 'node:child_process';
import { accessSync, constants, globSync, mkdtempDisposableSync, statSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { basename, isAbsolute, join, resolve } from 'node:path';
import android from '@crossbind/extension-android';
import { cachedHermes } from './hermes.js';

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
    const ndk = resolve(sdk, 'ndk/30.0.16248370');
    const bin = join(ndk, 'toolchains/llvm/prebuilt', process.platform + '-x86_64/bin');
    const tools = resolve(sdk, 'build-tools/37.0.0');
    const sdkInputs = [required(resolve(sdk, 'platforms/android-36/android.jar'))];
    for (const file of [join(ndk, 'source.properties'), join(tools, 'source.properties')]) {
        if (statSync(file, { throwIfNoEntry: false })?.isFile()) sdkInputs.push(file);
    }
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
    return { bin, tools, api, compilers, sdkInputs };
}

function version(tool, args, env) {
    const result = spawnSync(tool, args, { env, encoding: 'utf8', timeout: 20000 });
    if (result.status !== 0) throw new Error('Cannot run ' + tool + ': ' + (result.error?.message ?? result.stderr));
    return result.stdout + result.stderr;
}

// Diagnose a cold cache before staging the project. Gradle still verifies every resolved artifact.
export function cachedDependencies(target, cache) {
    const dependencies = ['com.android.tools.build/gradle/9.4.1/*/gradle-9.4.1.jar'];
    if (target === 'tv') dependencies.push('androidx.webkit/webkit/1.17.1/*/webkit-1.17.1.aar');
    try {
        for (const name of dependencies) {
            const [file] = globSync('caches/modules-2/files-2.1/' + name, { cwd: cache });
            if (!file) throw new Error('Missing cached Android app dependency: ' + basename(name));
            required(join(cache, file));
        }
        return target === 'wear' && cachedHermes(cache);
    } catch (cause) {
        const extension = target === 'tv' ? 'android-tv' : 'wear-os';
        throw new Error(cause.message + '. Run prepare() from @crossbind/extension-' + extension + ' online.', { cause });
    }
}

export function buildTools(target, work, { prepare = false } = {}) {
    if (work !== undefined && !isAbsolute(work)) throw new Error('Expected an absolute Android build directory.');
    const home = process.env.ANDROID_HOME || process.env.ANDROID_SDK_ROOT;
    const sdk = sdkTools(target, home);
    const cache = resolve(process.env.GRADLE_USER_HOME || join(homedir(), '.gradle'));
    const hermes = !prepare && cachedDependencies(target, cache);
    const launcher = process.env.JAVA_HOME ? resolve(process.env.JAVA_HOME, 'bin/java') : 'java';
    const settings = version(launcher, ['-XshowSettings:properties', '-version']);
    const jdk = settings.match(/java\.home = (.+)/)?.[1].trim();
    const javaVersion = settings.match(/java\.specification\.version = (\d+)/)?.[1];
    if (!jdk || !(Number(javaVersion) >= 17)) throw new Error('Set JAVA_HOME to JDK 17 or newer.');
    const java = required(join(jdk, 'bin/java'), true);
    const javac = required(join(jdk, 'bin/javac'), true);
    version('unzip', ['-v']);
    const [wrapper] = globSync('wrapper/dists/gradle-9.8.1-bin/*/gradle-9.8.1/bin/gradle', { cwd: cache });
    const gradle = process.env.GRADLE_HOME ? resolve(process.env.GRADLE_HOME, 'bin/gradle') : wrapper ? join(cache, wrapper) : 'gradle';

    // Gradle can initialize its home even for --version. A doctor probe owns only a disposable directory.
    using scratch = work ? undefined : mkdtempDisposableSync(join(tmpdir(), 'crossbind-android-'));
    const dir = work ?? scratch.path;
    const env = {
        ...process.env, ANDROID_HOME: resolve(home), JAVA_HOME: jdk,
        GRADLE_USER_HOME: prepare ? cache : join(dir, '.gradle/home'), ANDROID_USER_HOME: join(dir, '.gradle/android'),
    };
    if (prepare) delete env.GRADLE_RO_DEP_CACHE;
    else env.GRADLE_RO_DEP_CACHE = join(cache, 'caches');
    const gradleVersion = version(gradle, ['--offline', '--version'], env).match(/Gradle ([\d.]+)/)?.[1];
    if (!gradleVersion) throw new Error('Set GRADLE_HOME to a Gradle installation.');
    return { ...sdk, hermes, jdk, java, javac, gradle, javaVersion, gradleVersion, ...(work && { env }) };
}

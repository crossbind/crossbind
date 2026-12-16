import { toolchainFor } from '../config/platforms.js';
import { where, parameters } from '../run/step.js';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { withLockSync } from '../kit/lock.js';
import state from '../state/index.js';
import { ANDROID_NDK, ANDROID_API_LEVEL } from '../utils/androidToolchain.js';
import { DARWIN_TOOLS_BIN } from '../utils/darwinToolchain.js';

// Native builds can outrun Node's 1 MiB default pipe buffer; without a raised cap a successful build dies with ENOBUFS.
export const EXEC_MAX_BUFFER = 512 * 1024 * 1024;
// Containers share the memory of Docker's VM, and one compile at full -j can take most of a desktop VM
// (GDAL's bindings peak at 7.5 of 7.7 GiB), so the exclusive steps of parallel builds take turns.
const DOCKER_COMPILE_LOCK = path.join(os.homedir(), '.crossbind', 'docker-compile.lock');
// With CROSSBIND_SCCACHE set, C, C++, Objective-C and Objective-C++ compiles go through sccache, which its SCCACHE_*
// variables configure, by CMake's launchers. A wasm build compiles without it: sccache 0.19 recognizes neither em++
// nor emscripten's clang, which has no default target, and cannot cache the -Xclang flags emcc passes that clang.
const SCCACHE_LAUNCHERS = ['CMAKE_C_COMPILER_LAUNCHER', 'CMAKE_CXX_COMPILER_LAUNCHER', 'CMAKE_OBJC_COMPILER_LAUNCHER', 'CMAKE_OBJCXX_COMPILER_LAUNCHER'];
// sccache's key leaves out the target llvm-mingw's compilers take from their own names, so an x64 and an arm64 compile of
// one source would share it; the buster, which sccache hashes into every key, names the target.
const SCCACHE_BUSTER = 'SCCACHE_C_CUSTOM_CACHE_BUSTER';
const sccacheBuster = (target) => [process.env[SCCACHE_BUSTER], target?.platform, target?.arch].filter(Boolean).join('-');
const SCCACHE_SETTING =/^(SCCACHE_\w+|AWS_ACCESS_KEY_ID|AWS_SECRET_ACCESS_KEY|AWS_SESSION_TOKEN)$/;
const SCCACHE_IN_IMAGE = 'command -v sccache >/dev/null || { echo "crossbind: CROSSBIND_SCCACHE needs toolchain images that carry sccache, '
    + 'image family 1.0.21 or later." >&2; exit 1; }; ';
// A docker run's sccache server ends with its container, so the command stops it first, which waits for the cache writes
// it holds; a DOCKER_EXEC container's server serves the commands after it.
const SCCACHE_IN_CONTAINER = {
    DOCKER_RUN: `${SCCACHE_IN_IMAGE}"$0" "$@"; status=$?; sccache --stop-server >/dev/null 2>&1; exit $status`,
    DOCKER_EXEC: `${SCCACHE_IN_IMAGE}exec "$0" "$@"`,
};
const isSccacheOn = () => /^(1|true)$/i.test(process.env.CROSSBIND_SCCACHE ?? '');
// A compiler writing its object onto a project Docker Desktop shares from a Windows host is slow (see the launcher),
// so a CMake build in a container compiles through the launcher, which writes each object inside the container and
// copies it out. It is staged in the build folder, which the container sees.
const COMPILER_LAUNCHER = fileURLToPath(new URL('../assets/cmake/compiler-launcher.sh', import.meta.url));
const isCmakeConfigure = (program, params) => {
    const [cmake, source] = program === 'emcmake' ? params : [program, params[0]];
    return cmake === 'cmake' && typeof source === 'string' && !source.startsWith('-');
};
function compilerLaunchers(buildPath, isSccache) {
    const staged = `${buildPath}/crossbind-compiler-launcher.sh`;
    fs.copyFileSync(COMPILER_LAUNCHER, staged);
    const chain = ['sh', staged, ...(isSccache ? ['sccache'] : [])].join(';');
    return ['C', 'CXX'].map((language) => `-DCMAKE_${language}_COMPILER_LAUNCHER=${chain}`);
}
const sccacheSettings = () => Object.keys(process.env).filter((key) => SCCACHE_SETTING.test(key)).sort();
// Where a container finds a local sccache directory: a docker run mounts it here, a long-lived container sees the project.
const SCCACHE_CONTAINER_DIR = '/tmp/crossbind/sccache';
const isInside = (parent, child) => {
    const relative = path.relative(parent, child);
    return !relative.startsWith('..') && !path.isAbsolute(relative);
};
const envParams = (env) => Object.entries(env).flatMap(([variable, value]) => ['-e', `${variable}=${value}`]);
const CROSSCOMPILER_ARM64 = `aarch64-linux-android${ANDROID_API_LEVEL}`;
const CROSSCOMPILER_x86_64 = `x86_64-linux-android${ANDROID_API_LEVEL}`;
const t = `${ANDROID_NDK}/toolchains/llvm/prebuilt/linux-x86_64/bin`;
const DARWIN_BUILD_PATH = [DARWIN_TOOLS_BIN, '/bin', '/usr/sbin', '/sbin'].join(':');

// The C++ compiler of the image that runs SWIG for the target, so its -dM macro table matches that parse.
export function cxxPreprocessorFor(target) {
    if (target?.platform !== 'android') return 'em++';
    return `${t}/${target.arch === 'x86_64' ? CROSSCOMPILER_x86_64 : CROSSCOMPILER_ARM64}-clang++`;
}

export default function run(program, params = [], platformPrefix = null, target = null, dockerOptions = {}) {
    const buildPath = platformPrefix ? `${state.config.paths.build}/${platformPrefix}/${target.path}` : state.config.paths.build;
    if (!fs.existsSync(buildPath)) {
        fs.mkdirSync(buildPath, { recursive: true });
    }

    const runner = dockerOptions.image === null ? 'LOCAL' : where(state.config, target);
    const isDocker = runner === 'DOCKER_RUN' || runner === 'DOCKER_EXEC';
    const isSccache = isSccacheOn() && target?.platform !== 'wasm';
    if (isSccache && runner === 'REMOTE') {
        throw new Error('crossbind: CROSSBIND_SCCACHE works with the DOCKER_RUN, DOCKER_EXEC and LOCAL runners; a remote runner would need your '
            + 'cache\'s keys. Unset it for a remote build.');
    }
    const sccacheDir = isSccache && isDocker ? process.env.SCCACHE_DIR : undefined;
    if (sccacheDir && runner === 'DOCKER_EXEC' && !isInside(state.config.paths.base, sccacheDir)) {
        throw new Error(`crossbind: a DOCKER_EXEC container reaches the project alone, so SCCACHE_DIR (${sccacheDir}) must sit inside ${state.config.paths.base}.`);
    }

    let dProgram = program;
    let dParams = params;
    let platformParams = [];
    if (program === null) {
        const { buildEnv, cmake, compileFlags, linkFlags } = toolchainFor(state.config, target);
        [dProgram, ...dParams] = params;
        if (dProgram === 'wasi-clang' || dProgram === 'wasi-clang++') {
            dProgram = dProgram === 'wasi-clang' ? buildEnv.CC : buildEnv.CXX;
        } else {
            if (isCmakeConfigure(dProgram, dParams)) {
                dParams = [...dParams, ...Object.entries(cmake).map(([key, value]) => '-D' + key + '=' + value)];
            }
            const cflags = target.platform === 'wasi' ? compileFlags.filter(flag => flag !== '-fwasm-exceptions') : compileFlags;
            platformParams = envParams({
                ...buildEnv, CFLAGS: cflags.join(' '), CXXFLAGS: compileFlags.join(' '), LDFLAGS: linkFlags.join(' '),
            });
        }
    }

    const env = {};
    if (runner === 'LOCAL') {
        const allowedEnv = [
            '^PWD$',
            '^SHELL$',
            '^LC_CTYPE$',
            '^PATH$',
            '^HOME$',
            '^TMPDIR$',
            '^USER$',
            '^PODS_*',
            '^CONFIGURATION_BUILD_DIR$',
            '^UNLOCALIZED_RESOURCES_FOLDER_PATH$',
        ];
        Object.entries(process.env).forEach(([key, value]) => {
            if (allowedEnv.some((e) => key.match(e))) {
                env[key] = value;
            }
        });
    }

    const pParams = [...platformParams, ...(dockerOptions.params || [])];
    for (let i = 0; i < pParams.length; i += 2) {
        if (pParams[i] === '-e') {
            const [key, ...rest] = pParams[i + 1].split('=');
            const value = rest.join('=');
            if (['CFLAGS', 'CXXFLAGS', 'CPPFLAGS', 'LDFLAGS'].includes(key)) {
                let v = value;
                if (v.startsWith("'") || v.startsWith('"')) {
                    v = v.substring(1, v.length - 1);
                }
                if (env[key]) env[key] += ` ${v}`;
                else env[key] = v;
            } else {
                env[key] = value;
            }
        }
    }

    const containerOptions = { cwd: buildPath, stdio: dockerOptions.console ? 'inherit' : ['ignore', 'pipe', 'pipe'], maxBuffer: EXEC_MAX_BUFFER };
    let fileExecParams;
    if (runner === 'LOCAL') {
        if (isSccache) {
            // By its full path: a macOS build narrows the PATH below.
            const sccache = findExecutable('sccache', process.env.PATH ?? '');
            if (!sccache) throw new Error('crossbind: CROSSBIND_SCCACHE needs sccache on the PATH: install it with `brew install sccache`, or unset CROSSBIND_SCCACHE.');
            SCCACHE_LAUNCHERS.forEach((key) => {
                env[key] = sccache;
            });
            sccacheSettings().forEach((key) => {
                env[key] = process.env[key];
            });
            env[SCCACHE_BUSTER] = sccacheBuster(target);
        }
        const localPath = pParams.some(value => typeof value === 'string' && value.startsWith('PATH='));
        const search = localPath ? [env.PATH, process.env.PATH, '/opt/homebrew/bin'].join(path.delimiter) : '/opt/homebrew/bin:' + env.PATH;
        if (localPath && !dProgram.includes('/')) dProgram = findExecutable(dProgram, search) ?? dProgram;
        if (!localPath) env.PATH = search;
        // A package's *-config script on the PATH (nc-config, sfcgal-config, ...) would compile that
        // package into the archives. cmake is the one host tool a darwin build takes from the PATH.
        if (target?.platform === 'darwin' && !localPath) {
            if (dProgram === 'cmake') dProgram = findExecutable('cmake', env.PATH) ?? dProgram;
            env.PATH = DARWIN_BUILD_PATH;
        }

        const options = {
            cwd: dockerOptions.workdir || buildPath,
            stdio: dockerOptions.console ? 'inherit' : ['ignore', 'pipe', 'pipe'],
            env,
            maxBuffer: EXEC_MAX_BUFFER,
        };
        fileExecParams = [dProgram, dParams, options];
    } else {
        const mounts = [...dockerOptions.mounts ?? []];
        const secrets = [...dockerOptions.secrets ?? []];
        if (isCmakeConfigure(dProgram, dParams)) dParams = [...dParams, ...compilerLaunchers(buildPath, isSccache)];
        if (isSccache) {
            for (const key of SCCACHE_LAUNCHERS) env[key] = 'sccache';
            secrets.push(...sccacheSettings().filter(key => key !== SCCACHE_BUSTER && key !== 'SCCACHE_DIR'));
            env[SCCACHE_BUSTER] = sccacheBuster(target);
            if (sccacheDir) {
                fs.mkdirSync(sccacheDir, { recursive: true });
                env.SCCACHE_DIR = runner === 'DOCKER_RUN' ? SCCACHE_CONTAINER_DIR : sccacheDir;
                if (runner === 'DOCKER_RUN') mounts.push({ host: sccacheDir, container: SCCACHE_CONTAINER_DIR });
            }
        }
        const argv = isSccache ? ['sh', '-c', SCCACHE_IN_CONTAINER[runner] ?? SCCACHE_IN_CONTAINER.DOCKER_RUN, dProgram, ...dParams] : [dProgram, ...dParams];
        fileExecParams = parameters(state.config, target, {
            argv, env, mounts, image: dockerOptions.image, hasNetwork: dockerOptions.hasNetwork, cwd: dockerOptions.workdir || buildPath, secrets, isHeavy: Boolean(dockerOptions.exclusive),
        }, containerOptions);
    }

    try {
        // A remote step takes no share of the local Docker VM, and its runner runs one step at a time.
        if (isDocker && dockerOptions.exclusive) {
            return withLockSync(DOCKER_COMPILE_LOCK, () => execFileSync(...fileExecParams), { heldBy: 'another build is compiling in Docker' });
        } else {
            return execFileSync(...fileExecParams)?.toString();
        }
    } catch (e) {
        if (e?.stdout?.length) console.log(e.stdout.toString());
        if (e?.stderr?.length) console.error(e.stderr.toString());
        throw new Error(`crossbind: command failed${dProgram ? ` (${dProgram})` : ''} with exit code ${e?.status ?? 'unknown'}`, { cause: e });
    }
}

function findExecutable(name, searchPath) {
    return searchPath.split(':').map((dir) => `${dir}/${name}`).find((file) => {
        try {
            fs.accessSync(file, fs.constants.X_OK);
            return true;
        } catch {
            return false;
        }
    });
}

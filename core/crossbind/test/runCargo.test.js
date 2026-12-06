import { describe, test, expect, vi, beforeEach, afterEach } from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import upath from 'upath';

// Cargo reads flags from the process environment, $CARGO_HOME/config.toml and any .cargo/config
// found by walking up from the working directory. These tests pin what the caller's environment
// and the filesystem are allowed to contribute - a leak here is a different compiler, silently.
vi.mock('node:child_process', () => ({ spawnSync: vi.fn(), execFileSync: vi.fn() }));
vi.mock('../src/utils/logger.js', () => ({ default: { info: vi.fn() } }));

// Where cargo runs follows the runner, so the runner belongs in the fixture rather than being read
// from whatever ~/.crossbind/config.json happens to say on the machine running the suite.
const holder = { config: { paths: { base: '/repo' }, system: {} } };
vi.mock('../src/state/index.js', () => ({
    default: {
        get config() {
            return holder.config;
        },
    },
}));

const setRunner = (RUNNER) => {
    holder.config = { paths: { base: '/repo' }, system: { RUNNER } };
};

let work;

async function importFresh() {
    vi.resetModules();
    const { default: state } = await import('../src/state/index.js');
    (await import('./connectRust.js')).default(() => state.config);
    const { spawnSync } = await import('node:child_process');
    // The mock instance outlives resetModules, so calls[0] would otherwise be an earlier test's.
    spawnSync.mockClear();
    spawnSync.mockReturnValue({ status: 0, stdout: '' });
    const mod = await import('../../../extensions/rust/src/runCargo.js');
    return { mod, spawnSync };
}

const envOf = (spawnSync) => spawnSync.mock.calls[0][2].env;

// The Rust tool images Rust's digest table pins, which a containerized cargo step mounts at TOOL_ROOT.
const TABLE = JSON.parse(fs.readFileSync(new URL('../../../extensions/rust/src/toolchain-digests.json', import.meta.url), 'utf8'));
const pinnedTool = (name, arch) => `${TABLE.registry}/${name}@${TABLE.images[name].platforms[`linux/${arch}`]}`;
const TOOL_ROOT = '/opt/crossbind/tools/rust/rust';
const TOOL_BIN = `${TOOL_ROOT}/toolchain/bin`;

// Docker as a containerized cargo step meets it: each platform image's architecture (amd64 for the android images,
// as Google ships the NDK for x86_64 alone) and PATH, an Engine that mounts images, and `container`, the DOCKER_EXEC
// container, which is missing when not given.
function answerDocker(execFileSync, { container } = {}) {
    execFileSync.mockImplementation((cmd, argv) => {
        if (cmd !== 'docker') return '';
        if (argv[0] === 'image') return `${argv.some((arg) => /\/android(-app)?[@:]/.test(arg)) ? 'amd64' : 'arm64'}|["PATH=/emsdk:/usr/bin"]`;
        if (argv[0] === 'version') return '29.9.3';
        if (argv[0] === 'container') {
            if (!container) throw new Error('No such container');
            return JSON.stringify([container]);
        }
        return '';
    });
}

beforeEach(() => {
    setRunner('LOCAL');
    work =fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-runcargo-'));
    vi.spyOn(os, 'homedir').mockReturnValue(path.join(work, 'home'));
    vi.spyOn(os, 'tmpdir').mockReturnValue(path.join(work, 'tmp'));
});

afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
    fs.rmSync(work, { recursive: true, force: true });
});

describe('runCargo environment', () => {
    test('drops every variable that can redirect the compiler', async () => {
        vi.stubEnv('RUSTC_WRAPPER', '/tmp/evil');
        vi.stubEnv('RUSTC_WORKSPACE_WRAPPER', '/tmp/evil');
        vi.stubEnv('CARGO_BUILD_RUSTC', '/tmp/evil-rustc');
        vi.stubEnv('CARGO_TARGET_WASM32_UNKNOWN_EMSCRIPTEN_LINKER', '/tmp/evil-ld');
        vi.stubEnv('RUSTFLAGS', '-C opt-level=0');
        vi.stubEnv('CARGO_ENCODED_RUSTFLAGS', '-C opt-level=0');
        vi.stubEnv('RUSTC_BOOTSTRAP', '1');
        const { mod, spawnSync } = await importFresh();

        mod.default(['build']);

        const env = envOf(spawnSync);
        expect(env.RUSTC_WRAPPER).toBeUndefined();
        expect(env.RUSTC_WORKSPACE_WRAPPER).toBeUndefined();
        expect(env.CARGO_BUILD_RUSTC).toBeUndefined();
        expect(env.CARGO_TARGET_WASM32_UNKNOWN_EMSCRIPTEN_LINKER).toBeUndefined();
        expect(env.RUSTFLAGS).toBeUndefined();
        expect(env.CARGO_ENCODED_RUSTFLAGS).toBeUndefined();
        // Not merely dropped: pinned, so a -Z on a stable toolchain fails with E0554.
        expect(env.RUSTC_BOOTSTRAP).toBe('-1');
    });

    test('leaves the bootstrap pin off when the caller needs unstable flags', async () => {
        // -1 disables unstable features on every channel, nightly included, so the nightly
        // -Zbuild-std rebuild would fail with E0554 under the pin. Dropping the pin still does not
        // let the caller's own value through - the allowlist already removed it.
        vi.stubEnv('RUSTC_BOOTSTRAP', '1');
        const { mod, spawnSync } = await importFresh();

        mod.default(['build'], { allowUnstable: true });

        expect(envOf(spawnSync).RUSTC_BOOTSTRAP).toBeUndefined();
    });

    test('keeps what cargo needs to run at all', async () => {
        vi.stubEnv('CARGO_NET_OFFLINE', 'true');
        const { mod, spawnSync } = await importFresh();

        mod.default(['build']);

        const env = envOf(spawnSync);
        expect(env.PATH).toBe(process.env.PATH);
        expect(env.HOME).toBe(process.env.HOME);
        // Vendored/offline builds are configured through cargo's own variable, not a crossbind flag.
        expect(env.CARGO_NET_OFFLINE).toBe('true');
    });

    test('points CARGO_HOME at the crossbind-owned cache, never the user one', async () => {
        const { mod, spawnSync } = await importFresh();

        mod.default(['build']);

        expect(upath.toUnix(envOf(spawnSync).CARGO_HOME)).toBe(upath.join(work, 'home', '.crossbind', 'cache', 'cargo'));
    });

    test('encodes rustflags with cargo separator, one argv per flag', async () => {
        const { mod, spawnSync } = await importFresh();

        mod.default(['build'], { rustflags: ['-Ctarget-feature=+atomics', '-Cpanic=abort'] });

        expect(envOf(spawnSync).CARGO_ENCODED_RUSTFLAGS).toBe(`-Ctarget-feature=+atomics${String.fromCharCode(0x1f)}-Cpanic=abort`);
    });

    test('forces the panic strategy only when one is asked for', async () => {
        const { mod, spawnSync } = await importFresh();

        mod.default(['build'], { panic: 'abort' });
        expect(envOf(spawnSync).CARGO_PROFILE_RELEASE_PANIC).toBe('abort');

        spawnSync.mockClear();
        mod.default(['build']);
        expect(envOf(spawnSync).CARGO_PROFILE_RELEASE_PANIC).toBeUndefined();
    });

    test('runs from a neutral directory outside the home tree', async () => {
        const { mod, spawnSync } = await importFresh();

        mod.default(['build']);

        const { cwd } = spawnSync.mock.calls[0][2];
        expect(cwd).toBe(path.join(work, 'tmp', 'crossbind-cargo'));
        expect(cwd.startsWith(os.homedir())).toBe(false);
        expect(fs.existsSync(cwd)).toBe(true);
    });
});

describe('where cargo runs', () => {
    const argvOf = (spawnSync) => spawnSync.mock.calls[0][1];

    test('a containerized runner runs cargo in the image, not on the host', async () => {
        // The point of the whole move: a project needs Docker and Node, not a host Rust install.
        setRunner('DOCKER_RUN');
        const { mod, spawnSync } = await importFresh();
        answerDocker((await import('node:child_process')).execFileSync);

        mod.default(['build', '--manifest-path', '/repo/pkg/Cargo.toml'], { target: { platform: 'wasm' } });

        const [command] = spawnSync.mock.calls[0];
        const argv = argvOf(spawnSync);
        expect(command).toBe('docker');
        expect(argv).toContain('cargo');
        // Project paths are rewritten to where the mount puts them.
        expect(argv).toContain('/tmp/crossbind/live/pkg/Cargo.toml');
        expect(argv.join(' ')).toContain('/repo:/tmp/crossbind/live');
        expect(argv).toEqual(expect.arrayContaining(['--cap-drop', 'ALL', '--security-opt', 'no-new-privileges=true']));
        // The registry cache is bind-mounted, which is what keeps crate sources readable from the
        // host for bridge generation.
        expect(upath.toUnix(argv.join(' '))).toContain(`${upath.join(work, 'home', '.crossbind', 'cache', 'cargo')}:/var/cache/crossbind/cargo`);
        // Rust is the tool image the digest table pins for the web image's architecture, its bin first on the PATH.
        expect(argv.join(' ')).toContain(`--mount type=image,source=${pinnedTool('rust-web', 'arm64')},target=${TOOL_ROOT} -e PATH=${TOOL_BIN}:/emsdk:/usr/bin`);
    });

    test('ios stays on the host even under a containerized runner', async () => {
        // Xcode is in no image, so the linker only exists on the host.
        setRunner('DOCKER_RUN');
        const { mod, spawnSync } = await importFresh();

        mod.default(['build'], { target: { platform: 'ios' } });

        expect(spawnSync.mock.calls[0][0]).toBe('cargo');
    });

    // DOCKER_EXEC attaches to a container the user made by hand; crossbind never creates it, and
    // the name and mounts are documented nowhere. A container without the cargo mount keeps the
    // registry inside itself, so bridge generation reads a host path that was never written and
    // binds nothing - the same silent failure the host-path mapping just fixed, by another route.
    const inspectReturning = (execFileSync, mounts, running = true) => {
        answerDocker(execFileSync, { container: { State: { Running: running }, Mounts: mounts, Config: { Env: [`PATH=${TOOL_BIN}:/usr/bin`] } } });
    };
    // What `crossbind docker create` mounts: the project, cargo's home and Rust's tool image.
    const bothMounts = () => [
        { Destination: '/tmp/crossbind/live', Source: '/repo' },
        { Destination: '/var/cache/crossbind/cargo', Source: upath.join(work, 'home', '.crossbind', 'cache', 'cargo') },
        { Type: 'image', Name: pinnedTool('rust-web', 'arm64'), Destination: TOOL_ROOT },
    ];

    test('DOCKER_EXEC runs cargo in the existing container when its mounts are right', async () => {
        setRunner('DOCKER_EXEC');
        const { mod, spawnSync } = await importFresh();
        const { execFileSync } = await import('node:child_process');
        inspectReturning(execFileSync, bothMounts());

        mod.default(['build'], { target: { platform: 'wasm' } });

        const argv = argvOf(spawnSync);
        expect(spawnSync.mock.calls[0][0]).toBe('docker');
        expect(argv[0]).toBe('exec');
        expect(argv).toContain('cargo');
    });

    test('DOCKER_EXEC creates the working directory the exec flag will not', async () => {
        // `docker run --workdir` creates the directory, `docker exec --workdir` does not. Without
        // this the runtime refuses the exec with an OCI "chdir to cwd" error naming nothing the
        // user can act on - and no unit test saw it, because only a real container has a real /tmp.
        setRunner('DOCKER_EXEC');
        const { mod } = await importFresh();
        const { execFileSync } = await import('node:child_process');
        inspectReturning(execFileSync, bothMounts());

        mod.default(['build'], { target: { platform: 'wasm' } });

        const mkdir = execFileSync.mock.calls.find((c) => c[1]?.includes('mkdir'));
        expect(mkdir).toBeDefined();
        expect(mkdir[1]).toEqual(expect.arrayContaining(['exec', 'mkdir', '-p', '/tmp/crossbind-cargo']));
    });

    test('DOCKER_EXEC fails with the create command when the container is missing', async () => {
        setRunner('DOCKER_EXEC');
        const { mod } = await importFresh();
        const { execFileSync } = await import('node:child_process');
        answerDocker(execFileSync);

        expect(() => mod.default(['build'], { target: { platform: 'wasm' } })).toThrow(
            /does not exist[\s\S]*docker run -d --name crossbind-[\s\S]*--cap-drop ALL[\s\S]*no-new-privileges=true/,
        );
        expect(() => mod.default(['build'], { target: { platform: 'wasm' } })).toThrow(`--mount type=image,source=${pinnedTool('rust-web', 'arm64')},target=${TOOL_ROOT}`);
    });

    test('DOCKER_EXEC fails when the container predates the cargo mount', async () => {
        setRunner('DOCKER_EXEC');
        const { mod } = await importFresh();
        const { execFileSync } = await import('node:child_process');
        inspectReturning(execFileSync, [{ Destination: '/tmp/crossbind/live', Source: '/repo' }]);

        expect(() => mod.default(['build'], { target: { platform: 'wasm' } })).toThrow(/does not mount[\s\S]*var\/cache\/crossbind\/cargo\. It was made before crossbind mounted this folder there: remove it with `docker rm -f [^`]+` and create it again\./);
    });

    test('DOCKER_EXEC fails when the container is stopped', async () => {
        setRunner('DOCKER_EXEC');
        const { mod } = await importFresh();
        const { execFileSync } = await import('node:child_process');
        inspectReturning(execFileSync, bothMounts(), false);

        expect(() => mod.default(['build'], { target: { platform: 'wasm' } })).toThrow(/not running[\s\S]*docker start/);
    });

    test('android forces the amd64 platform, and mounts the amd64 build of its Rust tool', async () => {
        setRunner('DOCKER_RUN');
        const { mod, spawnSync } = await importFresh();
        answerDocker((await import('node:child_process')).execFileSync);

        mod.default(['build'], { target: { platform: 'android' } });

        expect(argvOf(spawnSync).join(' ')).toContain('--platform linux/amd64');
        expect(argvOf(spawnSync).join(' ')).toContain(`--mount type=image,source=${pinnedTool('rust-android', 'amd64')},target=${TOOL_ROOT}`);
    });
});

describe('on a remote runner', () => {
    const toml = (dependencies) => `[package]\nname = "x"\n\n[dependencies]\n${dependencies}\n`;

    test('sends cargo to the runner with the project base, every crate its path dependencies reach, and the cargo home', async () => {
        const base = path.join(work, 'repo');
        const write = (rel, text) => {
            fs.mkdirSync(path.dirname(path.join(base, rel)), { recursive: true });
            fs.writeFileSync(path.join(base, rel), text);
        };
        const superDir = `${base}/app/.crossbind/rust-bridges/_app_super`;
        write('app/.crossbind/rust-bridges/_app_super/Cargo.toml', toml('embind-rs = { path = "../../../../core/embind-rust/crate" }\ncrate_semver = { path = "../crate_semver" }'));
        write('app/.crossbind/rust-bridges/crate_semver/Cargo.toml', toml('embind-rs = { path = "../../../../core/embind-rust/crate" }\nsemver = "1"'));
        write('core/embind-rust/crate/Cargo.toml', toml(''));
        holder.config = {
            paths: {
                base, native: [`${base}/app/src/native`], header: [`${base}/app/src/native`], cache: `${base}/app/.crossbind`, output: `${base}/app/.crossbind/build`, cli: `${base}/core/crossbind/src`,
            },
            allDependencies: [],
            system: { RUNNER: 'REMOTE' },
        };
        vi.stubEnv('CROSSBIND_REMOTE_URL_WEB', 'http://runner.example');
        vi.stubEnv('CROSSBIND_TOKEN_WEB', 'web-token');
        const { mod, spawnSync } = await importFresh();

        mod.default(['build', '--manifest-path', `${superDir}/Cargo.toml`, '--target-dir', `${superDir}/target`], { target: { platform: 'wasm' } });

        const [program, [client, payloadText], options] = spawnSync.mock.calls[0];
        const payload = JSON.parse(payloadText);
        expect(program).toBe(process.execPath);
        expect(client).toMatch(/remoteClient\.js$/);
        expect(payload.url).toBe('http://runner.example');
        expect(options.env.CROSSBIND_TOKEN).toBe('web-token');
        expect(payload.mounts[0].inputRoots).toEqual(expect.arrayContaining(['app/.crossbind', 'core/embind-rust/crate']));
        expect({ ...payload.mounts[1], host: upath.toUnix(payload.mounts[1].host) }).toEqual({
            host: upath.join(work, 'home', '.crossbind', 'cache', 'cargo'), container: '/var/cache/crossbind/cargo', inputRoots: [], outputRoots: ['registry/src/*/*', 'git/checkouts/*/*'],
        });
        expect(payload.cwd).toBe('/tmp/crossbind-cargo');
        expect(payload.argv).toEqual([
            'cargo', 'build',
            '--manifest-path', '/tmp/crossbind/live/app/.crossbind/rust-bridges/_app_super/Cargo.toml',
            '--target-dir', '/tmp/crossbind/live/app/.crossbind/rust-bridges/_app_super/target',
        ]);
        expect(payload.env.CARGO_HOME).toBe('/var/cache/crossbind/cargo');
    });

    test('stops cargo before it starts when the target\'s image has no runner address', async () => {
        const base = path.join(work, 'repo');
        holder.config = {
            paths: {
                base, native: [`${base}/app/src/native`], header: [`${base}/app/src/native`], cache: `${base}/app/.crossbind`, output: `${base}/app/.crossbind/build`, cli: `${base}/core/crossbind/src`,
            },
            allDependencies: [],
            system: { RUNNER: 'REMOTE', REMOTE_URL_WEB: 'http://runner.example' },
        };
        const { mod, spawnSync } = await importFresh();

        expect(() => mod.default(['build'], { target: { platform: 'android', arch: 'x86_64' } })).toThrow(/the android image has no runner address - set REMOTE_URL_ANDROID/);
        expect(spawnSync).not.toHaveBeenCalled();
    });

    test('a runner address alone keeps cargo in the local Docker', async () => {
        setRunner('DOCKER_RUN');
        vi.stubEnv('CROSSBIND_REMOTE_URL_WEB', 'http://runner.example');
        vi.stubEnv('CROSSBIND_TOKEN_WEB', 'web-token');
        const { mod, spawnSync } = await importFresh();
        answerDocker((await import('node:child_process')).execFileSync);

        mod.default(['build'], { target: { platform: 'wasm' } });

        const [program, argv] = spawnSync.mock.calls[0];
        expect(program).toBe('docker');
        expect(argv[0]).toBe('run');
    });
});

describe('assertCleanConfigChain', () => {
    test('rejects a config planted in the crossbind CARGO_HOME', async () => {
        // The cache is a writable, long-lived directory: a dependency build script could drop a
        // config there and own every later build.
        const { mod } = await importFresh();
        const home = path.join(work, 'cargo-home');
        fs.mkdirSync(home, { recursive: true });
        fs.writeFileSync(path.join(home, 'config.toml'), '[env]\nRUSTC_BOOTSTRAP = { value = "1", force = true }\n');

        expect(() => mod.assertCleanConfigChain(home, path.join(work, 'tmp'))).toThrow(/crossbind owns this CARGO_HOME/);
    });

    test('rejects the extensionless name too', async () => {
        // Current cargo ignores it; older versions apply it, and the gap must not depend on which.
        const { mod } = await importFresh();
        const home = path.join(work, 'cargo-home-2');
        fs.mkdirSync(home, { recursive: true });
        fs.writeFileSync(path.join(home, 'config'), '[build]\nrustflags = ["-Cpanic=unwind"]\n');

        expect(() => mod.assertCleanConfigChain(home, path.join(work, 'tmp'))).toThrow(/crossbind owns this CARGO_HOME/);
    });

    test('rejects a config discoverable above the working directory', async () => {
        const { mod } = await importFresh();
        const home = path.join(work, 'clean-home');
        const deep = path.join(work, 'a', 'b', 'c');
        fs.mkdirSync(deep, { recursive: true });
        fs.mkdirSync(path.join(work, 'a', '.cargo'), { recursive: true });
        fs.writeFileSync(path.join(work, 'a', '.cargo', 'config.toml'), '[build]\nrustflags = ["-Cdebuginfo=0"]\n');

        expect(() => mod.assertCleanConfigChain(home, deep)).toThrow(/would apply to this build/);
    });

    test('accepts a clean chain', async () => {
        const { mod } = await importFresh();
        const home = path.join(work, 'clean-home');
        const dir = path.join(work, 'x', 'y');
        fs.mkdirSync(dir, { recursive: true });

        expect(() => mod.assertCleanConfigChain(home, dir)).not.toThrow();
    });
});

describe('toHostPath', () => {
    // The bug this pins: cargo metadata runs in the container and reports container paths, but
    // bridge generation reads the crate source on the host. Without the inverse mapping it found
    // no source and emitted a bridge that bound nothing - a silently empty module, not an error.
    test('maps the cargo home mount back to the host', async () => {
        const { mod } = await importFresh();
        const hostSrc = path.join(mod.cargoHome(), 'registry', 'src', 'index.crates.io-x', 'semver-1.0.28');
        expect(mod.toHostPath('/var/cache/crossbind/cargo/registry/src/index.crates.io-x/semver-1.0.28')).toBe(hostSrc);
    });

    test('maps the project mount back to the host', async () => {
        const { mod } = await importFresh();
        expect(mod.toHostPath('/tmp/crossbind/live/e2e/web-vite/Cargo.toml')).toBe(path.join('/repo', 'e2e', 'web-vite', 'Cargo.toml'));
    });

    test('leaves a path outside every mount alone', async () => {
        const { mod } = await importFresh();
        expect(mod.toHostPath('/usr/local/rustup/toolchains/x/lib')).toBe('/usr/local/rustup/toolchains/x/lib');
        // A prefix that only looks like the mount must not be rewritten.
        expect(mod.toHostPath('/tmp/crossbind/live-other/x')).toBe('/tmp/crossbind/live-other/x');
    });
});

describe('cargoRunner', () => {
    // Apple's linker and SDKs exist only on a macOS host, so no image can build these crates.
    test('keeps Apple targets on the host while other targets follow the runner', async () => {
        setRunner('DOCKER_RUN');
        const { mod } = await importFresh();

        expect(mod.cargoRunner({ platform: 'ios', arch: 'iphoneos' })).toBe('LOCAL');
        expect(mod.cargoRunner({ platform: 'darwin', arch: 'arm64' })).toBe('LOCAL');
        expect(mod.cargoRunner({ platform: 'android', arch: 'x86_64' })).toBe('DOCKER_RUN');
    });

    // Taken for LOCAL, a typo would build crates and run their build scripts on the host, with the user's rights.
    test('refuses a runner it does not know', async () => {
        setRunner('docker_run');
        const { mod } = await importFresh();

        expect(() => mod.cargoRunner({ platform: 'android', arch: 'x86_64' })).toThrow(/the runner docker_run is invalid/);
        expect(() => mod.cargoRunner({ platform: 'ios', arch: 'iphoneos' })).toThrow(/the runner docker_run is invalid/);
    });

    test('keeps every target on the host under LOCAL', async () => {
        setRunner('LOCAL');
        const { mod } = await importFresh();

        expect(mod.cargoRunner({ platform: 'android', arch: 'x86_64' })).toBe('LOCAL');
    });

    test('follows RUNNER=REMOTE for every target but the Apple ones, whatever addresses are set', async () => {
        holder.config = { paths: { base: '/repo' }, system: { RUNNER: 'REMOTE', REMOTE_URL_WEB: 'https://web.example' } };
        const { mod } = await importFresh();

        expect(mod.cargoRunner({ platform: 'wasm', arch: 'wasm32' })).toBe('REMOTE');
        expect(mod.cargoRunner({ platform: 'android', arch: 'x86_64' })).toBe('REMOTE');
        expect(mod.cargoRunner({ platform: 'ios', arch: 'iphoneos' })).toBe('LOCAL');
    });
});

// With a rust tool, which an override names here, the platform image holds no Rust: the tool's image is mounted beside it.
describe('with the rust tool', () => {
    const TOOL = 'crossbind/rust-web:dev';
    const ROOT = '/opt/crossbind/tools/rust/rust';
    const MOUNT = `--mount type=image,source=${TOOL},target=${ROOT} -e PATH=${ROOT}/toolchain/bin:/emsdk:/usr/bin`;
    const cargoMount = () => ({ Destination: '/var/cache/crossbind/cargo', Source: upath.join(work, 'home', '.crossbind', 'cache', 'cargo') });
    const toolMount = { Type: 'image', Name: TOOL, Destination: ROOT };
    const NOTICE = {
        'COPYRIGHT-library.html': '<p>std</p>', 'licenses/MIT.txt': 'MIT', 'rustc-version.txt': 'rustc 1.99.1 (58cf8f9c3 2026-10-13)\n',
    };

    async function withTool(runner, { mounts = [], path: containerPath = '' } = {}) {
        setRunner(runner);
        const fresh = await importFresh();
        const { execFileSync } = await import('node:child_process');
        execFileSync.mockImplementation((cmd, argv) => {
            if (cmd === 'docker' && argv[0] === 'image') return 'arm64|["PATH=/emsdk:/usr/bin"]';
            if (cmd === 'docker' && argv[0] === 'version') return '29.9.3';
            if (cmd === 'docker' && argv[0] === 'container') {
                return JSON.stringify([{ State: { Running: true }, Mounts: [{ Destination: '/tmp/crossbind/live', Source: '/repo' }, cargoMount(), ...mounts], Config: { Env: [`PATH=${containerPath}`] } }]);
            }
            if (cmd === 'docker' && argv[0] === 'create') return 'c0ffee';
            if (cmd === 'docker' && argv[0] === 'cp') {
                Object.entries(NOTICE).forEach(([file, text]) => {
                    fs.mkdirSync(upath.dirname(upath.join(argv[2], file)), { recursive: true });
                    fs.writeFileSync(upath.join(argv[2], file), text);
                });
            }
            return '';
        });
        return fresh;
    }

    beforeEach(() => {
        vi.stubEnv('CROSSBIND_TOOL_RUST_WEB', TOOL);
        vi.spyOn(console, 'warn').mockImplementation(() => {});
    });

    test("DOCKER_RUN mounts the tool's image read-only and puts its bin before the image's PATH", async () => {
        const { mod, spawnSync } = await withTool('DOCKER_RUN');

        mod.default(['build'], { target: { platform: 'wasm' } });

        expect(spawnSync.mock.calls[0][1].join(' ')).toContain(MOUNT);
    });

    test('DOCKER_EXEC runs cargo in a container made with the tool', async () => {
        const { mod, spawnSync } = await withTool('DOCKER_EXEC', { mounts: [toolMount], path: `${ROOT}/toolchain/bin:/usr/bin` });

        mod.default(['build'], { target: { platform: 'wasm' } });

        expect(spawnSync.mock.calls[0][1][0]).toBe('exec');
    });

    test('DOCKER_EXEC stops at a container made without the tool, with the command that makes it with it', async () => {
        const { mod } = await withTool('DOCKER_EXEC');

        expect(() => mod.default(['build'], { target: { platform: 'wasm' } })).toThrow(`does not mount ${TOOL} at ${ROOT}`);
        expect(() => mod.default(['build'], { target: { platform: 'wasm' } })).toThrow(MOUNT);
    });

    test('DOCKER_EXEC stops at a container whose PATH has not the tool', async () => {
        const { mod } = await withTool('DOCKER_EXEC', { mounts: [toolMount], path: '/usr/bin' });

        expect(() => mod.default(['build'], { target: { platform: 'wasm' } })).toThrow(`has no ${ROOT}/toolchain/bin on its PATH, as it was made without the tool`);
    });

    test('REMOTE names the tool, which the runner has to hold', async () => {
        const { mod, spawnSync } = await withTool('REMOTE');
        vi.stubEnv('CROSSBIND_REMOTE_URL_WEB', 'http://runner.example');
        vi.stubEnv('CROSSBIND_TOKEN_WEB', 'web-token');
        holder.config = { ...holder.config, paths: { base: '/repo', native: [], header: [] }, allDependencies: [] };

        mod.default(['build'], { target: { platform: 'wasm' } });

        expect(JSON.parse(spawnSync.mock.calls[0][1][1]).tools).toEqual({ rust: TOOL });
    });

    test("records the notice of Rust's standard library out of the tool's image", async () => {
        const { mod } = await withTool('DOCKER_RUN');
        const build = upath.join(work, 'build');
        holder.config = { ...holder.config, paths: { base: '/repo', build } };
        fs.mkdirSync(upath.join(work, 'tmp'), { recursive: true });

        mod.recordRustBuild({ platform: 'wasm' }, {
            messages: '', targetDir: upath.join(work, 'target'), triple: 'wasm32-unknown-emscripten', file: upath.join(work, 'rust-licenses.json'),
        });

        const copied = upath.join(build, 'toolchain-licenses', 'wasm', 'rust');
        Object.entries(NOTICE).forEach(([file, text]) => {
            expect(fs.readFileSync(upath.join(copied, file), 'utf8')).toBe(file === 'rustc-version.txt' ? text.trim() + '\n' : text);
        });
    });

});

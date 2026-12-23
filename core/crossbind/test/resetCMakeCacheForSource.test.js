import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import upath from 'upath';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { containerPath } from '../src/run/step.js';

const { state } = vi.hoisted(() => ({ state: { config: {} } }));



const { default: resetCMakeCacheForSource, cmakeRunsLocally } = await import('../src/utils/resetCMakeCacheForSource.js');

const WASM = { platform: 'wasm' };
const DARWIN = { platform: 'darwin' };

describe('resetCMakeCacheForSource', () => {
    let build;

    const configureFrom = (source, tree = build) => {
        fs.mkdirSync(path.join(build, 'CMakeFiles'), { recursive: true });
        fs.writeFileSync(upath.join(build, 'CMakeCache.txt'), `CMAKE_CACHEFILE_DIR:INTERNAL=${tree}\nCMAKE_HOME_DIRECTORY:INTERNAL=${source}\n`);
        fs.writeFileSync(path.join(build, 'libapp.a'), '');
    };
    const hasCache = () => fs.existsSync(path.join(build, 'CMakeCache.txt')) && fs.existsSync(path.join(build, 'CMakeFiles'));

    beforeEach(() => {
        build = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-cmake-cache-'));
        state.config = { paths: { base: '/repo' }, system: {} };
    });

    afterEach(() => {
        fs.rmSync(build, { recursive: true, force: true });
    });

    // A container has the project at /tmp/crossbind/live, which is the path its CMake recorded.
    test('keeps a cache a container configured from the same source', () => {
        configureFrom('/tmp/crossbind/live/node_modules/crossbind/src/assets/cmake');

        resetCMakeCacheForSource(state.config, build, '/repo/node_modules/crossbind/src/assets/cmake', WASM);

        expect(hasCache()).toBe(true);
    });

    test('keeps a cache this machine configured from the same source', () => {
        configureFrom('/repo/node_modules/@crossbind/core-embind-napi/cpp');

        resetCMakeCacheForSource(state.config, build, '/repo/node_modules/@crossbind/core-embind-napi/cpp/', DARWIN);

        expect(hasCache()).toBe(true);
    });

    test('compares Windows paths of the LOCAL runner by their separators', () => {
        state.config.system = { RUNNER: 'local' };
        configureFrom('C:/repo/cmake');

        resetCMakeCacheForSource(state.config, build, 'C:\\repo\\cmake', WASM);

        expect(hasCache()).toBe(true);
    });

    // crossbind hoisted to a workspace's root, or linked, is outside the project: a container sees it in a mount of its own.
    test('keeps a cache a container configured from a crossbind outside the project', () => {
        const cli = upath.normalize(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-cli-')));
        const cmake = upath.join(cli, 'assets', 'cmake');
        fs.mkdirSync(cmake, { recursive: true });
        state.config.paths = { base: upath.join(upath.normalize(os.tmpdir()), 'crossbind-project'), cli };
        const mounted = containerPath(state.config, cmake);
        try {
            expect(mounted).toMatch(/^\/tmp\/crossbind\/packages\/[0-9a-f]{16}\/cmake$/);
            configureFrom(mounted);
            resetCMakeCacheForSource(state.config, build, cmake, WASM);
            expect(hasCache()).toBe(true);

            configureFrom('/tmp/crossbind/packages/0000000000000000/cmake');
            resetCMakeCacheForSource(state.config, build, cmake, WASM);
            expect(hasCache()).toBe(false);
        } finally {
            fs.rmSync(cli, { recursive: true, force: true });
        }
    });

    test('maps a Windows project to the container path its CMake recorded', () => {
        state.config.paths.base = 'C:\\repo';
        configureFrom('/tmp/crossbind/live/node_modules/crossbind/src/assets/cmake');

        resetCMakeCacheForSource(state.config, build, 'C:\\repo\\node_modules\\crossbind\\src\\assets\\cmake', WASM);

        expect(hasCache()).toBe(true);
    });

    // An upgrade moves the bundled CMakeLists (node_modules/.pnpm/crossbind@<version>/...), which CMake refuses.
    test('starts afresh a cache configured from another source and keeps what the build made', () => {
        configureFrom('/tmp/crossbind/live/node_modules/.pnpm/crossbind@2.0.0-beta.53/node_modules/crossbind/src/assets/cmake');

        resetCMakeCacheForSource(state.config, build, '/repo/node_modules/.pnpm/crossbind@2.0.0-beta.63/node_modules/crossbind/src/assets/cmake', WASM);

        expect(hasCache()).toBe(false);
        expect(fs.existsSync(path.join(build, 'libapp.a'))).toBe(true);
    });

    // In a monorepo the packages stay where they are as an app's folder gets another name, and CMake refuses a tree that
    // moved as well.
    test('starts afresh a tree that moved with its app', () => {
        state.config.paths.base = upath.dirname(build);
        const seen = `/tmp/crossbind/live/${upath.basename(build)}`;
        const source = '/tmp/crossbind/live/node_modules/crossbind/src/assets/cmake';
        const given = `${upath.dirname(build)}/node_modules/crossbind/src/assets/cmake`;

        configureFrom(source, seen);
        resetCMakeCacheForSource(state.config, build, given, WASM);
        expect(hasCache()).toBe(true);

        configureFrom(source, `${seen}-before`);
        resetCMakeCacheForSource(state.config, build, given, WASM);
        expect(hasCache()).toBe(false);

        configureFrom(given, `${build}-before`);
        resetCMakeCacheForSource(state.config, build, given, DARWIN);
        expect(hasCache()).toBe(false);
    });

    // A copy leaves the first tree where it was.
    test('starts afresh a tree copied with its app', () => {
        const first = `${build}-first`;
        fs.mkdirSync(first);
        try {
            configureFrom('/repo/cmake', first);
            resetCMakeCacheForSource(state.config, build, '/repo/cmake', DARWIN);
            expect(hasCache()).toBe(false);
        } finally {
            fs.rmSync(first, { recursive: true, force: true });
        }
    });

    // CMake takes its own place from the system, which knows no links.
    test('keeps a tree of this machine that is reached through a link', () => {
        const link = `${build}-link`;
        fs.symlinkSync(build, link, 'junction');
        try {
            configureFrom('/repo/cmake', fs.realpathSync.native(build));
            resetCMakeCacheForSource(state.config, link, '/repo/cmake', DARWIN);
            expect(hasCache()).toBe(true);
        } finally {
            fs.rmSync(link, { force: true });
        }
    });

    // An output can ask for this machine's own tools on any platform.
    test("reads a tree of this machine's own CMake by this machine's paths", () => {
        configureFrom('/repo/cmake', fs.realpathSync.native(build));

        resetCMakeCacheForSource(state.config, build, '/repo/cmake', WASM, { image: null });
        expect(hasCache()).toBe(true);

        resetCMakeCacheForSource(state.config, build, '/repo/cmake', WASM);
        expect(hasCache()).toBe(false);
    });

    // createLib keeps a configured tree only in a container, whose toolchain its image pins.
    test('names the builds whose CMake runs on this machine: a host platform or the LOCAL runner', () => {
        vi.stubEnv('CROSSBIND_RUNNER', '');
        const tv = { name: 'tvos', platform: { host: 'macos', machines: { arm64: { cpu: 'aarch64', os: 'ios' } }, toolchain: () => ({}) } };
        try {
            expect(cmakeRunsLocally({ system: {} }, WASM)).toBe(false);
            expect(cmakeRunsLocally({ system: {} }, DARWIN)).toBe(true);
            expect(cmakeRunsLocally({ system: {}, extensions: [tv] }, { platform: 'tvos' })).toBe(true);
            expect(cmakeRunsLocally({ system: { RUNNER: 'local' } }, WASM)).toBe(true);
        } finally {
            vi.unstubAllEnvs();
        }
    });

    test('leaves a tree without a cache alone', () => {
        resetCMakeCacheForSource(state.config, build, '/repo/cmake', WASM);

        expect(fs.readdirSync(build)).toEqual([]);
    });
});

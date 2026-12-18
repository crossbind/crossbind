import { describe, test, expect, vi, afterEach } from 'vitest';
import fs from 'node:fs';
import upath from 'upath';

// A tool image is pinned beside the platform images and mounted into a step's container. These pin what a build asks
// of Docker, never Docker itself.
vi.mock('node:child_process', () => ({ execFileSync: vi.fn(), spawnSync: vi.fn() }));
vi.mock('../../../extensions/docker/pull.js', () => ({ pullImage: vi.fn() }));
// The toolchains crossbind's own digest table names for its platform images, as each test sets them.
const core = vi.hoisted(() => ({ toolchains: undefined }));
vi.mock('node:module', async (original) => {
    const real = await original();
    const createRequire = (url) => {
        const load = real.createRequire(url);
        return (id) => (id.endsWith('toolchain-digests.json') ? { ...load(id), toolchains: core.toolchains } : load(id));
    };
    return { ...real, createRequire, default: { ...real.default, createRequire } };
});

const TABLE = {
    registry: 'ghcr.io/crossbind',
    images: { 'rust-web': { index: 'sha256:aaaa', platforms: { 'linux/arm64': 'sha256:bbbb', 'linux/amd64': 'sha256:cccc' } } },
};
const ROOT = '/opt/crossbind/tools/rust/rust';
const OPTIONS = { root: ROOT, bins: [`${ROOT}/toolchain/bin`] };

let execFileSync;
let spawnSync;
let pullImage;
let tools;

async function importFresh({ engine = '29.9.3', arch = 'arm64' } = {}) {
    vi.resetModules();
    ({ execFileSync, spawnSync } = await import('node:child_process'));
    ({ pullImage } = await import('../../../extensions/docker/pull.js'));
    execFileSync.mockReset();
    spawnSync.mockReset();
    pullImage.mockReset();
    execFileSync.mockImplementation((file, args) => {
        if (args[0] === 'image') return `${arch}|["HOME=/","PATH=/emsdk:/usr/bin"]`;
        if (args[0] === 'version') return `${engine}\n`;
        if (args[0] === 'create') return 'c0ffee\n';
        if (args[0] === 'cp') {
            fs.writeFileSync(upath.join(args[2], 'COPYRIGHT-library.html'), '<p>std</p>');
            return '';
        }
        throw new Error(`unexpected ${file} ${args.join(' ')}`);
    });
    tools = { ...await import('../src/utils/toolImages.js'), ...await import('@crossbind/extension-docker') };
}

afterEach(() => {
    core.toolchains = undefined;
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
});

describe('a tool image pin', () => {
    test('is none where the digest table pins no such image and no override names one', async () => {
        await importFresh();

        expect(tools.toolPin('rust-web', { registry: 'ghcr.io/crossbind', images: {} })).toBeNull();
    });

    test('names the pinned index, from the release registry or a mirror of it', async () => {
        await importFresh();

        expect(tools.toolPin('rust-web', TABLE)).toEqual({
            name: 'rust-web', image: 'ghcr.io/crossbind/rust-web', index: 'sha256:aaaa', platforms: TABLE.images['rust-web'].platforms,
        });
        vi.stubEnv('CROSSBIND_REGISTRY_MIRROR', 'mirror.example.dev/cb/');
        expect(tools.toolRef(tools.toolPin('rust-web', TABLE))).toBe('mirror.example.dev/cb/rust-web@sha256:aaaa');
    });

    test('is the image of this machine an override names, which disables the reproducibility guarantee', async () => {
        await importFresh();
        const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
        vi.stubEnv('CROSSBIND_TOOL_RUST_WEB', 'crossbind/rust-web:dev');

        const pin = tools.toolPin('rust-web', TABLE);

        expect(pin).toEqual({ name: 'rust-web', local: 'crossbind/rust-web:dev' });
        expect(tools.toolRef(pin)).toBe('crossbind/rust-web:dev');
        expect(warn).toHaveBeenCalledWith(expect.stringContaining('mutable override - CROSSBIND_TOOL_RUST_WEB names crossbind/rust-web:dev'));
    });
});

describe("a tool in a step's container", () => {
    test("is the tool's build for the platform image's architecture, mounted read-only at its root, its bins before the image's PATH", async () => {
        await importFresh();

        expect(tools.toolsRunArgs([{ pin: tools.toolPin('rust-web', TABLE), ...OPTIONS }], 'web-image')).toEqual([
            '--mount', `type=image,source=ghcr.io/crossbind/rust-web@sha256:bbbb,target=${ROOT}`,
            '-e', `PATH=${ROOT}/toolchain/bin:/emsdk:/usr/bin`,
        ]);
        expect(pullImage).toHaveBeenCalledWith('ghcr.io/crossbind/rust-web@sha256:bbbb');
    });

    test("are several, each at its own root, all their bins before the image's PATH in one variable", async () => {
        await importFresh();
        const zig = { pin: { name: 'zig', local: 'acme/zig:dev' }, root: '/opt/crossbind/tools/acme/zig', bins: ['/opt/crossbind/tools/acme/zig/bin'] };

        const args = tools.toolsRunArgs([{ pin: tools.toolPin('rust-web', TABLE), ...OPTIONS }, zig], 'web-image');

        expect(args).toEqual([
            '--mount', `type=image,source=ghcr.io/crossbind/rust-web@sha256:bbbb,target=${ROOT}`,
            '--mount', 'type=image,source=acme/zig:dev,target=/opt/crossbind/tools/acme/zig',
            '-e', `PATH=${ROOT}/toolchain/bin:/opt/crossbind/tools/acme/zig/bin:/emsdk:/usr/bin`,
        ]);
    });

    test('are nothing to ask Docker about when a step has none', async () => {
        await importFresh();

        expect(tools.toolsRunArgs([], 'web-image')).toEqual([]);
        expect(execFileSync).not.toHaveBeenCalled();
    });

    test('is the amd64 build for an amd64 platform image, pulled once', async () => {
        await importFresh({ arch: 'amd64' });
        const pin = tools.toolPin('rust-web', TABLE);

        tools.toolImage(pin, 'linux-image');
        tools.toolImage(pin, 'linux-image');

        expect(pullImage.mock.calls).toEqual([['ghcr.io/crossbind/rust-web@sha256:cccc']]);
    });

    test("is an override's image as it is, which this machine has", async () => {
        await importFresh();
        vi.spyOn(console, 'warn').mockImplementation(() => {});
        vi.stubEnv('CROSSBIND_TOOL_RUST_WEB', 'crossbind/rust-web:dev');

        expect(tools.toolImage(tools.toolPin('rust-web', TABLE), 'web-image')).toBe('crossbind/rust-web:dev');
        expect(pullImage).not.toHaveBeenCalled();
    });

    test('stops the build on a Docker older than 28, naming the update', async () => {
        await importFresh({ engine: '27.5.1' });

        expect(() => tools.toolImage(tools.toolPin('rust-web', TABLE), 'web-image'))
            .toThrow('crossbind: a build mounts its tool images, which takes Docker Engine 28 or later, and this Docker is 27.5.1: update Docker.');
    });

    test('names the architecture the digest table pins no tool for', async () => {
        await importFresh({ arch: 's390x' });

        expect(() => tools.toolImage(tools.toolPin('rust-web', TABLE), 'web-image'))
            .toThrow('crossbind: the digest table pins no rust-web tool for linux/s390x.');
    });
});

describe('a folder of a tool image', () => {
    test('is copied to this machine out of a container made from the image, which goes after', async () => {
        await importFresh();

        const dir = tools.copyToolFolder('ghcr.io/crossbind/rust-web@sha256:bbbb', '/toolchain/share/doc/rust');

        expect(fs.readFileSync(upath.join(dir, 'COPYRIGHT-library.html'), 'utf8')).toBe('<p>std</p>');
        expect(execFileSync).toHaveBeenCalledWith('docker', ['cp', 'c0ffee:/toolchain/share/doc/rust/.', dir], expect.anything());
        expect(spawnSync).toHaveBeenCalledWith('docker', ['rm', 'c0ffee'], expect.anything());
    });
});

// The platform images' table is crossbind's; a tool's pins are its extension's, which pin-docker-image.js writes beside
// it, as the tool images are built and published with the platform images.
describe('the digest tables', () => {
    const read = (file) => JSON.parse(fs.readFileSync(upath.join(import.meta.dirname, file), 'utf8'));
    const core = read('../src/assets/toolchain-digests.json');
    const rust = read('../../../extensions/rust/src/toolchain-digests.json');

    test("crossbind's names the platform images and the toolchains they hold", () => {
        expect(Object.keys(core.images)).toEqual(['base', 'web', 'android', 'android-app', 'linux', 'windows']);
        expect(Object.keys(core.toolchains)).toEqual(['emscripten', 'ndk', 'llvm', 'llvm-mingw']);
    });

    test("Rust's names its tool images and its exact toolchain, in the platform images' version", () => {
        expect(Object.keys(rust.images)).toEqual(['rust-sysroot', 'rust', 'rust-web', 'rust-android', 'rust-linux', 'rust-windows']);
        expect(rust.toolchains.rust).toMatch(/^\d+\.\d+\.\d+$/);
        expect([rust.version, rust.registry]).toEqual([core.version, core.registry]);
        expect(rust.builtFor).toEqual({ emscripten: core.toolchains.emscripten });
    });
});

describe("a tool image built for the toolchains of crossbind's platform images", () => {
    const FACTS = { emscripten: '6.0.13', ndk: '30.0.16248370', llvm: '19.1.7', 'llvm-mingw': '20260922' };
    const builtFor = (facts) => ({ ...TABLE, builtFor: facts });

    test('is carried by its pin, as its table names them', async () => {
        await importFresh();

        expect(tools.toolPin('rust-web', builtFor({ emscripten: '6.0.13' })).builtFor).toEqual({ emscripten: '6.0.13' });
    });

    test('is mounted where each toolchain it was built for is the one crossbind\'s images hold', async () => {
        core.toolchains = FACTS;
        await importFresh();

        expect(tools.toolImage(tools.toolPin('rust-web', builtFor({ emscripten: '6.0.13' })), 'web-image')).toBe('ghcr.io/crossbind/rust-web@sha256:bbbb');
        expect(tools.toolImage(tools.toolPin('rust-web', builtFor({})), 'web-image')).toBe('ghcr.io/crossbind/rust-web@sha256:bbbb');
    });

    test('is mounted as it is where crossbind names no toolchains of its own', async () => {
        await importFresh();

        expect(tools.toolImage(tools.toolPin('rust-web', TABLE), 'web-image')).toBe('ghcr.io/crossbind/rust-web@sha256:bbbb');
    });

    test('stops the build before it is pulled where its extension is the older, naming the toolchain and both versions', async () => {
        core.toolchains = FACTS;
        await importFresh();

        expect(() => tools.toolImage(tools.toolPin('rust-web', builtFor({ emscripten: '6.0.9' })), 'web-image')).toThrow(
            "crossbind: the rust-web tool image was built for emscripten 6.0.9, and crossbind's platform images hold 6.0.13: update the extension that runs rust-web.",
        );
        expect(pullImage).not.toHaveBeenCalled();
    });

    test('stops the build where crossbind is the older', async () => {
        core.toolchains = FACTS;
        await importFresh();

        expect(() => tools.toolImage(tools.toolPin('rust-web', builtFor({ 'llvm-mingw': '20261020' })), 'web-image')).toThrow(
            "crossbind: the rust-web tool image was built for llvm-mingw 20261020, and crossbind's platform images hold 20260922: update crossbind.",
        );
    });

    test('stops the build where it was built for a toolchain crossbind names none of', async () => {
        core.toolchains = FACTS;
        await importFresh();

        expect(() => tools.toolImage(tools.toolPin('rust-web', builtFor({ zig: '0.15.1' })), 'web-image')).toThrow(
            "crossbind: the rust-web tool image was built for zig 0.15.1, which crossbind's platform images do not name: update crossbind.",
        );
    });

    test('stops the build where its table names none it was built for, which it cannot vouch for', async () => {
        core.toolchains = FACTS;
        await importFresh();

        expect(() => tools.toolImage(tools.toolPin('rust-web', TABLE), 'web-image')).toThrow(
            'crossbind: the rust-web tool image names no toolchains it was built for: update the extension that runs rust-web.',
        );
    });

    test("is an override's image, which this machine's Docker vouches for", async () => {
        core.toolchains = FACTS;
        await importFresh();
        vi.spyOn(console, 'warn').mockImplementation(() => {});
        vi.stubEnv('CROSSBIND_TOOL_RUST_WEB', 'crossbind/rust-web:dev');

        expect(tools.toolImage(tools.toolPin('rust-web', TABLE), 'web-image')).toBe('crossbind/rust-web:dev');
    });
});

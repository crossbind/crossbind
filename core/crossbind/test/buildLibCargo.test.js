import { describe, test, expect, vi, beforeEach, afterEach } from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import path from 'upath';
import { connectCppToState } from './connectCpp.js';

const TARGET = { path: 'wasm-wasm32-st-release', releasePath: 'wasm-wasm32-st-release', platform: 'wasm', arch: 'wasm32', buildType: 'release' };
const holder = { config: null };
vi.mock('./projectFixture.js', () => ({ default: { get config() { return holder.config; } } }));
vi.mock('../src/actions/createLib.js', () => ({ default: vi.fn() }));
vi.mock('../src/actions/target.js', () => ({ getBuildTargets: () => [TARGET] }));
vi.mock('../src/utils/logger.js', () => ({ default: { info: vi.fn(), cachedStep: vi.fn() } }));
vi.mock('../../../extensions/rust/src/embindRsFingerprint.js', async (importOriginal) => ({
    ...(await importOriginal()),
    getEmbindRsFingerprint: () => 'current',
}));

const { default: buildLib } = await import('../src/actions/buildLib.js');
const { default: createLib } = await import('../src/actions/createLib.js');
await connectCppToState();
const cli = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../src');

let work;

beforeEach(() => {
    work = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-buildlib-'));
});

afterEach(() => {
    fs.rmSync(work, { recursive: true, force: true });
});

function configOf(type) {
    return {
        general: { name: 'demo' },
        export: { type, ...(type === 'rust' ? { options: { crate: 'crate' } } : {}), libName: ['demo'] },
        paths: { project: work, output: `${work}/dist`, cache: `${work}/.crossbind`, build: `${work}/build`, native: [], cli },
        dependencies: [],
    };
}

const stamp = () => `${work}/.crossbind/prebuilt/${TARGET.path}/crossbind-embind-rs.fingerprint`;

describe('buildLib', () => {
    // An app links a cargo package's archive only while it comes from the embind-rs the app links.
    test('stamps a cargo package prebuilt with the embind-rs it was built from', () => {
        holder.config = configOf('rust');

        buildLib(holder.config, {});

        expect(fs.readFileSync(stamp(), 'utf8')).toBe('current');
    });

    test('leaves the prebuilt of a cmake package unstamped', () => {
        holder.config = configOf('cmake');

        buildLib(holder.config, {});

        expect(fs.existsSync(stamp())).toBe(false);
    });

    // React Native's Android build links a library through this file, and nothing there references a Rust registration.
    test.each([
        ['by its keep symbol', '', 'KEEP'],
        ['whole where its crate is bound by hand', 'bindings! {}', 'FORCE'],
    ])("a Rust library's CMake file links its registrations %s", (_, source, mode) => {
        fs.mkdirSync(`${work}/crate/src`, { recursive: true });
        fs.writeFileSync(`${work}/crate/src/lib.rs`, source);
        createLib.mockImplementationOnce(() => {
            const lib = `${work}/build/Source-Release/prebuilt/${TARGET.path}/lib`;
            fs.mkdirSync(lib, { recursive: true });
            fs.writeFileSync(`${lib}/libdemo.a`, '');
        });
        holder.config = { ...configOf('rust'), library: { libName: ['demo'] }, targets: [TARGET] };

        buildLib(holder.config, {});

        const cmake = fs.readFileSync(`${work}/dist/prebuilt/CMakeLists.txt`, 'utf8');
        expect(cmake).toContain(`set(PROJECT_RUST_LINK "${mode}")`);
        expect(cmake).toContain('set(PROJECT_LIBS "demo")');
        expect(cmake).toContain('"-Wl,--undefined=crossbind_keep_${L}"');
        expect(cmake).toContain('$<LINK_LIBRARY:WHOLE_ARCHIVE,${ARCHIVE}>');
    });
});

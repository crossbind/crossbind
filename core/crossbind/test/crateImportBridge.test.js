import {
    describe, test, expect, vi, beforeEach, afterEach,
} from 'vitest';
import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
import os from 'node:os';
import upath from 'upath';

// cargo metadata is what locates the crate source; the answer is faked so the test needs no network.
vi.mock('../../../extensions/rust/src/runCargo.js', () => ({ default: vi.fn(), toHostPath: (p) => p }));

let work;
let crateDir;
let cacheDir;

beforeEach(() => {
    work = upath.normalize(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-crate-import-')));
    crateDir = upath.join(work, 'fixture');
    cacheDir = upath.join(work, 'app/.crossbind');
    fs.mkdirSync(upath.join(crateDir, 'src'), { recursive: true });
    fs.writeFileSync(upath.join(crateDir, 'Cargo.toml'), '[package]\nname = "fixture"\nversion = "0.1.0"\n');
    fs.writeFileSync(upath.join(crateDir, 'src/lib.rs'), 'pub fn root_value() -> i32 { 1 }\npub mod fast;\n');
    fs.writeFileSync(upath.join(crateDir, 'src/fast.rs'), [
        'pub fn hash(input: &[u8], seed: u64) -> u64 { seed }',
        'pub struct Hasher { state: u64 }',
        'impl Hasher {',
        '    pub fn new() -> Self { Hasher { state: 0 } }',
        '    pub fn digest(&self) -> u64 { self.state }',
        '}',
        '',
    ].join('\n'));
});

afterEach(() => {
    fs.rmSync(work, { recursive: true, force: true });
});

async function bridgeFor(modulePath, { onCargo = () => {} } = {}) {
    vi.resetModules();
    (await import('./connectRust.js')).default();
    const { default: runCargo } = await import('../../../extensions/rust/src/runCargo.js');
    runCargo.mockImplementation((args) => {
        onCargo(args);
        return {
            status: 0,
            stdout: JSON.stringify({
                packages: [{ name: 'fixture', id: 'fixture-id', manifest_path: upath.join(crateDir, 'Cargo.toml') }],
                resolve: { nodes: [{ id: 'fixture-id', features: [] }] },
            }),
        };
    });
    const { createCrateImportBridge } = await import('../../../extensions/rust/src/rustBridgeGen.js');
    return createCrateImportBridge({
        crateName: 'fixture', modulePath, spec: '0.1', cacheDir, projectDir: upath.dirname(cacheDir), log: () => {},
    });
}

const writeLib = (lines) => fs.writeFileSync(upath.join(crateDir, 'src/lib.rs'), `${lines.join('\n')}\n`);
const addMarker = (name) => {
    fs.mkdirSync(`${cacheDir}/rust-crates`, { recursive: true });
    fs.writeFileSync(`${cacheDir}/rust-crates/${name}.rs`, '// crossbind cargo crate import marker\n');
};

async function runtimeTypesFor(imports) {
    const { default: writeRuntimeEntry } = await import('../src/actions/writeRuntimeEntry.js');
    const { ENTRY_RUNTIMES } = await import('./runtimeLoaders.js');
    const headers = Object.entries(imports).map(([name, { exports }]) => ({
        file: upath.join(cacheDir, 'rust-crates', name + '.rs'), names: exports,
    }));
    const entry = upath.join(work, 'dist/node/napi.mjs');
    writeRuntimeEntry(entry, headers, ENTRY_RUNTIMES.node('fixture.native.cjs'));
    return fs.readFileSync(entry.replace('.mjs', '.d.mts'), 'utf8');
}

async function routes() {
    writeLib(['pub mod routes;', 'pub use routes::Route;']);
    fs.writeFileSync(upath.join(crateDir, 'src/routes.rs'), [
        'use serde::{Serialize, Deserialize};',
        '#[repr(C)]',
        '#[derive(Clone, Copy, Default, Serialize, Deserialize)]',
        'pub struct Point {',
        '    pub x: f64,',
        '}',
        'pub struct Distance(pub u32);',
        'pub struct Route;',
        'impl Route {',
        '    pub fn new() -> Self { Route }',
        '    pub fn points(&self) -> Vec<Point> { vec![] }',
        '    pub fn samples(&self, path: Vec<Option<Point>>) -> Vec<Option<Point>> { path }',
        '    pub fn first(&self) -> Option<Point> { None }',
        '    pub fn distance(&self) -> Distance { Distance(3) }',
        '    pub fn addresses(&self) -> Vec<Option<std::net::IpAddr>> { vec![] }',
        '}',
    ].join('\n'));
    addMarker('fixture');
    addMarker('fixture.routes');
    return runtimeTypesFor({ fixture: await bridgeFor([]) });
}

describe('createCrateImportBridge', () => {
    test('a suffixed first discriminant preserves the complete Cargo enum in the bridge and runtime entry', async () => {
        writeLib([
            '#[repr(u8)]',
            'pub enum Variant { NCS = 0u8, RFC4122, Microsoft, Future }',
            '#[repr(u8)]',
            'pub enum Version { Nil = 0_u8, Random = 4, Max = 0x0f_u8 }',
        ]);
        addMarker('fixture');
        const root = await bridgeFor([]);
        const bridge = fs.readFileSync(`${root.bridgeDir}/src/lib.rs`, 'utf8');
        expect(bridge).toContain('("fixture_Variant").value("NCS", 0).value("RFC4122", 1).value("Microsoft", 2).value("Future", 3)');
        expect(bridge).toContain('("fixture_Version").value("Nil", 0).value("Random", 4).value("Max", 15)');
        const runtime = await runtimeTypesFor({ fixture: root });
        expect(runtime).toContain('export declare const fixture_Version: { readonly Nil: fixture_Version; readonly Random: fixture_Version;');
        expect(runtime).toContain('export declare const fixture_Variant: { readonly NCS: fixture_Variant; readonly RFC4122: fixture_Variant;');
    });

    test('a re-exported class resolves nested record and newtype signatures from its defining module', async () => {
        const runtime = await routes();
        const root = fs.readFileSync(`${cacheDir}/rust-crates/types/fixture.d.ts`, 'utf8');
        expect(root).toContain("import type { Point } from 'cargo:fixture/routes';");
        expect(root).toContain('points(): Point[];');
        expect(root).toContain('samples(path: (Point | null)[]): (Point | null)[];');
        expect(root).toContain('first(): Point | null;');
        expect(root).toContain('distance(): number;');
        expect(root).toContain('addresses(): unknown[];');
        expect(root).not.toContain('export interface Point');
        expect(runtime).toContain('samples(path: (fixture__routes_Point | null)[]): (fixture__routes_Point | null)[];');
        expect(runtime).toContain('addresses(): unknown[];');
        expect(runtime).not.toContain('fixture__routes_Point: typeof');
    });

    test.skipIf(spawnSync('tsc', ['--version']).error?.code === 'ENOENT')('TypeScript checks the same record through Cargo and the runtime', async () => {
        await routes();
        fs.writeFileSync(upath.join(work, 'consumer.mts'), [
            "import { Route } from 'cargo:fixture';",
            "import type { Point } from 'cargo:fixture/routes';",
            "import { fixture__routes_Route as NativeRoute } from './dist/node/napi.mjs';",
            'const route = new Route();',
            'const native = new NativeRoute();',
            'const samples: (Point | null)[] = native.samples(route.points());',
            'const first: Point | null = route.first();',
            'const meters: number = route.distance();',
            'route.samples([first, null, ...samples]);',
            '// @ts-expect-error The Cargo signature requires a numeric coordinate.',
            'route.samples([{ x: "wrong" }]);',
            '// @ts-expect-error The runtime signature must reject a missing coordinate.',
            'native.samples([{}]);',
            '// @ts-expect-error A missing point decodes to null.',
            'const definite: Point[] = native.samples([]);',
            '// @ts-expect-error A type outside the model has no known JS representation.',
            'const address: string = route.addresses()[0];',
        ].join('\n'));
        const { status, stdout, stderr } = spawnSync('tsc', ['--noEmit', '--strict', '--module', 'nodenext', 'consumer.mts',
            ...['fixture', 'fixture.routes'].map(name => `${cacheDir}/rust-crates/types/${name}.d.ts`)], { cwd: work, encoding: 'utf8' });
        expect(status, stdout + stderr).toBe(0);
    });

    test("cargo metadata resolves the crate with the versions the project's crossbind.cargo.lock pins", async () => {
        fs.mkdirSync(upath.dirname(cacheDir), { recursive: true });
        fs.writeFileSync(upath.join(upath.dirname(cacheDir), 'crossbind.cargo.lock'), '# pinned by the project\n');
        const seen = [];

        await bridgeFor([], {
            onCargo: (args) => seen.push(fs.readFileSync(upath.join(upath.dirname(args[args.indexOf('--manifest-path') + 1]), 'Cargo.lock'), 'utf8')),
        });

        expect(seen).toEqual(['# pinned by the project\n']);
    });

    test("a module import binds that module through its path, in the crate's one bridge", async () => {
        const { bridgeDir, exports, model } = await bridgeFor(['fast']);

        expect(bridgeDir).toBe(`${cacheDir}/rust-bridges/crate_fixture`);
        expect(exports).toEqual([
            { local: 'Hasher', wire: 'fixture__fast_Hasher' },
            { local: 'hash', wire: 'fixture__fast_hash' },
        ]);
        expect(model.freeFns.map((f) => f.name)).toEqual(['hash']);
        const bridge = fs.readFileSync(`${bridgeDir}/src/lib.rs`, 'utf8');
        expect(bridge).toContain('fixture::fast::hash(');
        expect(bridge).toContain('"fixture__fast_hash"');
        expect(bridge).toContain('class_::<fixture::fast::Hasher>("fixture__fast_Hasher")');
        // The root belongs to every bridge of its crate.
        expect(bridge).toContain('fixture::root_value(');
        const dts = fs.readFileSync(`${cacheDir}/rust-crates/types/fixture.fast.d.ts`, 'utf8');
        expect(dts).toContain("declare module 'cargo:fixture/fast'");
        expect(dts).toContain('export function hash(');
        expect(dts).not.toContain('export declare ');
        expect(dts).not.toContain('rootValue');
    });

    test('the bare crate import keeps its bridge, names and module', async () => {
        const { bridgeDir, exports } = await bridgeFor([]);

        expect(bridgeDir).toBe(`${cacheDir}/rust-bridges/crate_fixture`);
        expect(exports).toEqual([{ local: 'rootValue', wire: 'fixture_rootValue' }]);
        expect(fs.readFileSync(`${bridgeDir}/src/lib.rs`, 'utf8')).toContain('fixture::root_value(');
        expect(fs.readFileSync(`${bridgeDir}/src/lib.rs`, 'utf8')).toContain('pub extern "C" fn crossbind_keep_crate_fixture_crossbind_app() {}');
        expect(fs.readFileSync(`${bridgeDir}/Cargo.toml`, 'utf8')).not.toContain('[lints.rust]');
        expect(fs.readFileSync(`${cacheDir}/rust-crates/types/fixture.d.ts`, 'utf8')).toContain("declare module 'cargo:fixture'");
    });

    test('a type reached through the root and through its module registers once, under one name', async () => {
        writeLib(['pub fn root_value() -> i32 { 1 }', 'pub mod fast;', 'pub use fast::Hasher;']);
        addMarker('fixture');
        addMarker('fixture.fast');
        // A module import that was removed since: left out of the bridge, not fatal for the others.
        addMarker('fixture.gone');

        const root = await bridgeFor([]);
        const bridge = fs.readFileSync(`${root.bridgeDir}/src/lib.rs`, 'utf8');
        expect(bridge.match(/class_::<fixture::(?:fast::)?Hasher>/g)).toHaveLength(1);
        expect(root.exports).toContainEqual({ local: 'Hasher', wire: 'fixture__fast_Hasher' });
        const fast = await bridgeFor(['fast']);
        expect(fast.exports).toContainEqual({ local: 'Hasher', wire: 'fixture__fast_Hasher' });
        const runtime = await runtimeTypesFor({ fixture: root, 'fixture.fast': fast });
        expect(runtime.match(/export declare class fixture__fast_Hasher/g)).toHaveLength(1);
        expect(runtime).toContain('export declare function fixture__fast_hash(input: Uint8Array, seed: bigint): bigint;');
        expect(runtime).toContain('    fixture__fast_hash: typeof fixture__fast_hash;');
        expect(runtime).not.toContain(': any;');
        await expect(bridgeFor(['gone'])).rejects.toThrow(/not found/);
    });

    test("a type that only another import exports is imported into this import's types", async () => {
        writeLib(['pub mod params;', 'pub use params::Params;']);
        fs.writeFileSync(upath.join(crateDir, 'src/params.rs'), [
            '#[derive(Clone, Copy)]',
            'pub struct Builder { m: u32 }',
            '#[derive(Clone, Copy)]',
            'pub struct Params { m: u32 }',
            'impl Builder {',
            '    pub fn build(self) -> Params { Params { m: self.m } }',
            '}',
            'impl Params {',
            '    pub fn builder() -> Builder { Builder { m: 0 } }',
            '    pub fn m(&self) -> u32 { self.m }',
            '}',
            '',
        ].join('\n'));
        addMarker('fixture');
        addMarker('fixture.params');

        const root = await bridgeFor([]);
        const dts = fs.readFileSync(`${cacheDir}/rust-crates/types/fixture.d.ts`, 'utf8');
        expect(dts).toContain("import type { Builder } from 'cargo:fixture/params';");
        expect(dts).toContain('static builder(): Builder;');

        const runtime = await runtimeTypesFor({ fixture: root });
        expect(runtime).toContain('export declare class fixture__params_Params {');
        expect(runtime).toContain('    static builder(): fixture__params_Builder;');
        expect(runtime).toContain('    build(): fixture__params_Params;');
        expect(runtime).toContain('    fixture__params_Params: typeof fixture__params_Params;');
        expect(runtime).toContain('export {};');
        expect(runtime).not.toContain('export declare class fixture__params_Builder');
        expect(runtime).not.toContain('    fixture__params_Builder: typeof fixture__params_Builder;');
    });
});

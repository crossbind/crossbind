import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import upath from 'upath';
import { afterEach, describe, expect, test, vi } from 'vitest';

const { state } = vi.hoisted(() => ({ state: { config: {} } }));

vi.mock('../src/actions/getDependLibs.js', () => ({ default: () => [] }));


const { default: getLinkInputs } = await import('../src/actions/getLinkInputs.js');
const { languageLink } = await import('../src/utils/languageInputs.js');
const { default: checkedLanguage } = await import('../src/utils/checkedLanguage.js');
const { languages, useLanguages } = await import('../src/utils/languages.js');
const { EMBIND_ABI_DIR, EMBIND_ABI_VERSION } = await import('../src/utils/embindAbi.js');
const { default: rust } = await import('../../../extensions/rust/src/language.js');
const { default: languageApi } = await import('../src/utils/languageApi.js');

const target = { buildType: 'release', path: 'darwin-arm64-mt-release' };
const PRESENT = { isPresent: true, archives: [], whole: [], keep: [], wasmFlags: [], stack: null, sources: () => [], systemLibs: [] };
const toy = (name, abi) => checkedLanguage({
    name, files: [name], schemes: [name], surface: () => ({}), link: () => PRESENT, ...(abi === undefined ? {} : { abi }),
}, name, name);
const choose = (...chosen) => useLanguages({
    ext: { header: [], source: [], module: [] },
    extensions: chosen.map((language) => ({ name: language.name, language })),
    packageSources: [],
});
const read = (file) => fs.readFileSync(upath.join(EMBIND_ABI_DIR, file), 'utf8');

// The flat C ABI a language's producer registers its bindings through: crossbind's own, beside the C++ it compiles into
// every module, its adapter linked once whichever languages a link holds.
describe('the flat embind ABI', () => {
    const before = languages();
    afterEach(() => choose(...before));

    function linkOf(...chosen) {
        choose(...chosen);
        state.config = {
            export: {}, general: { name: 'demo' }, paths: { build: '/b', output: '/o' },
            dependencyParameters: { getCmakeDepends: () => [] },
        };
        return getLinkInputs(state.config, target, { keepFlag: (name) => name }).languageLink;
    }

    test("adds its adapter once to a link whose languages speak it, from crossbind's runtime, for the module's host", () => {
        const link = linkOf(toy('toy', 1), toy('ink', 1));

        expect(link.sources('web')).toEqual([upath.join(EMBIND_ABI_DIR, 'adapters', 'web.cpp')]);
        expect(link.sources('native')).toEqual([upath.join(EMBIND_ABI_DIR, 'adapters', 'jsi.cpp')]);
    });

    test('adds no adapter to a link no language of which speaks it', () => {
        expect(linkOf(toy('toy')).sources('web')).toEqual([]);
    });

    // React Native's Gradle and Xcode builds link outside crossbind's steps, each target with its own depends.
    test("gives a build outside crossbind's steps the same link, for a target's depends", () => {
        const sources = ['/toy/glue.c'];
        const linked = (depends) => ({ isPresent: depends.length > 0, archives: [], whole: [], keep: [], wasmFlags: [], stack: null, sources: () => sources, systemLibs: [] });
        choose(checkedLanguage({ name: 'toy', files: ['toy'], schemes: ['toy'], surface: () => ({}), link: (target, { depends }) => linked(depends), abi: 1 }, 'toy', 'toy'));

        expect(languageLink(target, { config: {}, depends: [] }).sources('native')).toEqual([]);
        expect(languageLink(target, { config: {}, depends: [{}] }).sources('native')).toEqual([...sources, upath.join(EMBIND_ABI_DIR, 'adapters', 'jsi.cpp')]);
    });

    test('a language speaking a newer version than this crossbind stops, naming the update', () => {
        expect(() => toy('toy', EMBIND_ABI_VERSION + 1)).toThrow(
            `crossbind: toy's language speaks crossbind's flat binding ABI ${EMBIND_ABI_VERSION + 1}; this crossbind speaks up to ${EMBIND_ABI_VERSION}: update crossbind.`,
        );
    });

    test.each([0, 1.5, '1'])('an ABI version of %j is none', (abi) => {
        expect(() => toy('toy', abi)).toThrow("crossbind: toy's language names abi, the version of crossbind's flat binding ABI it speaks, as 1 is.");
    });

    // A version adds functions and changes none, so an adapter keeps a marker for each version it serves; a producer
    // calls its own, and a link against an older adapter fails at that marker's name.
    test('its header names its version, and each adapter defines the marker of every version up to it', () => {
        const markers = Array.from({ length: EMBIND_ABI_VERSION }, (_, i) => `crossbind_embind_abi_v${i + 1}`);

        expect(read('include/crossbind_embind.h')).toContain(`#define CROSSBIND_EMBIND_ABI ${EMBIND_ABI_VERSION}\n`);
        markers.forEach((marker) => expect(read('include/crossbind_embind.h')).toContain(`void ${marker}(void);`));
        ['web', 'jsi'].forEach((host) => markers.forEach((marker) => {
            expect(read(`adapters/${host}.cpp`)).toContain(`extern "C" void ${marker}(void) {}`);
        }));
    });

    // A producer in any language registers its types by these ids: the header declares each primitive one, which the
    // adapters bridge to the compiler's own typeid.
    test('its header declares each primitive type id both adapters define', () => {
        const primitives = (host) => [...read(`adapters/${host}.cpp`).matchAll(/const void\* (crossbind_tid_\w+)\(\) \{ return &typeid\(/g)].map(([, name]) => name);

        expect(primitives('web')).toEqual(primitives('jsi'));
        expect(primitives('web')).toContain('crossbind_tid_int');
        primitives('web').forEach((name) => expect(read('include/crossbind_embind.h')).toContain(`CrossbindTid ${name}(void);`));
    });

    // cc's first start took over 5 s on GitHub's Windows runner.
    test.skipIf(spawnSync('cc', ['--version']).status !== 0)('its header compiles as C, for a producer that writes C', { timeout: 60000 }, () => {
        const source = `#include "${upath.join(EMBIND_ABI_DIR, 'include', 'crossbind_embind.h')}"\nint main(void) { crossbind_embind_abi_v1(); return crossbind_tid_int() == 0; }\n`;

        const { status, stderr } = spawnSync('cc', ['-fsyntax-only', '-std=c11', '-Werror', '-x', 'c', '-'], { input: source, encoding: 'utf8' });

        expect(stderr).toBe('');
        expect(status).toBe(0);
    });

    test.skipIf(spawnSync('c++', ['--version']).status !== 0).each([
        ['checks typed array lengths and capacities before native copies', 'viewBounds', '../../embind-jsi/cpp/src'],
        ['passes arguments to an invoker as 32-bit ARM takes them, a 64-bit one from an even word', 'invokerWords', '../src/assets/cpp-runtime/abi/adapters'],
    ])('%s', { timeout: 60000 }, (_, name, include) => {
        const dir = fs.mkdtempSync(upath.join(os.tmpdir(), `crossbind-${name}-`));
        const bin = upath.join(dir, process.platform === 'win32' ? `${name}.exe` : name);
        try {
            const build = spawnSync('c++', ['-std=c++17', '-I', upath.join(import.meta.dirname, include),
                upath.join(import.meta.dirname, `${name}.cpp`), '-o', bin], { encoding: 'utf8' });
            expect(build.status, build.stderr).toBe(0);
            const result = spawnSync(bin, [], { encoding: 'utf8' });
            expect(result.status, result.stderr).toBe(0);
        } finally {
            fs.rmSync(dir, { recursive: true, force: true });
        }
    });

    test('the native adapter calls an invoker by words where a pointer is 32-bit', () => {
        expect(read('adapters/jsi.cpp')).toMatch(/#if UINTPTR_MAX == UINT32_MAX\n\s+r = crossbind::callInvokerWords\(/);
    });

    // A language whose producer is C or C++ compiles against the header; Rust declares its functions itself.
    test("gives a language its version and the header's folder through crossbind's services", () => {
        const { embindAbi } = languageApi({ config: () => ({}) });

        expect(embindAbi).toEqual({ version: EMBIND_ABI_VERSION, include: upath.join(EMBIND_ABI_DIR, 'include') });
        expect(fs.existsSync(upath.join(embindAbi.include, 'crossbind_embind.h'))).toBe(true);
    });

    test('Rust speaks its first version, and calls its marker from the registration every crate makes', () => {
        const crate = fs.readFileSync(upath.join(import.meta.dirname, '../../../extensions/rust/crate/src/lib.rs'), 'utf8');

        expect(rust.abi).toBe(1);
        expect(crate).toMatch(/pub fn __register_bindings\(init: extern "C" fn\(\)\) \{\n {4}unsafe \{ crossbind_embind_abi_v1\(\); /);
    });
});

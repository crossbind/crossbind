import {
    describe, test, expect, beforeEach, afterEach,
} from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import upath from 'upath';
import { getFilledConfig } from '../src/config/loadConfig.js';
import {
    checkedDependencies, declaredSources, dependenciesKey, dependenciesOf, importSchemesOf, packageSourceInputsOf, packageSourcesOf, sourceNamesOf,
} from '../src/utils/packageSources.js';
import { listedConan } from './listedConan.js';

let project;
const sourceOf = (name, packageSource = {}) => ({
    name, contract: 13, root: project, packageSource: { check: (declared) => declared ?? {}, install: () => ({ packages: [] }), ...packageSource },
});
const loadConfig = (config = {}, declared = undefined) => getFilledConfig({ paths: { project }, ...config }, { isDepend: false, declared });

beforeEach(() => {
    project = upath.normalize(fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-package-sources-')));
    fs.writeFileSync(upath.join(project, 'package.json'), JSON.stringify({ name: 'package-sources-app', version: '0.0.0' }));
});

afterEach(() => {
    fs.rmSync(project, { recursive: true, force: true });
});

describe("a project's package sources", () => {
    test('are those it lists, as conan: crossbind brings none of its own', () => {
        const config = loadConfig({ extensions: [listedConan(project), sourceOf('vcpkg')] });

        expect(packageSourcesOf([])).toEqual([]);
        expect(sourceNamesOf(config)).toEqual(['conan', 'vcpkg']);
        expect(importSchemesOf(config)).toEqual(['cargo', 'conan', 'vcpkg']);
        expect(config.packageSources[0].packageSource).toMatchObject({ storeUnits: ['p/*/p', 'b/*/p'] });
    });

    test('an extension that gives no package source is none', () => {
        const config = loadConfig({ extensions: [{ name: 'acme-menu', contract: 13, root: project }] });

        expect(sourceNamesOf(config)).toEqual([]);
    });
});

describe("what a project's graph declares of its sources' packages", () => {
    test("is the config's packages by each source's name, as its imports open with it, read by the source's own check", () => {
        const config = loadConfig({
            extensions: [listedConan(project), sourceOf('vcpkg', { check: (declared = {}) => Object.fromEntries(Object.entries(declared).map(([name, version]) => [name, { version }])) })],
        }, { conan: { zlib: '1.3.2' }, vcpkg: { fmt: '12.2.0' } });

        expect(config.packages).toEqual({ conan: { zlib: { version: '1.3.2', options: {} } }, vcpkg: { fmt: { version: '12.2.0' } } });
        expect(dependenciesOf(config, 'vcpkg')).toEqual({ fmt: { version: '12.2.0' } });
        expect(declaredSources(config).map(({ name }) => name)).toEqual(['conan', 'vcpkg']);
    });

    test('a source nothing is declared of has none, and a project that names no packages declares none', () => {
        const config = loadConfig({ extensions: [listedConan(project), sourceOf('vcpkg')] }, { conan: { zlib: '1.3.2' } });

        expect(config.packages.vcpkg).toEqual({});
        expect(declaredSources(config).map(({ name }) => name)).toEqual(['conan']);
        expect(loadConfig().packages).toEqual({});
        expect(declaredSources(loadConfig())).toEqual([]);
    });

    test("a source's check takes what the project wrote under its name, and undefined where it wrote nothing", () => {
        const taken = [];
        const spying = (name) => sourceOf(name, { check: (declared) => { taken.push(declared); return declared ?? {}; } });

        loadConfig({ extensions: [spying('vcpkg')] });
        loadConfig({ extensions: [spying('vcpkg')] }, { vcpkg: { fmt: '12.2.0' } });
        // Every object has a constructor: only what the project wrote counts.
        loadConfig({ extensions: [spying('constructor')] });

        expect(taken).toEqual([undefined, { fmt: '12.2.0' }, undefined]);
    });

    test("an extension listed under conan's name checks what is declared to conan in its place", () => {
        const taken = [];
        const config = loadConfig({
            extensions: [sourceOf('conan', { check: (declared) => { taken.push(declared); return {}; } })],
        }, { conan: { zlib: 'a spelling of its own' } });

        expect(taken).toEqual([{ zlib: 'a spelling of its own' }]);
        expect(config.packages).toEqual({ conan: {} });
    });

    test('a config loads the same twice and keeps what was declared', () => {
        const declared = { cargo: { uuid: '1' }, conan: { zlib: '1.3.2' } };

        expect(loadConfig({}, declared).packages).toEqual(loadConfig({}, declared).packages);
        expect(loadConfig({}, declared).packages.cargo).not.toBe(declared.cargo);
        expect(declared).toEqual({ cargo: { uuid: '1' }, conan: { zlib: '1.3.2' } });
    });

    // cargo is no package source: Rust builds its crates into the app, and no source installs them.
    test('what is declared to an extension that is no source, as crates to cargo, is its as declared', () => {
        const crates = { uuid: '1', geo: { version: '0.29', defaultFeatures: false } };
        const config = loadConfig({ extensions: [listedConan(project)] }, { cargo: crates, conan: { zlib: '1.3.2' } });

        expect(dependenciesOf(config, 'cargo')).toEqual(crates);
        expect(dependenciesOf(loadConfig(), 'cargo')).toEqual({});
        expect(sourceNamesOf(config)).toEqual(['conan']);
        expect(declaredSources(config).map(({ name }) => name)).toEqual(['conan']);
    });



    test("a declaration its source refuses stops the config, in the source's own words", () => {
        expect(() => loadConfig({ extensions: [listedConan(project)] }, { conan: { ZLib: '1.3.2' } })).toThrow("crossbind: conan({ … }): 'ZLib' is not a Conan package name (lower-case letters, digits and _ + . -).");
        expect(() => loadConfig({ extensions: [listedConan(project)] }, { conan: ['zlib'] })).toThrow("crossbind: conan({ … }) takes an object of Conan packages, as conan({ zlib: '1.3.1' }) does.");
    });

    // A package installs nothing for the project that depends on it, and one published before the move still loads.
    test("a dependency's own declarations are not read", () => {
        const written = {
            paths: { project }, cargoDependencies: { uuid: '1' }, conanDependencies: { zlib: '1.3.2' }, packages: { acme: {}, cargo: { geo: '0.29' } },
        };
        const dependency = getFilledConfig(written, { isDepend: true });

        expect(dependency.packages).toEqual({});
    });

    test('a check that fails without saying whose it is, is named', () => {
        const failing = sourceOf('vcpkg', { check: () => { throw new TypeError('declared is not iterable'); } });

        expect(() => checkedDependencies(failing, {})).toThrow("crossbind: vcpkg's check failed: declared is not iterable");
    });

    test.each([
        ['nothing', undefined],
        ['a list', ['fmt']],
        ['text', 'fmt'],
        ['a name that is no package name', { '../fmt': '1.0' }],
        ['an upper-case name', { Fmt: '1.0' }],
        ['what is no JSON', { fmt: () => '1.0' }],
    ])('a check that gives %s is refused, as its result names folders and is kept as JSON', (title, given) => {
        expect(() => checkedDependencies(sourceOf('vcpkg', { check: () => given }), {})).toThrow(/vcpkg's check gives no packages crossbind can use/);
    });
});

describe('what bound headers and built libraries see of the sources', () => {
    const attached = (source, name, ref) => ({ general: { name: `${source}_${name}`, packageSource: { name: source, package: { name, ref } } } });

    test('is nothing for a project that declares no package', () => {
        expect(packageSourceInputsOf({ packageSources: [{ name: 'conan' }], packages: { conan: {} }, allDependencies: [] })).toBeNull();
        expect(packageSourceInputsOf({ allDependencies: [] })).toBeNull();
    });

    test('is what each source was asked for and the packages staged for it, so a moved version binds again', () => {
        const config = {
            packageSources: [{ name: 'conan' }, { name: 'vcpkg' }],
            packages: { conan: { zlib: { version: '[>=1.3 <2]', options: {} } }, vcpkg: {} },
            allDependencies: [attached('conan', 'zlib', 'zlib/1.3.2#b'), attached('vcpkg', 'fmt', 'fmt/12.2.0'), { general: { name: 'matrix' } }],
        };

        expect(packageSourceInputsOf(config)).toEqual([
            { source: 'conan', dependencies: config.packages.conan, refs: ['zlib/1.3.2#b'] },
        ]);
    });

    test('the key of staged packages follows what was declared', () => {
        expect(dependenciesKey({ zlib: { version: '1.3.2', options: {} } })).toBe(dependenciesKey({ zlib: { version: '1.3.2', options: {} } }));
        expect(dependenciesKey({ zlib: { version: '1.3.2', options: {} } })).not.toBe(dependenciesKey({ zlib: { version: '1.3.1', options: {} } }));
    });
});

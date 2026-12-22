import fs from 'node:fs';
import upath from 'upath';
import appOutput from '../../../extensions/app/index.js';
import { beforeEach, describe, expect, test, vi } from 'vitest';

const { state, getData } = vi.hoisted(() => ({ state: { config: {} }, getData: vi.fn() }));


vi.mock('../src/actions/getData.js', () => ({ default: getData }));

const { default: getCmakeParameters } = await import('../src/actions/getCmakeParameters.js');

const linux = {
    platform: 'linux', arch: 'x64', runtime: 'mt', buildType: 'release', output: 'node-addon',
};
const wasm = {
    platform: 'wasm', arch: 'wasm32', runtime: 'st', buildType: 'release', output: 'browser',
};
const compileOptions = (target) => getCmakeParameters(state.config, target).find((param) => param.startsWith('-DCOMPILE_OPTIONS='));

describe('getCmakeParameters', () => {
    beforeEach(() => {
        getData.mockReset();
        getData.mockReturnValue(['-O2']);
        state.config = {
            extensions: [appOutput()],
            general: { name: 'demo' },
            target: { output: 'app' },
            paths: { cli: '/cli', project: '/project', build: '/build' },
            dependencyParameters: {
                headerPathWithDepends: '/headers',
                getCmakeDependsPathAndName: () => ({ pathsOfCmakeDepends: [], nameOfCmakeDepends: [] }),
            },
        };
    });

    test("defines CROSSBIND_APP in every flavour of an app's native archives", () => {
        expect(compileOptions(linux)).toBe('-DCOMPILE_OPTIONS=-O2;-DCROSSBIND_APP');
        expect(compileOptions({ ...linux, output: 'app' })).toBe('-DCOMPILE_OPTIONS=-O2;-DCROSSBIND_APP');
    });

    test("keeps an iOS app's debug information, for its dSYM", () => {
        expect(compileOptions({ ...linux, platform: 'ios', arch: 'iphoneos' })).toBe('-DCOMPILE_OPTIONS=-O2;-DCROSSBIND_APP;-g');
    });

    test("defines it neither in a library nor in an app's web build", () => {
        expect(compileOptions(wasm)).toBe('-DCOMPILE_OPTIONS=-O2');
        state.config.target = { output: 'browser' };

        expect(compileOptions({ ...linux, output: 'app' })).toBe('-DCOMPILE_OPTIONS=-O2');
    });

    // make can rerun CMake by itself, which then has only what the cache kept from crossbind's last configure.
    test('gives every value on every configure, and the CMake project keeps all it is given', () => {
        const names = options => getCmakeParameters(state.config, wasm, options).map(param => param.match(/^-D(\w+)=/)?.[1]);
        const project = fs.readFileSync(upath.resolve(import.meta.dirname, '../src/assets/cmake/CMakeLists.txt'), 'utf8');

        expect(names({ buildSource: false })).toEqual(names({ buildSource: true }));
        expect(getCmakeParameters(state.config, wasm, { buildSource: false })).toEqual(expect.arrayContaining(['-DBUILD_SOURCE=FALSE', '-DCROSSBIND_ARCHIVES=']));
        for (const name of names({})) expect(project).not.toMatch(new RegExp(`unset\\(${name} CACHE\\)`));
    });
});

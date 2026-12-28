import {
    describe, test, expect, beforeEach, afterEach,
} from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import upath from 'upath';
import attachPackageSources from '../src/config/attachPackageSources.js';
import { dependenciesKey } from '../src/utils/packageSources.js';
import { writeSourceManifest } from '../src/utils/packageSourceStage.js';
import { conanProject } from './listedConan.js';

const TARGET = { platform: 'wasm', path: 'wasm-wasm32-st-release', releasePath: 'wasm-wasm32-st-release' };
const PACKAGES = [
    {
        name: 'libpng', version: '1.6.58', ref: 'libpng/1.6.58#19cb72905ae54f54948401f753faa2c1', license: 'libpng-2.0', libs: ['png'], requires: ['zlib'],
    },
    {
        name: 'zlib', version: '1.3.2', ref: 'zlib/1.3.2#1cb806da49011867778ffb6ac7190fcb', license: 'Zlib', libs: ['z'], requires: [],
    },
];

let project;
const stageDir = (source = 'conan') => upath.join(project, '.crossbind', source);
const appConfig = (conan, { packages = {}, ...rest } = {}) => conanProject({ paths: { project }, ...rest }, conan, packages);

// Staged for what the config makes of the declaration, as an install stages them.
function stage(conan, packages = PACKAGES) {
    writeSourceManifest(stageDir(), TARGET.path, { key: dependenciesKey(appConfig(conan).packages.conan), packages });
    packages.forEach((pkg) => {
        const dir = upath.join(stageDir(), 'packages', pkg.name);
        fs.mkdirSync(upath.join(dir, 'dist', 'prebuilt', TARGET.path, 'lib'), { recursive: true });
        fs.writeFileSync(upath.join(dir, 'dist', 'prebuilt', 'CMakeLists.txt'), '');
        fs.writeFileSync(upath.join(dir, 'package.json'), JSON.stringify({ name: `conan:${pkg.name}`, version: pkg.version }));
    });
}

const sourceNames = (dependencies) => dependencies.filter((d) => d.general.packageSource).map((d) => d.general.name);

beforeEach(() => {
    project = upath.normalize(fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-source-attach-')));
    fs.writeFileSync(upath.join(project, 'package.json'), JSON.stringify({ name: 'source-attach-app', version: '0.0.0' }));
});

afterEach(() => {
    fs.rmSync(project, { recursive: true, force: true });
});

describe('attaching the staged packages of package sources', () => {
    test('every staged package joins the config as a dependency the link and the cmake graph see', () => {
        stage({ libpng: '1.6.58' });
        const config = appConfig({ libpng: '1.6.58' });

        attachPackageSources(config);

        expect(sourceNames(config.dependencies)).toEqual(['conan_libpng', 'conan_zlib']);
        expect(sourceNames(config.allDependencies)).toEqual(['conan_libpng', 'conan_zlib']);
        const libpng = config.dependencies.find((d) => d.general.name === 'conan_libpng');
        expect(libpng.general.packageSource).toMatchObject({ name: 'conan', package: { name: 'libpng', license: 'libpng-2.0' } });
        expect(libpng.export.libName).toEqual(['png']);
        expect(libpng.paths.output).toBe(upath.join(stageDir(), 'packages', 'libpng', 'dist'));
        expect(libpng.functions.isEnabled(TARGET)).toBe(true);
        expect(config.dependencyParameters.getCmakeDepends(TARGET).map((d) => d.general.name)).toEqual(['conan_libpng', 'conan_zlib']);
    });

    test('attaching again keeps one copy of each package', () => {
        stage({ libpng: '1.6.58' });
        const config = appConfig({ libpng: '1.6.58' });

        attachPackageSources(config);
        attachPackageSources(config);

        expect(sourceNames(config.allDependencies)).toEqual(['conan_libpng', 'conan_zlib']);
    });

    // libcurl staged for each target with what its recipe declares there.
    function stageCurl(fieldsByTarget) {
        const key = dependenciesKey(appConfig({ libcurl: '8.22.0' }).packages.conan);
        Object.entries(fieldsByTarget).forEach(([targetPath, fields]) => writeSourceManifest(stageDir(), targetPath, {
            key,
            packages: [{
                name: 'libcurl', version: '8.22.0', ref: 'libcurl/8.22.0#0123456789abcdef0123456789abcdef', license: 'curl', libs: ['curl'], requires: [], ...fields,
            }],
        }));
        const dir = upath.join(stageDir(), 'packages', 'libcurl');
        fs.mkdirSync(upath.join(dir, 'dist', 'prebuilt'), { recursive: true });
        fs.writeFileSync(upath.join(dir, 'dist', 'prebuilt', 'CMakeLists.txt'), '');
        fs.writeFileSync(upath.join(dir, 'package.json'), JSON.stringify({ name: 'conan:libcurl', version: '8.22.0' }));
        const config = appConfig({ libcurl: '8.22.0' });
        attachPackageSources(config);
        return config.dependencies.find((d) => d.general.name === 'conan_libcurl');
    }

    // A target links the archives staged for it, so a name it lacks drops out there.
    test('a library a recipe names differently on another platform joins the libraries the package links', () => {
        const curl = stageCurl({
            'darwin-arm64-mt-release': { libs: ['curl'] },
            'win32-x64-mt-release': { libs: ['libcurl'] },
        });

        expect(curl.export.libName).toEqual(['curl', 'libcurl']);
    });

    test('a package links the system libraries and frameworks its recipe declares for each target', () => {
        const curl = stageCurl({
            'darwin-arm64-mt-release': { systemLibs: [], frameworks: ['CoreFoundation', 'SystemConfiguration'] },
            'linux-x64-mt-release': { systemLibs: ['rt', 'pthread'], frameworks: [] },
        });

        const flagsFor = (target) => curl.forTarget(target).linkFlags ?? [];
        // A framework goes as one linker argument: CMake collapses a repeated -framework.
        expect(flagsFor({ platform: 'darwin', arch: 'arm64', runtime: 'mt', buildType: 'debug' })).toEqual(['-Wl,-framework,CoreFoundation', '-Wl,-framework,SystemConfiguration']);
        expect(flagsFor({ platform: 'linux', arch: 'x64', runtime: 'mt', buildType: 'release', output: 'node' })).toEqual(['-lrt', '-lpthread']);
        expect(flagsFor({ platform: 'darwin', arch: 'x64', runtime: 'mt', buildType: 'release' })).toEqual([]);
    });

    test('your code compiles with the defines a recipe declares on every target, beside its link flags', () => {
        const curl = stageCurl({
            'wasm-wasm32-st-release': { defines: ['CURL_STATICLIB=1'] },
            'win32-x64-mt-release': { defines: ['CURL_STATICLIB=1'], systemLibs: ['ws2_32'] },
        });

        const specsFor = target => curl.forTarget(target);
        expect(specsFor({ platform: 'wasm', arch: 'wasm32', runtime: 'st', buildType: 'release' })).toEqual({ compileFlags: ['-DCURL_STATICLIB=1'] });
        expect(specsFor({ platform: 'win32', arch: 'x64', runtime: 'mt', buildType: 'debug' })).toEqual({
            compileFlags: ['-DCURL_STATICLIB=1'], linkFlags: ['-lws2_32'],
        });
    });

    test('a debug build defines NDEBUG for a release package whose headers change with it, and for no other', () => {
        const curl = stageCurl({
            'linux-x64-mt-release': { defines: ['CURL_STATICLIB=1'], hasNdebugHeaders: true },
            'linux-arm64-mt-release': { defines: ['CURL_STATICLIB=1'], hasNdebugHeaders: false },
        });

        const flagsFor = (arch, buildType) => curl.forTarget({ platform: 'linux', arch, runtime: 'mt', buildType }).compileFlags;
        expect(flagsFor('x64', 'debug')).toEqual(['-DCURL_STATICLIB=1', '-DNDEBUG']);
        expect(flagsFor('x64', 'release')).toEqual(['-DCURL_STATICLIB=1']);
        expect(flagsFor('arm64', 'debug')).toEqual(['-DCURL_STATICLIB=1']);
    });

    test('packages staged for what conan({ … }) declared before are left out', () => {
        stage({ libpng: '1.6.57' });
        const config = appConfig({ libpng: '1.6.58' });

        attachPackageSources(config);

        expect(sourceNames(config.allDependencies)).toEqual([]);
    });

    test('the packages of a source the project lists join beside conan\'s, each under its source\'s name', () => {
        const vcpkg = {
            name: 'vcpkg', contract: 13, root: project, packageSource: { check: (declared) => declared ?? {}, install: () => ({ packages: [] }) },
        };
        const rest = { extensions: [vcpkg], packages: { vcpkg: { fmt: '12.2.0' } } };
        stage({ zlib: '1.3.2' }, [PACKAGES[1]]);
        writeSourceManifest(stageDir('vcpkg'), TARGET.path, {
            key: dependenciesKey({ fmt: '12.2.0' }),
            packages: [{
                name: 'fmt', version: '12.2.0', ref: 'fmt/12.2.0', license: 'MIT', libs: ['fmt'], requires: [],
            }],
        });
        fs.mkdirSync(upath.join(stageDir('vcpkg'), 'packages', 'fmt', 'dist', 'prebuilt'), { recursive: true });
        fs.writeFileSync(upath.join(stageDir('vcpkg'), 'packages', 'fmt', 'dist', 'prebuilt', 'CMakeLists.txt'), '');
        const config = appConfig({ zlib: '1.3.2' }, rest);

        attachPackageSources(config);

        expect(sourceNames(config.allDependencies)).toEqual(['conan_zlib', 'vcpkg_fmt']);
        const fmt = config.dependencies.find((d) => d.general.name === 'vcpkg_fmt');
        expect(fmt.general.packageSource).toMatchObject({ name: 'vcpkg', package: { name: 'fmt', version: '12.2.0' } });
        expect(fmt.paths.project).toBe(upath.join(stageDir('vcpkg'), 'packages', 'fmt'));
    });
});

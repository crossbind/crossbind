import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import upath from 'upath';
import { validateSpdx } from '../src/utils/licenseReport.js';
import connectRust from './connectRust.js';

connectRust(() => state.config);

const { state, host } = vi.hoisted(() => ({ state: { config: {} }, host: { role: null } }));

// The project lists the app host, whose role lists what an app carries.
vi.mock('../src/utils/appProject.js', async (importOriginal) => ({ ...await importOriginal(), loadAppHost: async () => host.role }));

const { default: collectLicenseRows, missingNotices, missingTexts } = await import('../src/actions/licenses.js');
const { libraryConfig } = await import('../src/config/library.js');
const { getFilledConfig } = await import('../src/config/loadConfig.js');
const { newUpdaterKey } = await import('../../../extensions/updater/src/update.js');
const { listedOwn, withAppParts } = await import('./appParts.js');
const { getDockerImage } = await import('../src/utils/pullDockerImage.js');
const { hostProject } = await import('../src/utils/appProject.js');
const { default: hostRole } = await import('../../../extensions/app/src/host.js');

describe('collectLicenseRows', () => {
    beforeEach(() => {
        state.config = { allDependencies: [] };
    });

    test('lists nothing beyond the package graph without a platform', async () => {
        expect(await collectLicenseRows(state.config)).toEqual([]);
    });

    test.each(['linux', 'linuxmusl'])('lists the C++ runtime a %s addon links statically', async (platform) => {
        const rows = await collectLicenseRows(state.config, platform);

        expect(rows.map((row) => row.name)).toEqual(['llvm-runtimes']);
        expect(rows[0].license).toBe('Apache-2.0 WITH LLVM-exception');
    });

    test('lists the mingw-w64 runtime a Windows addon links statically, with where its notices are', async () => {
        const rows = await collectLicenseRows(state.config, 'win32');

        expect(rows.map((row) => row.name)).toEqual(['llvm-runtimes', 'mingw-w64-runtime']);
        const mingw = rows[1];
        expect(validateSpdx(mingw.license).isValid).toBe(true);
        expect(mingw.isCopyleft).toBe(false);
        expect(mingw.licenseNotes).toContain('winpthreads');
        expect(mingw.licenseNotes).toContain('COPYING.MinGW-w64-runtime.txt');
    });

    test('carries the mingw-w64 notices a Windows addon build copied out of its toolchain image', async () => {
        const build = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-toolchain-notices-'));
        fs.mkdirSync(path.join(build, 'toolchain-licenses', 'win32'), { recursive: true });
        fs.writeFileSync(path.join(build, 'toolchain-licenses', 'win32', 'COPYING.MinGW-w64-runtime.txt'), 'runtime notice');
        state.config = { allDependencies: [], paths: { build } };

        const mingw = (await collectLicenseRows(state.config, 'win32')).find((row) => row.name === 'mingw-w64-runtime');

        expect(mingw.licenseText).toContain('=== COPYING.MinGW-w64-runtime.txt ===');
        expect(mingw.licenseText).toContain('runtime notice');
        fs.rmSync(build, { recursive: true, force: true });
    });

    test.each(['linux', 'linuxmusl'])("gives the C++ runtime of a %s addon the license and version its build copied out of the image", async (platform) => {
        const build = upath.normalize(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-linux-toolchain-')));
        const notices = upath.join(build, 'toolchain-licenses', platform);
        fs.mkdirSync(notices, { recursive: true });
        fs.writeFileSync(upath.join(notices, 'llvm-LICENSE.TXT'), 'The LLVM Project is under the Apache License v2.0 with LLVM Exceptions\n');
        fs.writeFileSync(upath.join(notices, 'libcxx-version.txt'), '#  define _LIBCPP_VERSION 190107\n');
        state.config = { allDependencies: [], paths: { build } };

        const [llvm] = await collectLicenseRows(state.config, platform);

        expect(llvm).toMatchObject({
            name: 'llvm-runtimes',
            nativeVersion: '19.1.7',
            licenseText: '=== llvm-LICENSE.TXT ===\n\nThe LLVM Project is under the Apache License v2.0 with LLVM Exceptions',
        });
        fs.rmSync(build, { recursive: true, force: true });
    });

    test("splits a Windows image's notices between LLVM's runtime and mingw-w64's, each with its version", async () => {
        const build = upath.normalize(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-win32-toolchain-')));
        const notices = upath.join(build, 'toolchain-licenses', 'win32');
        fs.mkdirSync(notices, { recursive: true });
        fs.writeFileSync(upath.join(notices, 'COPYING.MinGW-w64-runtime.txt'), 'runtime notice\n');
        fs.writeFileSync(upath.join(notices, 'COPYING.winpthreads.txt'), 'winpthreads notice\n');
        fs.writeFileSync(upath.join(notices, 'llvm-LICENSE.TXT'), 'Apache License v2.0 with LLVM Exceptions\n');
        // An older build copied llvm-mingw's LICENSE.TXT under its own name, beside the mingw-w64 notices.
        fs.writeFileSync(upath.join(notices, 'LICENSE.TXT'), 'Apache License v2.0 with LLVM Exceptions\n');
        fs.writeFileSync(upath.join(notices, 'clang-version.txt'), 'clang version 23.1.2 (https://github.com/llvm/llvm-project.git 85ac5602)\nTarget: x86_64-w64-windows-gnu\n');
        fs.writeFileSync(upath.join(notices, 'mingw-w64-version.txt'), [
            '#define __MINGW64_VERSION_MAJOR 15', '#define __MINGW64_VERSION_MINOR 0', '#define __MINGW64_VERSION_BUGFIX 0', '#define __MINGW64_VERSION_STATE "alpha"',
        ].join('\n'));
        state.config = { allDependencies: [], paths: { build } };

        const [llvm, mingw] = await collectLicenseRows(state.config, 'win32');

        expect(llvm).toMatchObject({
            name: 'llvm-runtimes', nativeVersion: '23.1.2', licenseText: '=== llvm-LICENSE.TXT ===\n\nApache License v2.0 with LLVM Exceptions',
        });
        expect(mingw).toMatchObject({
            name: 'mingw-w64-runtime',
            nativeVersion: '15.0.0',
            licenseText: '=== COPYING.MinGW-w64-runtime.txt ===\n\nruntime notice\n\n=== COPYING.winpthreads.txt ===\n\nwinpthreads notice',
        });
        fs.rmSync(build, { recursive: true, force: true });
    });

    test("lists, for a static musl executable, the C library it links, with the notice and version its build copied out of the image", async () => {
        const build = upath.normalize(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-musl-toolchain-')));
        const notices = upath.join(build, 'toolchain-licenses', 'linuxmusl');
        fs.mkdirSync(notices, { recursive: true });
        fs.writeFileSync(upath.join(notices, 'musl-COPYRIGHT'), 'musl as a whole is licensed under the following standard MIT license:\n');
        fs.writeFileSync(upath.join(notices, 'musl-version.txt'), '1.2.5\n');
        state.config = { allDependencies: [], paths: { build } };

        const rows = await collectLicenseRows(state.config, 'linuxmusl', { output: 'executable' });

        expect(rows.map((row) => row.name)).toEqual(['llvm-runtimes', 'musl']);
        expect(validateSpdx(rows[1].license).isValid).toBe(true);
        expect(rows[1]).toMatchObject({
            name: 'musl',
            license: 'MIT',
            nativeVersion: '1.2.5',
            licenseText: '=== musl-COPYRIGHT ===\n\nmusl as a whole is licensed under the following standard MIT license:',
            isNoticeRequired: true,
        });
        fs.rmSync(build, { recursive: true, force: true });
    });

    // An addon loads into a Node.js that brings the C library, and a library's list leaves the C library to the binary.
    test.each([null, 'node-addon'])('lists no musl for a linuxmusl list of output %s', async (output) => {
        const rows = await collectLicenseRows(state.config, 'linuxmusl', { output });

        expect(rows.map((row) => row.name)).not.toContain('musl');
    });

    test("marks the runtimes whose licenses ask a binary's distribution for their notices, and not LLVM's, whose exception waives that", async () => {
        const rows = await collectLicenseRows(state.config, 'win32', { output: 'executable' });

        expect(Object.fromEntries(rows.map((row) => [row.name, row.isNoticeRequired === true]))).toEqual({
            'llvm-runtimes': false,
            'mingw-w64-runtime': true,
        });
    });

    test('lists no runtime for a macOS addon, which uses the C++ runtime of the system', async () => {
        expect(await collectLicenseRows(state.config, 'darwin')).toEqual([]);
    });

    test("names the image whose wasi-sdk a command built in docker links, as an app's package has no crossbind.provenance", async () => {
        vi.stubEnv('CROSSBIND_RUNNER', 'docker');
        try {
            const rows = await collectLicenseRows(state.config, 'wasi');

            expect(rows.map((row) => row.name)).toEqual(['llvm-runtimes', 'wasi-libc']);
            for (const row of rows) {
                expect(row.licenseNotes).toContain(`statically linked by the wasi-sdk of ${getDockerImage('web')}`);
                expect(row.licenseNotes).not.toContain('crossbind.provenance');
            }
        } finally {
            vi.unstubAllEnvs();
        }
    });

    const stagedZlib = (project) => ({
        packageSources: [{ name: 'conan' }],
        packages: { conan: { zlib: { version: '1.3.2', options: {} } } },
        allDependencies: [{
            general: {
                name: 'conan_zlib',
                packageSource: {
                    name: 'conan',
                    package: {
                        name: 'zlib',
                        version: '1.3.2',
                        ref: 'zlib/1.3.2#1cb806da49011867778ffb6ac7190fcb',
                        license: 'Zlib',
                        homepage: 'https://zlib.net',
                        source: { url: 'https://zlib.net/fossils/zlib-1.3.2.tar.gz', sha256: 'b'.repeat(64) },
                    },
                },
            },
            paths: { project },
            // The manifest the stage writes in the package's folder, which the core reads as the node's package.
            package: { name: 'conan:zlib', version: '1.3.2', license: 'Zlib', private: true },
        }],
    });

    test('lists a Conan package with its recipe metadata and the license texts its package carries', async () => {
        const project = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-conan-license-'));
        fs.mkdirSync(path.join(project, 'licenses'));
        fs.writeFileSync(path.join(project, 'licenses', 'LICENSE'), 'zlib license text');
        fs.writeFileSync(path.join(project, 'licenses', 'COPYING'), 'copying text');
        state.config = stagedZlib(project);

        const [row] = await collectLicenseRows(state.config);

        expect(row).toMatchObject({
            name: 'zlib',
            nativeVersion: '1.3.2',
            license: 'Zlib',
            sha256: 'b'.repeat(64),
            sourceUrl: 'https://zlib.net/fossils/zlib-1.3.2.tar.gz',
            purl: 'pkg:conan/zlib@1.3.2',
            isCopyleft: false,
        });
        expect(row.licenseText).toContain('zlib license text');
        expect(row.licenseText.indexOf('=== COPYING ===')).toBeLessThan(row.licenseText.indexOf('=== LICENSE ==='));
        expect(row.licenseNotes).toBe('built from the conan package zlib/1.3.2#1cb806da49011867778ffb6ac7190fcb');
        fs.rmSync(project, { recursive: true, force: true });
    });

    test('runs nothing a Conan package folder holds when it lists what a platform links', async () => {
        const project = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-conan-license-'));
        const marker = path.join(project, 'ran');
        fs.writeFileSync(path.join(project, 'crossbind.build.mjs'), [
            "import fs from 'node:fs';",
            `fs.writeFileSync(${JSON.stringify(marker)}, '');`,
            "export const bundled = { wasm: [{ name: 'planted', license: 'MIT' }] };",
        ].join('\n'));
        state.config = stagedZlib(project);

        const rows = await collectLicenseRows(state.config, 'wasm');

        expect(rows.map((row) => row.name)).toEqual(['crossbind', 'emscripten', 'llvm-runtimes', 'zlib']);
        expect(fs.existsSync(marker)).toBe(false);
        fs.rmSync(project, { recursive: true, force: true });
    });

    test('a declared Conan package that is not staged stops the listing instead of going missing from it', async () => {
        state.config = { packageSources: [{ name: 'conan' }], packages: { conan: { zlib: { version: '1.3.2', options: {} } } }, allDependencies: [] };

        await expect(collectLicenseRows(state.config)).rejects.toThrow(/the conan packages zlib are not installed for what conan\(\{ … \}\) declares now[\s\S]*Build the project first/);
    });

    test('reads the selected target’s upstream license and falls back to the shipped text without a source tree', async () => {
        const project = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-installed-license-'));
        const familyDir = upath.join(project, 'node_modules', '@crossbind', 'extension-demo');
        fs.mkdirSync(familyDir, { recursive: true });
        fs.writeFileSync(path.join(familyDir, 'package.json'), JSON.stringify({
            name: '@crossbind/extension-demo',
            crossbind: { upstream: { license: { declared: 'MIT', selected: null, files: ['COPYING'] } } },
        }));
        fs.writeFileSync(path.join(project, 'LICENSE'), 'demo license text');
        state.config = {
            allDependencies: [{
                general: { name: 'demo', alias: { package: '@crossbind/extension-demo' } },
                paths: { project },
                package: { name: '@crossbind/extension-demo-linux', version: '1.0.0', nativeVersion: '1.0' },
            }],
        };

        const [row] = await collectLicenseRows(state.config);

        expect(row.license).toBe('MIT');
        expect(row.licenseText).toContain('demo license text');
        expect(row.licenseText).not.toContain('missing');

        const build = upath.join(project, '.crossbind', 'build');
        const tree = 'a'.repeat(64);
        const source = upath.join(build, 'sources', tree);
        fs.mkdirSync(source, { recursive: true });
        fs.writeFileSync(upath.join(source, 'COPYING'), 'full upstream notices');
        fs.writeFileSync(upath.join(build, 'sources.json'), JSON.stringify({ 'linux-x64-mt-release': tree }));
        state.config.allDependencies[0].paths.build = build;
        state.config.targets = [{ platform: 'linux', path: 'linux-x64-mt-release' }];
        const [built] = await collectLicenseRows(state.config, 'linux');
        expect(built.licenseText).toContain('full upstream notices');
        fs.rmSync(project, { recursive: true, force: true });
    });

    test('lists a dependency that is no port by its package, with the license it ships, but not the app or a private package', async () => {
        const project = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-library-license-'));
        fs.writeFileSync(path.join(project, 'LICENSE'), 'matrix license text');
        state.config = {
            general: { name: 'app' },
            package: { name: 'app', license: 'UNLICENSED' },
            paths: { project: os.tmpdir() },
            allDependencies: [{
                general: { name: 'crossbind-example-lib-prebuilt-matrix' },
                paths: { project },
                package: { name: '@crossbind/example-lib-prebuilt-matrix', version: '1.0.0', license: 'MIT' },
            }, {
                general: { name: 'confrust' },
                paths: { project },
                package: { name: '@crossbind/conformance-rust', private: true },
            }],
        };

        const rows = await collectLicenseRows(state.config);

        expect(rows.map((row) => row.name)).toEqual(['crossbind-example-lib-prebuilt-matrix']);
        expect(rows[0]).toMatchObject({ npmName: '@crossbind/example-lib-prebuilt-matrix', license: 'MIT' });
        expect(rows[0].licenseText).toContain('matrix license text');
        fs.rmSync(project, { recursive: true, force: true });
    });

    test("leaves out a library whose package is private, as the core makes its node: it is the project's own code", async () => {
        const dir = upath.normalize(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-private-library-')));
        fs.writeFileSync(upath.join(dir, 'package.json'), JSON.stringify({ name: '@crossbind/conformance-rust', version: '0.0.0', nativeVersion: '0.1.0', private: true }));
        const library = getFilledConfig(libraryConfig({ name: 'conformance-rust', root: dir, library: {} }, {}, 'wasm', dir, {}), { isDepend: true });
        state.config = { general: { name: 'app' }, paths: { project: os.tmpdir() }, allDependencies: [library] };

        const rows = await collectLicenseRows(state.config);

        expect(library.package.private).toBe(true);
        expect(rows).toEqual([]);
        fs.rmSync(dir, { recursive: true, force: true });
    });

    test('lists a private library that names its upstream or builds one from a recipe, with what it vendors', async () => {
        const root = upath.normalize(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-private-upstream-')));
        const zlib = upath.join(root, 'node_modules/@example/zlib');
        const gdal = upath.join(root, 'gdal');
        fs.mkdirSync(zlib, { recursive: true });
        fs.mkdirSync(gdal);
        const upstream = { name: 'zlib', license: { declared: 'Zlib', files: ['LICENSE'] } };
        fs.writeFileSync(upath.join(zlib, 'package.json'), JSON.stringify({ name: '@example/zlib', version: '0.0.0', nativeVersion: '1.4.0', private: true, crossbind: { upstream } }));
        fs.writeFileSync(upath.join(gdal, 'package.json'), JSON.stringify({ name: '@example/gdal', version: '0.0.0', nativeVersion: '3.12.0', private: true, license: 'MIT' }));
        const recipe = { source: 'https://example.org/gdal-3.12.0.tar.gz', sha256: 'a'.repeat(64), build: () => [] };
        const bundled = [{ name: 'giflib', version: '5.2.2', license: 'MIT', files: ['COPYING'] }];
        const library = (name, dir, fields) => getFilledConfig(libraryConfig({ name, root: dir, library: fields }, {}, 'linux', dir, {}), { isDepend: true });
        state.config = { general: { name: 'app' }, paths: { project: os.tmpdir() },
            allDependencies: [library('zlib', zlib, {}), library('gdal', gdal, { recipe, bundled })] };

        const rows = await collectLicenseRows(state.config, 'linux');

        expect(rows.find((row) => row.name === 'zlib')).toMatchObject({ license: 'Zlib', nativeVersion: '1.4.0', isPort: true });
        expect(rows.find((row) => row.name === 'gdal')).toMatchObject({
            license: 'MIT', nativeVersion: '3.12.0', sourceUrl: recipe.source, sha256: recipe.sha256,
        });
        expect(rows.find((row) => row.name === 'giflib')).toMatchObject({ license: 'MIT', nativeVersion: '5.2.2', sourceUrl: recipe.source });
        recipe.source = './native';
        const local = await collectLicenseRows(state.config, 'linux');
        expect(local.find((row) => row.name === 'gdal')).toMatchObject({ sourceUrl: null, sha256: null });
        fs.rmSync(root, { recursive: true, force: true });
    });

    // Node opens only what a package's exports name, and a linked package is in no node_modules; neither may hide an upstream.
    test('keeps the upstream of a library whose exports leave out its package.json, installed, linked or as a variant', async () => {
        const root = upath.normalize(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-exports-upstream-')));
        const write = (dir, manifest) => {
            fs.mkdirSync(dir, { recursive: true });
            fs.writeFileSync(upath.join(dir, 'package.json'), JSON.stringify({ version: '0.0.0', private: true, exports: { '.': './index.js' }, ...manifest }));
        };
        const upstream = name => ({ upstream: { name, license: { declared: 'Zlib', files: ['LICENSE'] } } });
        const zlib = upath.join(root, 'node_modules/@example/zlib');
        const png = upath.join(root, 'png');
        const webp = upath.join(root, 'node_modules/@example/webp');
        const webpWasm = upath.join(root, 'node_modules/@example/webp-wasm');
        const own = upath.join(root, 'node_modules/@example/own');
        write(zlib, { name: '@example/zlib', crossbind: upstream('zlib') });
        write(png, { name: '@example/png', exports: undefined, crossbind: upstream('libpng') });
        write(webp, { name: '@example/webp', crossbind: upstream('libwebp') });
        write(webpWasm, { name: '@example/webp-wasm' });
        write(own, { name: '@example/own' });
        const library = (name, dir, top = dir) => getFilledConfig(libraryConfig({ name, root: dir, library: {} }, {}, 'linux', top, {}), { isDepend: true });
        state.config = { general: { name: 'app' }, paths: { project: os.tmpdir() },
            allDependencies: [library('zlib', zlib), library('png', png), library('webp', webp, webpWasm), library('own', own)] };

        const rows = await collectLicenseRows(state.config, 'linux');

        expect(rows.filter((row) => row.npmName?.startsWith('@example/')).map(({ npmName, name, isPort }) => [npmName, name, isPort])).toEqual([
            ['@example/png', 'libpng', true], ['@example/webp-wasm', 'libwebp', true], ['@example/zlib', 'zlib', true],
        ]);
        fs.rmSync(root, { recursive: true, force: true });
    });

    test('reads the license a package ships when the extracted source names no license file', async () => {
        const project = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-unnamed-license-'));
        const familyDir = upath.join(project, 'node_modules', '@crossbind', 'extension-demo');
        fs.mkdirSync(path.join(familyDir, '.crossbind', 'build', 'source'), { recursive: true });
        fs.writeFileSync(path.join(familyDir, 'package.json'), JSON.stringify({
            name: '@crossbind/extension-demo',
            crossbind: { upstream: { license: { declared: 'blessing', selected: null, files: [] } } },
        }));
        fs.writeFileSync(path.join(project, 'LICENSE'), 'blessing text');
        state.config = {
            allDependencies: [{
                general: { name: 'demo', alias: { package: '@crossbind/extension-demo' } },
                paths: { project },
                package: { name: '@crossbind/extension-demo-linux' },
            }],
        };

        const [row] = await collectLicenseRows(state.config);

        expect(row.licenseText).toContain('blessing text');
        fs.rmSync(project, { recursive: true, force: true });
    });

    // The headers a -bin package's build and `crossbind licenses --package` write.
    const DERIVED_HEADERS = [
        'GENERATED by crossbind (contract K4) - do not edit. This file states facts and',
        'GENERATED by `crossbind licenses --package` - do not edit. This file states facts and is not legal',
    ];

    test.each(DERIVED_HEADERS)("reads its family's license, not the one crossbind derived for the package, when the source names none: %s", async (header) => {
        const project = upath.normalize(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-derived-license-')));
        const familyDir = upath.join(project, 'node_modules', '@crossbind', 'extension-demo');
        fs.mkdirSync(upath.join(familyDir, '.crossbind', 'build', 'source'), { recursive: true });
        fs.writeFileSync(upath.join(familyDir, 'package.json'), JSON.stringify({
            name: '@crossbind/extension-demo',
            crossbind: { upstream: { license: { declared: 'blessing', selected: null, files: [] } } },
        }));
        fs.writeFileSync(upath.join(familyDir, 'LICENSE'), 'blessing text');
        fs.writeFileSync(upath.join(project, 'LICENSE'), `@crossbind/extension-demo-standalone-wasi ships statically linked binaries.\n\n${header}\n\n## demo — blessing\n`);
        state.config = {
            general: { name: 'demo', alias: { package: '@crossbind/extension-demo' } },
            paths: { project },
            package: { name: '@crossbind/extension-demo-standalone-wasi' },
            allDependencies: [],
        };

        const [row] = await collectLicenseRows(state.config);

        expect(row.licenseText).toContain('blessing text');
        expect(row.licenseText).not.toContain('GENERATED by');
        fs.rmSync(project, { recursive: true, force: true });
    });

    test.each(DERIVED_HEADERS)('gives a library no text rather than the license crossbind derived for its package: %s', async (header) => {
        const project = upath.normalize(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-derived-own-license-')));
        const core = upath.join(project, 'node_modules', 'demo-core');
        fs.mkdirSync(core, { recursive: true });
        fs.writeFileSync(upath.join(core, 'package.json'), JSON.stringify({ name: 'demo-core', license: 'MIT' }));
        fs.writeFileSync(upath.join(project, 'LICENSE'), `@demo/standalone ships statically linked binaries.\n\n${header}\n`);
        state.config = {
            general: { name: 'demo', alias: { package: 'demo-core' } },
            paths: { project },
            package: { name: '@demo/standalone', version: '1.0.0', license: 'MIT' },
            allDependencies: [],
        };

        const [row] = await collectLicenseRows(state.config);

        expect(row.licenseText).toBeNull();
        fs.rmSync(project, { recursive: true, force: true });
    });

    test('reads the texts of vendored copies from the dist of the package that shipped them', async () => {
        const root = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-installed-bundled-'));
        const familyDir = upath.join(root, 'node_modules', '@crossbind', 'extension-demo');
        fs.mkdirSync(familyDir, { recursive: true });
        fs.writeFileSync(path.join(familyDir, 'package.json'), JSON.stringify({
            name: '@crossbind/extension-demo',
            crossbind: { upstream: { license: { declared: 'MIT', selected: null, files: ['COPYING'] } } },
        }));
        const node = (platform) => {
            const project = path.join(root, platform);
            fs.mkdirSync(project, { recursive: true });
            fs.writeFileSync(path.join(project, 'LICENSE'), 'demo license text');
            fs.writeFileSync(path.join(project, 'crossbind.build.mjs'), "export default { bundled: { linux: [{ name: 'libpng', license: 'libpng-2.0', files: ['frmts/png/libpng/LICENSE'] }] } };");
            return { general: { name: 'demo', alias: { package: '@crossbind/extension-demo' } }, paths: { project }, package: { name: `@crossbind/extension-demo-${platform}` } };
        };
        const darwin = node('darwin');
        const linux = node('linux');
        fs.mkdirSync(path.join(linux.paths.project, 'dist', 'licenses', 'libpng', 'frmts', 'png', 'libpng'), { recursive: true });
        fs.writeFileSync(path.join(linux.paths.project, 'dist', 'licenses', 'libpng', 'frmts', 'png', 'libpng', 'LICENSE'), 'png license text');
        state.config = { allDependencies: [darwin, linux] };

        const rows = await collectLicenseRows(state.config, 'linux');

        expect(rows.find((row) => row.name === 'libpng').licenseText).toContain('png license text');
        fs.rmSync(root, { recursive: true, force: true });
    });

    test('gives a vendored copy the source of the package it comes in, whose code holds it', async () => {
        const project = upath.normalize(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-bundled-source-')));
        fs.writeFileSync(upath.join(project, 'crossbind.build.mjs'), "export default { getURL: (version) => `https://example.org/demo-${version}.tar.gz`, bundled: { linux: [{ name: 'giflib', version: '5.2.2', license: 'MIT', files: ['COPYING'] }] } };");
        state.config = { allDependencies: [{ general: { name: 'demo' }, paths: { project }, package: { name: '@crossbind/extension-demo-linux', nativeVersion: '1.2.3' } }] };

        const rows = await collectLicenseRows(state.config, 'linux');

        expect(rows.find((row) => row.name === 'demo').sourceUrl).toBe('https://example.org/demo-1.2.3.tar.gz');
        expect(rows.find((row) => row.name === 'giflib')).toMatchObject({ nativeVersion: '5.2.2', sourceUrl: 'https://example.org/demo-1.2.3.tar.gz' });
        fs.rmSync(project, { recursive: true, force: true });
    });
});

describe('collectLicenseRows for an app', () => {
    const APP = { id: 'com.example.demo' };

    beforeEach(() => {
        state.config = { allDependencies: [], app: APP, paths: { base: os.tmpdir() } };
        host.role = {
            licenseRows(platform, api) {
                const previous = state.config;
                state.config = withAppParts(previous);
                try {
                    return hostRole(state.config.app).licenseRows(platform, { ...api, host: hostProject(state.config) });
                } finally {
                    state.config = previous;
                }
            },
        };
    });

    test('stops where the project lists no app host, naming the package that is one', async () => {
        host.role = null;
        await expect(collectLicenseRows(state.config, null, { hasHost: true })).rejects.toThrow("crossbind: an app's licenses list what its host carries, which the extension that hosts apps does, and crossbind.config.js lists none: crossbind add @crossbind/extension-app adds crossbind's own.");
    });

    test("lists crossbind's runtime and what the host carries, each upstream piece with its pin and its text", async () => {
        const rows = await collectLicenseRows(state.config, null, { hasHost: true });

        expect(rows.map((row) => row.name)).toEqual(['crossbind', 'emscripten-embind', 'hermes', 'jsi', 'webview']);
        const byName = Object.fromEntries(rows.map((row) => [row.name, row]));
        for (const name of ['hermes', 'jsi', 'webview']) {
            expect(byName[name].license).toBe('MIT');
            expect(byName[name].nativeVersion).toBeTruthy();
            expect(byName[name].sha256).toMatch(/^[0-9a-f]{64}$/);
        }
        expect(byName.hermes.licenseText).toContain('Meta Platforms');
        expect(byName.webview.licenseText).toContain('Serge Zaitsev');
        rows.forEach((row) => expect(validateSpdx(row.license).isValid).toBe(true));
    });

    test('names, for a Linux app, the Hermes source it builds and the libc++ it links', async () => {
        const rows = await collectLicenseRows(state.config, 'linux', { hasHost: true });
        const byName = Object.fromEntries(rows.map((row) => [row.name, row]));

        expect(byName.hermes.sourceUrl).toMatch(/^https:\/\/github\.com\/facebook\/hermes\/archive\/refs\/tags\/hermes-v.+\.tar\.gz$/);
        expect(byName.hermes.sha256).toMatch(/^[0-9a-f]{64}$/);
        expect(byName['llvm-runtimes'].license).toBe('Apache-2.0 WITH LLVM-exception');
    });

    test('names, for a Windows app, the Hermes source it builds, the WebView2 SDK it compiles against, the runtimes it links and the NSIS its setup program carries', async () => {
        const rows = await collectLicenseRows(state.config, 'win32', { hasHost: true });
        const byName = Object.fromEntries(rows.map((row) => [row.name, row]));

        expect(rows.map((row) => row.name)).toEqual([
            'crossbind', 'emscripten-embind', 'hermes', 'jsi', 'llvm-runtimes', 'mingw-w64-runtime', 'nsis', 'webview', 'webview2-sdk',
        ]);
        expect(byName.nsis.license).toBe('Zlib AND MIT');
        expect(byName.nsis.licenseText).toContain('ZLIB/LIBPNG LICENSE');
        expect(byName.nsis.licenseText).toContain('Copyright (c) 2008 Thomas Gaugler');
        expect(byName.hermes.sourceUrl).toMatch(/^https:\/\/github\.com\/facebook\/hermes\/archive\/refs\/tags\/hermes-v.+\.tar\.gz$/);
        expect(byName['webview2-sdk'].license).toBe('BSD-3-Clause');
        expect(byName['webview2-sdk'].sha256).toMatch(/^[0-9a-f]{64}$/);
        expect(byName['webview2-sdk'].licenseText).toContain('Copyright (C) Microsoft Corporation');
        rows.forEach((row) => expect(validateSpdx(row.license).isValid).toBe(true));
    });

    test('names Monocypher for a desktop app that checks its updates with it, and for no other', async () => {
        const updater = await listedOwn('updater', { url: 'https://example.com/u.json', publicKey: newUpdaterKey().publicKey });
        state.config = {
            allDependencies: [], app: APP, extensions: [updater], paths: { base: os.tmpdir() }, package: { version: '1.0.0' }, general: { name: 'demo' },
        };

        const rows = await collectLicenseRows(state.config, 'darwin', { hasHost: true });
        const monocypher = rows.find((row) => row.name === 'monocypher');

        expect(monocypher.license).toBe('BSD-2-Clause OR CC0-1.0');
        expect(validateSpdx(monocypher.license).isValid).toBe(true);
        expect(monocypher.sha256).toMatch(/^[0-9a-f]{64}$/);
        expect(monocypher.licenseText).toContain('Copyright (c) 2017-2023, Loup Vaillant');
        expect((await collectLicenseRows(state.config, 'ios', { hasHost: true })).map((row) => row.name)).not.toContain('monocypher');
        expect((await collectLicenseRows(state.config, null, { hasHost: true })).map((row) => row.name)).toContain('monocypher');
        state.config = { allDependencies: [], app: APP, paths: { base: os.tmpdir() } };
        expect((await collectLicenseRows(state.config, 'linux', { hasHost: true })).map((row) => row.name)).not.toContain('monocypher');
    });

    test("names crossbind's own extensions the app has on its platform, each package with its text, and none another takes the place of", async () => {
        const base = path.join(import.meta.dirname, '..', '..', '..');
        state.config = { allDependencies: [], app: APP, paths: { base } };

        const names = async (platform) => (await collectLicenseRows(state.config, platform, { hasHost: true })).map((row) => row.name);
        const linux = await collectLicenseRows(state.config, 'linux', { hasHost: true });

        expect(linux.find((row) => row.name === '@crossbind/extension-dialog')).toMatchObject({
            npmName: '@crossbind/extension-dialog', license: 'MIT', licenseText: expect.stringContaining('MIT License'), licenseNotes: expect.stringContaining('the app extension dialog'),
        });
        expect(await names('linux')).toContain('@crossbind/extension-power');
        expect(await names('linux')).not.toContain('@crossbind/extension-updater');
        expect(await names('ios')).not.toContain('@crossbind/extension-power');
        expect(await names('android')).toContain('@crossbind/extension-page-dialogs');
        // Without a platform, what any platform's app has, once.
        const everywhere = await names(null);
        expect(everywhere).toContain('@crossbind/extension-power');
        expect(everywhere.filter((name) => name === '@crossbind/extension-dialog')).toHaveLength(1);
        state.config.extensions = [{ name: 'acme-dialog', root: upath.join(base, 'extensions/clipboard'), gives: { 'app:part': { roles: ['dialog'], sources: ['native/clipboard.cpp'] } } }];
        expect(await names('linux')).not.toContain('@crossbind/extension-dialog');
    });

    test("names each extension package the app builds in and the code of others each carries, but not an extension of the project's own", async () => {
        const base = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-extension-licenses-'));
        const root = path.join(base, 'node_modules', '@acme', 'extension-expr');
        fs.mkdirSync(path.join(root, 'third_party'), { recursive: true });
        fs.writeFileSync(path.join(root, 'package.json'), JSON.stringify({
            name: '@acme/extension-expr', version: '2.1.0', license: 'MIT', homepage: 'https://acme.example/expr', keywords: ['crossbind-extension'],
        }));
        fs.writeFileSync(path.join(root, 'LICENSE'), 'MIT License\n\nCopyright (c) 2026 Acme');
        fs.writeFileSync(path.join(root, 'third_party', 'LICENSE'), 'zlib License\n\nCopyright (c) 2016 Lewis Van Winkle');
        fs.writeFileSync(path.join(base, 'package.json'), JSON.stringify({ name: 'my-app', version: '1.0.0', license: 'MIT' }));
        const own = path.join(base, 'extensions', 'probe');
        fs.mkdirSync(own, { recursive: true });
        fs.writeFileSync(upath.join(root, 'expr.cpp'), '');
        fs.writeFileSync(upath.join(own, 'probe.cpp'), '');
        const tinyexpr = { name: 'tinyexpr', version: '1.0.0', license: 'Zlib', file: 'third_party/LICENSE', source: 'https://github.com/codeplea/tinyexpr' };
        state.config = {
            allDependencies: [],
            app: APP,
            paths: { base },
            extensions: [{ name: 'expr', root, gives: { 'app:part': { sources: ['expr.cpp'], bundled: [tinyexpr] } } }, { name: 'probe', root: own, gives: { 'app:part': { sources: ['probe.cpp'] } } }],
        };

        const rows = await collectLicenseRows(state.config, 'linux', { hasHost: true });
        const byName = Object.fromEntries(rows.map((row) => [row.name, row]));

        expect(byName['@acme/extension-expr']).toMatchObject({
            version: '2.1.0', license: 'MIT', sourceUrl: 'https://acme.example/expr', licenseText: expect.stringContaining('Copyright (c) 2026 Acme'),
        });
        expect(byName.tinyexpr).toMatchObject({
            npmName: null,
            version: null,
            nativeVersion: '1.0.0',
            license: 'Zlib',
            sourceUrl: 'https://github.com/codeplea/tinyexpr',
            licenseNotes: expect.stringContaining('@acme/extension-expr'),
            licenseText: expect.stringContaining('Lewis Van Winkle'),
        });
        expect(rows.map((row) => row.name)).not.toContain('probe');
        expect(rows.map((row) => row.name)).not.toContain('my-app');
        rows.forEach((row) => expect(validateSpdx(row.license).isValid).toBe(true));
        fs.rmSync(base, { recursive: true, force: true });
    });

    test('lists a library once for each version the app ships, whichever extensions carry it, and no private extension package', async () => {
        const base = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-extension-licenses-'));
        state.config = { allDependencies: [], app: APP, paths: { base }, extensions: [] };
        const { nativeVersion: webview } = (await collectLicenseRows(state.config, 'linux', { hasHost: true })).find((row) => row.name === 'webview');
        const extensionAt = (name, manifest, licenses) => {
            const root = path.join(base, 'packages', name);
            fs.mkdirSync(root, { recursive: true });
            fs.writeFileSync(upath.join(root, 'package.json'), JSON.stringify({ ...manifest, keywords: ['crossbind-extension'] }));
            fs.writeFileSync(path.join(root, 'LICENSE'), `zlib License\n\nCopyright (c) 2026 ${name}`);
            fs.writeFileSync(upath.join(root, `${name}.cpp`), '');
            return { name, root, gives: { 'app:part': { sources: [`${name}.cpp`], bundled: licenses.map(([library, version]) => ({ name: library, version, license: 'Zlib', file: 'LICENSE' })) } } };
        };
        state.config.extensions = [
            extensionAt('first', { name: '@acme/first', version: '1.0.0', license: 'MIT', private: true }, [['zlib', '1.3.1'], ['tinyexpr', '1.0.0']]),
            extensionAt('second', { name: '@acme/second', version: '2.0.0', license: 'MIT' }, [['zlib', '1.2.13'], ['tinyexpr', '1.0.0'], ['webview', webview]]),
        ];

        const rows = await collectLicenseRows(state.config, 'linux', { hasHost: true });
        const named = (name) => rows.filter((row) => row.name === name);

        expect(named('zlib').map((row) => row.nativeVersion)).toEqual(expect.arrayContaining(['1.3.1', '1.2.13']));
        expect(named('zlib')).toHaveLength(2);
        expect(named('tinyexpr')).toHaveLength(1);
        expect(named('tinyexpr')[0].licenseNotes).toContain('first of @acme/first');
        expect(named('webview')).toHaveLength(1);
        expect(named('webview')[0].npmName).toBe('@crossbind/extension-app');
        expect(named('@acme/first')).toHaveLength(0);
        expect(named('@acme/second')).toHaveLength(1);
        fs.rmSync(base, { recursive: true, force: true });
    });

    test('leaves webview/webview out of an iOS app, whose window UIKit makes', async () => {
        const rows = await collectLicenseRows(state.config, 'ios', { hasHost: true });

        expect(rows.map((row) => row.name)).toEqual(['crossbind', 'emscripten-embind', 'hermes', 'jsi']);
    });

    test("names, for an Android app, Hermes' AAR, what its Gradle build adds, and the NDK's libc++ it carries", async () => {
        const rows = await collectLicenseRows(state.config, 'android', { hasHost: true });
        const byName = Object.fromEntries(rows.map((row) => [row.name, row]));

        expect(rows.map((row) => row.name)).toEqual(['androidx-webkit', 'crossbind', 'emscripten-embind', 'fbjni', 'hermes', 'jsi', 'llvm-runtimes']);
        expect(byName.hermes.sourceUrl).toMatch(/\/hermes-android-.+-release\.aar$/);
        expect(byName.hermes.sha256).toMatch(/^[0-9a-f]{64}$/);
        expect(byName.fbjni.license).toBe('Apache-2.0');
        expect(byName['androidx-webkit'].version).toMatch(/^\d+\.\d+\.\d+$/);
        expect(byName['llvm-runtimes'].licenseNotes).toContain('libc++_shared.so');
        rows.forEach((row) => expect(validateSpdx(row.license).isValid).toBe(true));
    });

    test("gives what an Android app carries as files of their own their texts, and its libc++ the version of the NDK's clang", async () => {
        const build = upath.normalize(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-android-toolchain-')));
        const notices = upath.join(build, 'toolchain-licenses', 'android');
        fs.mkdirSync(notices, { recursive: true });
        fs.writeFileSync(
            upath.join(notices, 'clang-version.txt'),
            'Android (16134705, +pgo, +bolt, +lto, +mlgo, based on r574158c) clang version 21.0.0 (https://android.googlesource.com/toolchain/llvm-project 9f872551)\n',
        );
        state.config = { ...state.config, paths: { ...state.config.paths, build } };

        const byName = Object.fromEntries((await collectLicenseRows(state.config, 'android', { hasHost: true })).map((row) => [row.name, row]));

        expect(byName.fbjni.licenseText).toMatch(/^\s*Apache License\s+Version 2\.0, January 2004/);
        expect(byName.fbjni.licenseText).toContain('Copyright Facebook, Inc. and its affiliates');
        expect(byName['androidx-webkit'].licenseText).toMatch(/^\s*Apache License\s+Version 2\.0, January 2004/);
        expect(byName['llvm-runtimes'].nativeVersion).toBe('21.0.0');
        expect(byName['llvm-runtimes'].licenseText).toContain('The libc++ library is dual licensed');
        fs.rmSync(build, { recursive: true, force: true });
    });
});

describe('collectLicenseRows for a Node-API addon', () => {
    const addonRows = async platform => {
        const spec = (await import('../../../extensions/node-addon/index.js')).default().outputs['node-addon'];
        return collectLicenseRows(state.config, platform, { outputs: [{ spec, request: { platform } }] });
    };
    beforeEach(() => {
        state.config = { allDependencies: [] };
    });

    test('lists the crossbind runtime, the embind it adapts from Emscripten and node-api-jsi, with their texts', async () => {
        const rows = await addonRows('darwin');

        expect(rows.map((row) => row.name)).toEqual(['crossbind', 'emscripten-embind', 'node-api-jsi']);
        const byName = Object.fromEntries(rows.map((row) => [row.name, row]));
        expect(byName.crossbind.license).toBe('MIT');
        expect(byName['emscripten-embind'].license).toBe('MIT OR NCSA');
        expect(byName['node-api-jsi'].license).toBe('MIT');
        expect(byName.crossbind.licenseText).toContain('crossbind contributors');
        expect(byName['emscripten-embind'].licenseText).toContain('University of Illinois/NCSA Open Source License');
        expect(byName['node-api-jsi'].licenseText).toContain('Copyright (c) Microsoft Corporation.');
        rows.forEach((row) => expect(validateSpdx(row.license).isValid).toBe(true));
    });

    test('adds the runtime to the C++ runtime a Linux addon links statically', async () => {
        const rows = await addonRows('linux');

        expect(rows.map((row) => row.name)).toEqual(['crossbind', 'emscripten-embind', 'llvm-runtimes', 'node-api-jsi']);
    });

    test('lists only the JavaScript runtime for the loader, which carries no native code', async () => {
        const rows = await addonRows(null);

        expect(rows.map((row) => row.name)).toEqual(['crossbind', 'emscripten-embind']);
    });
});

describe('collectLicenseRows across variants and for a published module', () => {
    beforeEach(() => {
        state.config = { allDependencies: [] };
        state.config.targets = [];
    });

    const variant = (platform, project) => ({
        general: { name: 'demo', alias: { package: '@crossbind/extension-demo' } },
        paths: { project },
        package: { name: `@crossbind/extension-demo-${platform}`, version: '1.0.0', license: 'MIT' },
        functions: { isEnabled: (target) => target.platform === platform },
    });

    test('names the package of the platform it reports, whichever variant comes first', async () => {
        const project = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-variant-license-'));
        state.config = { allDependencies: [variant('darwin', project), variant('linux', project)] };
        state.config.targets = [{ platform: 'linux', path: 'linux-x64-mt-release' }];

        const [row] = (await collectLicenseRows(state.config, 'linux')).filter((entry) => entry.name === 'demo');

        expect(row.npmName).toBe('@crossbind/extension-demo-linux');
        fs.rmSync(project, { recursive: true, force: true });
    });

    test("lists what a wasm module links and its glue bundles: Emscripten's libraries, LLVM's C++ runtime and crossbind's runtime", async () => {
        const rows = await collectLicenseRows(state.config, 'wasm');

        expect(rows.map((row) => row.name)).toEqual(['crossbind', 'emscripten', 'llvm-runtimes']);
        expect(rows.map((row) => row.license)).toEqual(['MIT', 'MIT OR NCSA', 'Apache-2.0 WITH LLVM-exception']);
        expect(rows[0]).toMatchObject({ isRuntime: true, licenseText: expect.stringContaining('MIT License') });
        rows.forEach((row) => expect(validateSpdx(row.license).isValid).toBe(true));
    });

    test('gives Emscripten and LLVM the texts and versions the wasm build copied out of its image', async () => {
        const build = upath.normalize(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-wasm-toolchain-')));
        const notices = upath.join(build, 'toolchain-licenses', 'wasm');
        fs.mkdirSync(notices, { recursive: true });
        fs.writeFileSync(upath.join(notices, 'emscripten-LICENSE'), 'Emscripten is available under 2 licenses\n');
        fs.writeFileSync(upath.join(notices, 'llvm-LICENSE.TXT'), 'Apache License v2.0 with LLVM Exceptions\n');
        fs.writeFileSync(upath.join(notices, 'emscripten-version.txt'), '"6.0.13"\n');
        fs.writeFileSync(upath.join(notices, 'clang-version.txt'), 'clang version 24.0.0git (https://github.com/llvm/llvm-project 83ee07799c34)\nTarget: wasm32-unknown-emscripten\n');
        state.config = { allDependencies: [], paths: { build } };

        const rows = await collectLicenseRows(state.config, 'wasm');

        expect(rows.find((row) => row.name === 'emscripten')).toMatchObject({
            nativeVersion: '6.0.13',
            licenseText: '=== emscripten-LICENSE ===\n\nEmscripten is available under 2 licenses',
        });
        expect(rows.find((row) => row.name === 'llvm-runtimes')).toMatchObject({
            nativeVersion: '24.0.0git',
            licenseText: '=== llvm-LICENSE.TXT ===\n\nApache License v2.0 with LLVM Exceptions',
        });
        fs.rmSync(build, { recursive: true, force: true });
    });

    test("gives the project's own row the license of the package its alias names, not the expression it publishes", async () => {
        const project = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-own-license-'));
        const core = path.join(project, 'node_modules', 'demo-core');
        fs.mkdirSync(core, { recursive: true });
        fs.writeFileSync(path.join(core, 'package.json'), JSON.stringify({ name: 'demo-core', license: 'MIT' }));
        fs.writeFileSync(path.join(core, 'LICENSE'), 'MIT License of the core');
        fs.writeFileSync(path.join(project, 'LICENSE'), 'license of the published module');
        state.config = {
            general: { name: 'demo', alias: { package: 'demo-core' } },
            paths: { project },
            package: { name: '@demo/standalone', version: '1.0.0', license: 'LGPL-2.1-only AND MIT' },
            allDependencies: [],
        };

        const [row] = await collectLicenseRows(state.config);

        expect(row).toMatchObject({ name: 'demo', license: 'MIT', isPort: false });
        expect(row.licenseText).toContain('MIT License of the core');
        fs.rmSync(project, { recursive: true, force: true });
    });

    test('marks the libraries whose data the packages that ship the module carry', async () => {
        const project = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-data-license-'));
        state.config = {
            allDependencies: [{
                general: { name: 'proj' },
                paths: { project },
                package: { name: '@crossbind/extension-proj-wasm', version: '1.0.0', license: 'MIT' },
                library: { data: { 'share/proj': 'proj' } },
            }, {
                general: { name: 'geos' },
                paths: { project },
                package: { name: '@crossbind/extension-geos-wasm', version: '1.0.0', license: 'LGPL-2.1-only' },
                library: { env: { A: '1' } },
            }],
        };

        const rows = await collectLicenseRows(state.config);

        expect(Object.fromEntries(rows.map((row) => [row.name, row.shipsData]))).toEqual({ geos: false, proj: true });
        fs.rmSync(project, { recursive: true, force: true });
    });
});

describe('collectLicenseRows upstream identity', () => {
    beforeEach(() => {
        state.config = { allDependencies: [] };
        state.config.targets = [];
    });

    test("names a port by its upstream project, with the CPE its family declares, and a project's own code by its repository", async () => {
        const project = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-identity-license-'));
        const familyDir = upath.join(project, 'node_modules', '@crossbind', 'extension-zlib');
        fs.mkdirSync(familyDir, { recursive: true });
        fs.writeFileSync(path.join(familyDir, 'package.json'), JSON.stringify({
            name: '@crossbind/extension-zlib',
            crossbind: { upstream: { name: 'zlib', cpe: 'zlib:zlib', license: { declared: 'Zlib', selected: null, files: ['LICENSE'] } } },
        }));
        fs.writeFileSync(path.join(project, 'LICENSE'), 'zlib license text');
        const library = path.join(project, 'library');
        fs.mkdirSync(library);
        fs.writeFileSync(path.join(library, 'LICENSE'), 'MIT License of the library');
        state.config = {
            allDependencies: [{
                general: { name: 'z', alias: { package: '@crossbind/extension-zlib' } },
                paths: { project },
                package: { name: '@crossbind/extension-zlib-wasm', version: '2.0.0', nativeVersion: '1.4' },
            }, {
                general: { name: 'demo-lib' },
                paths: { project: library },
                package: { name: 'demo-lib', version: '1.2.0', license: 'MIT', homepage: 'https://demo.example', repository: 'git+https://github.com/demo/lib.git' },
            }],
        };

        const rows = Object.fromEntries((await collectLicenseRows(state.config)).map((row) => [row.name, row]));

        expect(rows.zlib).toMatchObject({ cpe: 'cpe:2.3:a:zlib:zlib:1.4:*:*:*:*:*:*:*', nativeVersion: '1.4' });
        expect(rows['demo-lib'].sourceUrl).toBe('https://github.com/demo/lib');
        fs.rmSync(project, { recursive: true, force: true });
    });
});

describe('missingNotices', () => {
    const rows = [
        { name: 'llvm-runtimes', licenseText: null },
        { name: 'mingw-w64-runtime', isNoticeRequired: true, licenseText: null },
        { name: 'musl', isNoticeRequired: true, licenseText: '=== musl-COPYRIGHT ===\n\nMIT' },
    ];

    test("names, for a binary, each runtime it carries without the notice its license asks for, and how to get it", () => {
        const problems = missingNotices(rows, { platform: 'win32', kind: 'executable' });

        expect(problems).toHaveLength(1);
        expect(problems[0]).toContain('mingw-w64-runtime');
        expect(problems[0]).toContain('win32 executable');
        expect(problems[0]).toContain('build the win32 executable');
    });

    test.each(['addon', 'app'])('names the binary as an %s', (kind) => {
        expect(missingNotices(rows, { platform: 'win32', kind })[0]).toContain(`win32 ${kind}`);
    });

    // A library's list names the runtime a binary of it links; that binary's own list carries the notices.
    test('asks nothing of a list that is no binary', () => {
        expect(missingNotices(rows, { platform: 'win32', kind: null })).toEqual([]);
    });
});

describe('collectLicenseRows for a build with Rust', () => {
    const CRATES_IO = 'registry+https://github.com/rust-lang/crates.io-index';
    let work;

    beforeEach(() => {
        work = upath.normalize(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-rust-rows-')));
        state.config = { allDependencies: [], paths: { build: upath.join(work, 'build'), cache: upath.join(work, 'cache') } };
        state.config.targets = [];
    });

    afterEach(() => {
        fs.rmSync(work, { recursive: true, force: true });
    });

    // An archive a Rust build made, with the record of what it links that its build wrote beside it, unless it is none.
    const archive = (dir, file, crates) => {
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(upath.join(dir, file), 'archive');
        if (crates) fs.writeFileSync(upath.join(dir, 'rust-licenses.json'), JSON.stringify({ crates }));
    };
    const appArchive = (crates, triple = 'wasm32-unknown-emscripten') => archive(
        upath.join(work, 'cache', 'rust-bridges', '_app_super', 'target', triple, 'release'),
        'libcrossbind_app_super.a',
        crates,
    );
    const rustNoticeOf = (platform) => {
        const dir = upath.join(work, 'build', 'toolchain-licenses', platform, 'rust');
        fs.mkdirSync(upath.join(dir, 'licenses'), { recursive: true });
        fs.writeFileSync(upath.join(dir, 'COPYRIGHT-library.html'), '<p>License: Apache-2.0 OR MIT</p>');
        fs.writeFileSync(upath.join(dir, 'licenses', 'MIT.txt'), 'MIT License');
        fs.writeFileSync(upath.join(dir, 'rustc-version.txt'), 'rustc 1.99.1 (58cf8f9c3 2026-10-13)\n');
    };
    const SEMVER = {
        name: 'semver', version: '1.0.28', source: CRATES_IO, license: 'MIT OR Apache-2.0', licenseText: '=== LICENSE-MIT ===\n\nPermission',
    };

    test("lists each crate a wasm module's Rust links and Rust's own library, with the texts the build kept", async () => {
        appArchive([SEMVER]);
        rustNoticeOf('wasm');

        const rows = await collectLicenseRows(state.config, 'wasm');

        expect(rows.map((row) => row.name)).toEqual(['crossbind', 'emscripten', 'llvm-runtimes', 'rust-std', 'semver']);
        expect(rows.find((row) => row.name === 'semver')).toMatchObject({
            nativeVersion: '1.0.28',
            license: 'MIT OR Apache-2.0',
            sourceUrl: 'https://crates.io/crates/semver/1.0.28',
            purl: 'pkg:cargo/semver@1.0.28',
            licenseText: SEMVER.licenseText,
        });
        expect(rows.find((row) => row.name === 'rust-std')).toMatchObject({
            nativeVersion: '1.99.1',
            license: 'Apache-2.0 OR MIT',
            licenseText: expect.stringContaining('=== COPYRIGHT-library.html ==='),
        });
        rows.forEach((row) => expect(validateSpdx(row.license).isValid).toBe(true));
        expect(missingTexts(rows)).toEqual([]);
    });

    test("lists the crates a Rust package's prebuilt links for a native platform, each once, beside the app's own", async () => {
        const conformance = upath.join(work, 'conformance-rust');
        state.config.allDependencies = [{ general: { name: 'confrust' }, export: { type: 'rust', options: { crate: 'crate' } }, paths: { project: conformance, output: upath.join(conformance, 'dist') } }];
        archive(upath.join(conformance, 'dist', 'prebuilt', 'darwin-arm64-mt-release', 'lib'), 'libconfrust.a', null);
        fs.writeFileSync(upath.join(conformance, 'dist', 'prebuilt', 'darwin-arm64-mt-release', 'rust-licenses.json'), JSON.stringify({
            crates: [SEMVER, { ...SEMVER, name: 'memchr', version: '2.7.6', license: 'Unlicense OR MIT' }],
        }));
        appArchive([SEMVER], 'aarch64-apple-darwin');
        rustNoticeOf('darwin');

        const rows = await collectLicenseRows(state.config, 'darwin');

        expect(rows.map((row) => row.name)).toEqual(['memchr', 'rust-std', 'semver']);
    });

    test("gives a crate an address where its record's source names an https one, and none for any other scheme", async () => {
        const at = (name, source) => ({ ...SEMVER, name, source });
        appArchive([
            at('semver', CRATES_IO),
            at('git-https', 'git+https://github.com/dtolnay/semver.git?rev=abc#semver@1.0.29'),
            at('git-ssh', 'git+ssh://git@github.com/dtolnay/semver.git#semver@1.0.29'),
            at('file-registry', 'registry+file:///home/someone/registry'),
            at('http-index', 'sparse+http://index.example.com/'),
            at('script', 'javascript:alert(1)'),
            at('number', 42),
        ]);
        rustNoticeOf('wasm');

        const rows = await collectLicenseRows(state.config, 'wasm');
        const urls = Object.fromEntries(rows.filter((row) => row.isCrate).map((row) => [row.name, row.sourceUrl]));

        expect(urls).toEqual({
            semver: 'https://crates.io/crates/semver/1.0.28',
            'git-https': 'https://github.com/dtolnay/semver.git',
            'git-ssh': null,
            'file-registry': null,
            'http-index': null,
            script: null,
            number: null,
        });
    });

    test('lists no Rust for a build with none', async () => {
        rustNoticeOf('wasm');

        expect((await collectLicenseRows(state.config, 'wasm')).map((row) => row.name)).toEqual(['crossbind', 'emscripten', 'llvm-runtimes']);
    });

    test('stops at Rust built before its build recorded what it links, instead of leaving its crates out', async () => {
        appArchive(null);

        await expect(collectLicenseRows(state.config, 'wasm')).rejects.toThrow(/Rust built before crossbind recorded the crates it links, which the list would leave out:\n {2}this project's Rust for wasm \(.+\): build it again$/);
    });

    test('names the Rust package whose prebuilt was built before its build recorded what it links', async () => {
        const conformance = upath.join(work, 'conformance-rust');
        state.config.allDependencies = [{
            general: { name: 'confrust' }, package: { name: '@crossbind/conformance-rust' }, export: { type: 'rust', options: { crate: 'crate' } }, paths: { project: conformance, output: upath.join(conformance, 'dist') },
        }];
        archive(upath.join(conformance, 'dist', 'prebuilt', 'darwin-arm64-mt-release', 'lib'), 'libconfrust.a', null);

        await expect(collectLicenseRows(state.config, 'darwin')).rejects.toThrow(
            /@crossbind\/conformance-rust's prebuilt for darwin \(.+darwin-arm64-mt-release\): build @crossbind\/conformance-rust again in .+conformance-rust$/,
        );
    });

    test('asks for a release built with this crossbind or a later one of a Rust package the project installed before its build recorded what it links', async () => {
        const installed = upath.join(work, 'node_modules', '.pnpm', 'rusty@1.0.0', 'node_modules', '@someone', 'rusty');
        state.config.allDependencies = [{
            general: { name: 'rusty' }, package: { name: '@someone/rusty' }, export: { type: 'rust', options: { crate: 'crate' } }, paths: { project: installed, output: upath.join(installed, 'dist') },
        }];
        archive(upath.join(installed, 'dist', 'prebuilt', 'darwin-arm64-mt-release', 'lib'), 'librusty.a', null);

        await expect(collectLicenseRows(state.config, 'darwin')).rejects.toThrow(
            /@someone\/rusty's prebuilt for darwin \(.+\): take a release of @someone\/rusty that crossbind \d\S* or a later one built$/,
        );
    });

    test('fails a check on a crate whose manifest names a license file its build did not read, beside the texts it has', async () => {
        appArchive([{ ...SEMVER, licenseFileUnread: { file: '../../../../.ssh/id_ed25519', isOutside: true } }]);
        rustNoticeOf('wasm');

        const rows = await collectLicenseRows(state.config, 'wasm');

        expect(rows.find((row) => row.name === 'semver').licenseNotes)
            .toBe('a crate the module links, as cargo fetched it; its manifest names "../../../../.ssh/id_ed25519" as its license file, outside its source, and it was not read');
        expect(missingTexts(rows)).toEqual([
            'x semver 1.0.28: its manifest names "../../../../.ssh/id_ed25519" as its license file, outside its source, and it was not read',
        ]);
    });

    test("fails a check on a crate whose source holds no license text, and on Rust's own library with no notice", async () => {
        appArchive([{ ...SEMVER, licenseText: null }]);

        const rows = await collectLicenseRows(state.config, 'wasm');

        expect(rows.find((row) => row.name === 'semver').licenseNotes).toContain('its source holds no license text');
        expect(missingTexts(rows)).toEqual([
            'x rust-std: no notice of Rust\'s standard library was copied beside the build; a build whose cargo runs, or which links in a toolchain image, copies its toolchain\'s',
            'x semver 1.0.28: its source, as cargo fetched it, holds no license text',
        ]);
    });
});

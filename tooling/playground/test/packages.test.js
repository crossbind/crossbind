import { execFileSync } from 'node:child_process';
import { addWorkspacePackage, compilerPackages, templateExtensions, installPortDescriptor, unpackModule } from '../scripts/node-modules.mjs';
import { pathToFileURL } from 'node:url';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
    PACKAGES, bindingOf, configSource, packagesFor, projectManifest,
} from '../compiler/packages.js';
import { compilerInputs } from '../../../core/crossbind/scripts/compiler.mjs';

const REPO_DIR = path.resolve(import.meta.dirname, '../../..');

test('every package has a unique id, a source and one way to be used', () => {
    const ids = PACKAGES.map(({ id }) => id);
    assert.equal(new Set(ids).size, ids.length);
    PACKAGES.forEach((pkg) => {
        assert.match(pkg.id, /^(port|crate|conan):[a-z0-9_-]+$/, pkg.id);
        assert.equal(pkg.id, `${pkg.source}:${pkg.name}`);
        assert.ok(Boolean(pkg.use.import) !== Boolean(pkg.use.include), `${pkg.id} is imported from JavaScript or included from C++`);
        assert.ok(pkg.version && pkg.summary, pkg.id);
    });
});

test('every port names the tarballs the image packs, its own among them, each pinned by integrity', () => {
    PACKAGES.filter(({ source }) => source === 'port').forEach((pkg) => {
        assert.ok(pkg.tarballs.some(({ name }) => name === pkg.package), pkg.id);
        pkg.tarballs.forEach(({ name, integrity }) => assert.match(integrity, /^sha512-[A-Za-z0-9+/]{86}==$/, name));
    });
});

test('the compiler keeps port archives and headers without importing the old CMake target', (t) => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'playground-port-'));
    t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
    const [port] = packagesFor(['port:zlib']);
    const prebuilt = 'dist/prebuilt';
    const files = ['wasm-wasm32-st-release/include/zlib.h', 'wasm-wasm32-st-release/lib/libz.a'];
    for (const name of ['CMakeLists.txt', ...files]) {
        const file = path.join(dir, 'package', prebuilt, name);
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, name);
    }
    const archive = path.join(dir, 'port.tgz');
    execFileSync('tar', ['-czf', archive, '-C', dir, 'package']);
    for (const name of [port.package, port.extension]) {
        unpackModule(archive, dir, name, [port]);
        const packed = path.join(dir, name, prebuilt);
        assert.equal(fs.existsSync(path.join(packed, 'CMakeLists.txt')), name !== port.package);
        for (const file of files) assert.equal(fs.readFileSync(path.join(packed, file), 'utf8'), file);
    }
});

test('only the pinned beta.88 TurboJPEG port needs a fresh build for its private zlib', t => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'playground-jpeg-'));
    t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
    const [jpeg] = packagesFor(['port:jpegturbo']);
    const manifest = { name: jpeg.package, nativeVersion: '3.2.1' };
    fs.mkdirSync(path.join(dir, 'package/dist'), { recursive: true });
    fs.writeFileSync(path.join(dir, 'package/package.json'), JSON.stringify(manifest));
    fs.writeFileSync(path.join(dir, 'package/dist/libturbojpeg.a'), 'old');
    fs.writeFileSync(path.join(dir, 'package/crossbind.config.js'), 'old');
    const archive = path.join(dir, 'jpeg.tgz');
    execFileSync('tar', ['-czf', archive, '-C', dir, 'package']);
    for (const version of ['2.0.0-beta.88', 'next']) {
        const modules = path.join(dir, version);
        unpackModule(archive, modules, jpeg.package, [{ ...jpeg, version }]);
        const packed = path.join(modules, jpeg.package);
        assert.deepEqual(JSON.parse(fs.readFileSync(path.join(packed, 'package.json'), 'utf8')), manifest);
        assert.equal(fs.existsSync(path.join(packed, 'dist/libturbojpeg.a')), version === 'next');
        assert.equal(fs.existsSync(path.join(packed, 'crossbind.config.js')), version === 'next');
    }
});

test('looks packages up by id and refuses one the image does not carry', () => {
    const [sqlite] = packagesFor(['port:sqlite3']);
    assert.deepEqual(JSON.parse(projectManifest(['crate:uuid', 'port:sqlite3'])).devDependencies, {
        [sqlite.extension]: sqlite.version, [sqlite.package]: sqlite.version,
    });
    assert.deepEqual(packagesFor(['crate:uuid', 'port:sqlite3']).map(({ id }) => id), ['crate:uuid', 'port:sqlite3']);
    assert.throws(() => packagesFor(['port:gdal']), /port:gdal/);
});

test('the config declares the chosen packages: cpp for their headers, ports as the extensions their packages give, crates and Conan pinned in their sources\' calls', () => {
    assert.equal(configSource(['port:sqlite3', 'crate:uuid', 'crate:semver', 'conan:zlib']), [
        "import cpp from '@crossbind/extension-cpp';",
        "import sqlite3 from '@crossbind/extension-sqlite3';",
        "import cargo from '@crossbind/extension-cargo';",
        "import conan from '@crossbind/extension-conan';",
        '',
        'export default {',
        "    name: 'playground',",
        "    output: 'browser',",
        "    platforms: ['wasm'],",
        '    extensions: [',
        '        cpp(),',
        '        sqlite3(),',
        '        cargo({',
        "            uuid: { version: '=1.28.0', features: ['v4'] },",
        "            semver: '=1.0.28',",
        '        }),',
        '        conan({',
        "            zlib: '1.3.2',",
        '        }),',
        '    ],',
        '};',
        '',
    ].join('\n'));
    assert.match(configSource(['port:sqlite3']), /\n {4}extensions: \[\n {8}cpp\(\),\n {8}sqlite3\(\),\n {4}\],\n/);
    assert.match(configSource(['crate:uuid']), /\n {4}extensions: \[\n {8}cargo\(\{\n/);
});

test('the config of a project with Rust of its own lists rust first, as its sources are written in it', () => {
    assert.equal(configSource(['crate:uuid'], ['main.js', 'native/math.rs']), [
        "import rust from '@crossbind/extension-rust';",
        "import cargo from '@crossbind/extension-cargo';",
        '',
        'export default {',
        "    name: 'playground',",
        "    output: 'browser',",
        "    platforms: ['wasm'],",
        '    extensions: [',
        '        rust(),',
        '        cargo({',
        "            uuid: { version: '=1.28.0', features: ['v4'] },",
        '        }),',
        '    ],',
        '};',
        '',
    ].join('\n'));
    assert.match(configSource([], ['native/units.rs']), /\n {4}extensions: \[\n {8}rust\(\),\n {4}\],\n/);
});

test('the config of a project with headers of its own lists cpp, which binds them', () => {
    assert.equal(configSource([], ['main.js', 'native/greet.h', 'native/math.rs']), [
        "import cpp from '@crossbind/extension-cpp';",
        "import rust from '@crossbind/extension-rust';",
        '',
        'export default {',
        "    name: 'playground',",
        "    output: 'browser',",
        "    platforms: ['wasm'],",
        '    extensions: [',
        '        cpp(),',
        '        rust(),',
        '    ],',
        '};',
        '',
    ].join('\n'));
});

test('the config of a project with nothing to bind declares none', () => {
    assert.equal(configSource([], ['main.js', 'native/greet.cpp']), "export default {\n    name: 'playground',\n    output: 'browser',\n    platforms: ['wasm'],\n};\n");
    assert.equal(configSource([]), "export default {\n    name: 'playground',\n    output: 'browser',\n    platforms: ['wasm'],\n};\n");
});

// The image's crossbind is this repository's, and packModules puts its cargo, conan, cpp and rust in the template's
// node_modules, with cpp's upath, so the config a compile writes is one this loader takes.
test('crossbind reads the crates and the Conan packages of the config as it is written', async () => {
    const dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'playground-config-')));
    try {
        assert.ok(templateExtensions().includes('docker'));
        templateExtensions().forEach((name) => fs.cpSync(path.join(REPO_DIR, 'extensions', name), path.join(dir, 'node_modules', '@crossbind', `extension-${name}`), {
            recursive: true, filter: (source) => path.basename(source) !== 'node_modules',
        }));
        // As in the compiler image, both languages resolve crossbind/kit from the CLI.
        fs.symlinkSync(path.join(REPO_DIR, 'core', 'crossbind'), path.join(dir, 'node_modules', 'crossbind'), 'junction');
        // cpp's upath, as crossbind has it: the test's install takes crossbind's dependencies, not the extensions'.
        fs.cpSync(path.join(REPO_DIR, 'core', 'crossbind', 'node_modules', 'upath'), path.join(dir, 'node_modules', 'upath'), { recursive: true, dereference: true });
        const port = { name: 'zlib', extension: '@crossbind/extension-zlib' };
        const base = path.join(dir, 'node_modules', port.extension);
        fs.mkdirSync(base);
        fs.writeFileSync(path.join(base, 'package.json'), JSON.stringify({ name: port.extension, type: 'module', nativeVersion: '1.4' }));
        installPortDescriptor(path.join(dir, 'node_modules'), port);
        const descriptor = (await import(pathToFileURL(path.join(base, 'index.js')).href)).default();
        assert.equal(descriptor.library.packages.wasm, '@crossbind/extension-zlib-wasm');
        fs.writeFileSync(path.join(dir, 'crossbind.config.mjs'), configSource(['crate:uuid', 'conan:zlib'], ['native/units.rs']));

        const config = await compilerInputs(dir);

        assert.deepEqual(config.packages.cargo, { uuid: { version: '=1.28.0', features: ['v4'] } });
        assert.deepEqual(Object.keys(config.packages.conan), ['zlib']);
        assert.deepEqual(config.languages, ['cpp', 'rust']);
    } finally {
        fs.rmSync(dir, { recursive: true, force: true });
    }
});

test('every port imports its config under a name JavaScript accepts', () => {
    PACKAGES.filter(({ source }) => source === 'port').forEach(({ name }) => assert.match(bindingOf(name), /^[A-Za-z_$][\w$]*$/, name));
});

test('compiler deployment expands the file patterns of its workspace packages', () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'playground-cli-'));
    try {
        const pkg = compilerPackages().find(entry => entry.name === '@crossbind/extension-docker');
        addWorkspacePackage(dir, pkg, []);
        for (const file of ['index.js', 'compile.js', 'tools.js', 'pull.js', 'doctor.js']) {
            assert.ok(fs.existsSync(path.join(dir, 'node_modules', pkg.name, file)), file);
        }
    } finally {
        fs.rmSync(dir, { recursive: true, force: true });
    }
});

// A workspace package enters the deployed crossbind as its files, so what it needs from npm comes from crossbind's deploy.
test('crossbind depends on what each of its workspace packages needs from npm', () => {
    const cli = JSON.parse(fs.readFileSync(path.join(REPO_DIR, 'core', 'crossbind', 'package.json'), 'utf8')).dependencies;
    for (const pkg of compilerPackages()) {
        const { dependencies = {} } = JSON.parse(fs.readFileSync(path.join(REPO_DIR, pkg.folder, 'package.json'), 'utf8'));
        const missing = Object.entries(dependencies).filter(([name, range]) => !range.startsWith('workspace:') && !(name in cli));
        assert.deepEqual(missing.map(([name]) => name), [], pkg.name);
    }
});

test('the compiler ships every local runtime dependency, but only direct ones enter its manifest', () => {
    const packages = compilerPackages();
    const direct = packages.filter(pkg => pkg.lock).map(pkg => pkg.name);
    assert.ok(direct.includes('@crossbind/core-account'));
    assert.ok(!direct.includes('@crossbind/core-embind-jsi'));
    assert.ok(packages.some(pkg => pkg.name === '@crossbind/core-embind-jsi'));
    assert.equal(new Set(packages.map(pkg => pkg.name)).size, packages.length);
    const lock = fs.readFileSync(path.join(REPO_DIR, 'pnpm-lock.yaml'), 'utf8');
    for (const pkg of packages) {
        if (pkg.lock) assert.ok(lock.includes(pkg.lock), pkg.name);
        const manifest = JSON.parse(fs.readFileSync(path.join(REPO_DIR, pkg.folder, 'package.json'), 'utf8'));
        assert.equal(manifest.name, pkg.name);
        for (const [dep, version] of Object.entries(manifest.dependencies ?? {})) {
            if (version.startsWith('workspace:')) assert.ok(packages.some(item => item.name === dep), dep);
        }
    }
});

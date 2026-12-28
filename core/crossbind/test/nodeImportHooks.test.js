import { describe, test, expect, beforeEach, afterEach } from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import upath from 'upath';
import { ENTRY_RUNTIMES } from './runtimeLoaders.js';
import writeRuntimeEntry, { removeImportHooks, writeImportHooks, writeImportManifest } from '../src/actions/writeRuntimeEntry.js';

const EXTENSIONS = ['h', 'hpp', 'hxx', 'hh', 'i', 'rs'];
// What an import names a store by: cargo, and the project's package sources.
const SCHEMES = ['cargo', 'conan'];

let work;

beforeEach(() => {
    work = upath.normalize(fs.realpathSync(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-import-hooks-'))));
});

afterEach(() => {
    fs.rmSync(work, { recursive: true, force: true });
});

function write(file, text = '') {
    const full = upath.join(work, file);
    fs.mkdirSync(upath.dirname(full), { recursive: true });
    fs.writeFileSync(full, text);
    return full;
}

// A bound header and the export list its bridge left, the way createBridgeFile leaves one.
function bound(file, names) {
    const bridge = write(`build/bridge/${upath.basename(file)}.i.cpp`);
    write(`build/bridge/${upath.basename(file)}.i.cpp.exports.json`, JSON.stringify(names));
    return { file: upath.join(work, file), bridge };
}

// A dist shaped like a Node build's: the CommonJS loader, the entry and the hooks beside it.
function writeBuild(headers, imports = new Map(), out = 'dist', schemes = SCHEMES) {
    write(`${out}/demo.node.js`, [
        "const members = { Native: { sample: () => 'J3' }, ANSWER: 42, Matrix: class Matrix {}, semver_Version: class SemverVersion {}, argon2_Version: class Argon2Version {} };",
        'module.exports = () => Promise.resolve({ ...members });',
        'module.exports.terminate = () => {};',
        '',
    ].join('\n'));
    writeRuntimeEntry(upath.join(work, `${out}/node/wasm.mjs`), headers, ENTRY_RUNTIMES.node('demo.node.js'));
    writeImportHooks(upath.join(work, `${out}/node/wasm.mjs`), headers, imports, EXTENSIONS, schemes);
}

function runApp(app, out = 'dist') {
    const register = pathToFileURL(upath.join(work, `${out}/node/wasm.register.mjs`)).href;
    const { stdout, stderr, status } = spawnSync(process.execPath, ['--import', register, upath.join(work, app)], { encoding: 'utf8' });
    return { stdout: stdout.trim(), stderr, status };
}

describe('writeImportManifest', () => {
    test('lists each bound file by its path in the project, the bare specifiers that name it and its names', () => {
        // What a page that resolves the imports itself (the playground) maps main.js's specifiers with.
        write('src/native/greet.h');
        write('pkg/include/sqlite3.h');
        const crate = { file: write('.crossbind/rust-crates/uuid.rs'), names: [{ local: 'Uuid', wire: 'uuid_Uuid' }] };
        const headers = [bound('src/native/greet.h', ['greet']), bound('pkg/include/sqlite3.h', ['sqlite3_libversion']), crate];
        const imports = new Map([
            [upath.join(work, 'pkg/include/sqlite3.h'), { specifiers: ['@crossbind/extension-sqlite3/sqlite3.h'] }],
            [crate.file, { specifiers: ['cargo:uuid'] }],
        ]);

        writeImportManifest(upath.join(work, 'dist/browser/imports.json'), headers, imports, work);

        expect(JSON.parse(fs.readFileSync(upath.join(work, 'dist/browser/imports.json'), 'utf8'))).toEqual({
            natives: [
                { file: 'src/native/greet.h', specifiers: [], names: ['greet'] },
                { file: 'pkg/include/sqlite3.h', specifiers: ['@crossbind/extension-sqlite3/sqlite3.h'], names: ['sqlite3_libversion'] },
                { file: '.crossbind/rust-crates/uuid.rs', specifiers: ['cargo:uuid'], names: [{ local: 'Uuid', wire: 'uuid_Uuid' }] },
            ],
        });
    });
});

describe('writeImportHooks', () => {
    test.skipIf(spawnSync('bun', ['--version']).status !== 0)('preloads live header and crate exports in Bun without the source files', () => {
        const header = write('src/native/demo.h');
        const crate = write('.crossbind/rust-crates/semver.rs');
        writeBuild(
            [bound('src/native/demo.h', ['Native', 'ANSWER']), { file: crate, names: [{ local: 'Version', wire: 'semver_Version' }] }],
            new Map([[header, { specifiers: ['@demo/header.h'] }], [crate, { specifiers: ['cargo:semver'] }]]),
        );
        fs.unlinkSync(header);
        fs.unlinkSync(crate);
        const run = (source) => {
            const file = write('src/app.mjs', source);
            return spawnSync('bun', ['run', '--no-install', '--preload', './dist/node/wasm.register.mjs', file], { cwd: work, encoding: 'utf8' });
        };
        const result = run([
            "import { Native, initNative } from './native/demo.h';",
            "import { ANSWER } from '@demo/header.h';",
            "import { Version } from 'cargo:semver';",
            'if (Native !== null || Version !== null) throw new Error("Expected uninitialized bindings");',
            'await initNative();',
            'console.log(Native.sample(), ANSWER, Version.name);',
        ].join('\n'));
        expect(result.status, result.stderr).toBe(0);
        expect(result.stdout.trim()).toBe('J3 42 SemverVersion');
        for (const specifier of ['./native/unbound.h', 'cargo:missing']) {
            const failure = run(`import '${specifier}';`);
            expect(failure.status).not.toBe(0);
            expect(failure.stderr).toContain('is not bound by the last crossbind build');
        }
    });

    test('lets an app import a header by relative path and a package header by its specifier', () => {
        write('src/native/native.h');
        write('pkg/include/Matrix.h');
        writeBuild(
            [bound('src/native/native.h', ['Native', 'ANSWER']), bound('pkg/include/Matrix.h', ['Matrix'])],
            new Map([[upath.join(work, 'pkg/include/Matrix.h'), { specifiers: ['@demo/matrix/Matrix.h'] }]]),
        );
        write('src/app.mjs', [
            "import { initNative, Native, ANSWER } from './native/native.h';",
            "import { Matrix } from '@demo/matrix/Matrix.h';",
            'await initNative();',
            'console.log(JSON.stringify({ sample: Native.sample(), answer: ANSWER, matrix: Matrix.name }));',
        ].join('\n'));

        const { stdout, status, stderr } = runApp('src/app.mjs');

        expect(stderr).toBe('');
        expect(status).toBe(0);
        expect(JSON.parse(stdout)).toEqual({ sample: 'J3', answer: 42, matrix: 'Matrix' });
    });

    test('serves a Rust import by the names the build brings for it', () => {
        write('src/native/counter.rs');
        writeBuild([{ file: upath.join(work, 'src/native/counter.rs'), names: ['Matrix'] }]);
        write('src/app.mjs', "import { initNative, Matrix } from './native/counter.rs';\nawait initNative();\nconsole.log(Matrix.name);\n");

        expect(runApp('src/app.mjs')).toMatchObject({ stdout: 'Matrix', status: 0 });
    });

    test('gives each crate its own class when two crates export one name', () => {
        const crate = (name, wire) => ({ file: write(`.crossbind/rust-crates/${name}.rs`), names: [{ local: 'Version', wire }] });
        const crates = [crate('semver', 'semver_Version'), crate('argon2', 'argon2_Version')];
        writeBuild(crates, new Map(crates.map(({ file }) => [file, { specifiers: [`cargo:${upath.basename(file, '.rs')}`] }])));
        write('src/app.mjs', [
            "import { Version } from 'cargo:semver';",
            "import { initNative, Version as Argon2Version } from 'cargo:argon2';",
            'await initNative();',
            'console.log(`${Version.name} ${Argon2Version.name}`);',
        ].join('\n'));

        expect(runApp('src/app.mjs')).toMatchObject({ stdout: 'SemverVersion Argon2Version', status: 0 });
    });

    test('gives require() the header module, whose names initNative fills', () => {
        write('src/native/native.h');
        writeBuild([bound('src/native/native.h', ['Native'])]);
        write('src/app.cjs', [
            "const native = require('./native/native.h');",
            'native.initNative().then(() => console.log(native.Native.sample()));',
        ].join('\n'));

        expect(runApp('src/app.cjs')).toMatchObject({ stdout: 'J3', status: 0 });
    });

    test('names the build when the app imports a header it did not bind', () => {
        write('src/native/native.h');
        write('src/native/other.h');
        writeBuild([bound('src/native/native.h', ['Native'])]);
        write('src/app.mjs', "import { Other } from './native/other.h';\n");

        const { stderr, status } = runApp('src/app.mjs');

        expect(status).not.toBe(0);
        expect(stderr).toContain(`crossbind: ${path.join(work, 'src', 'native', 'other.h')} is not bound by the last crossbind build`);
    });

    test('names the build for a conan: or cargo: import it did not bind', () => {
        write('src/native/native.h');
        writeBuild([bound('src/native/native.h', ['Native'])]);
        write('src/conan.mjs', "import 'conan:zlib/zlib.h';\n");
        write('src/cargo.mjs', "import 'cargo:serde_json';\n");

        expect(runApp('src/conan.mjs').stderr).toContain('crossbind: conan:zlib/zlib.h, imported from');
        expect(runApp('src/cargo.mjs').stderr).toContain('crossbind: cargo:serde_json, imported from');
    });

    test("names the build for an import by the scheme of a package source the project lists", () => {
        write('src/native/native.h');
        writeBuild([bound('src/native/native.h', ['Native'])], new Map(), 'dist', [...SCHEMES, 'acme']);
        write('src/acme.mjs', "import 'acme:fmt/format';\n");

        expect(runApp('src/acme.mjs').stderr).toContain('crossbind: acme:fmt/format, imported from');
    });

    test('a build of no scheme leaves an import that opens with a colon to Node', () => {
        write('src/native/native.h');
        writeBuild([bound('src/native/native.h', ['Native'])], new Map(), 'dist', []);
        write('src/colon.mjs', "import ':x';\n");

        const { stderr, status } = runApp('src/colon.mjs');

        expect(status).not.toBe(0);
        expect(stderr).not.toContain('crossbind:');
    });

    test('a register file with no schemes handles headers but leaves package URLs to Node', () => {
        write('src/native/native.h');
        writeBuild([bound('src/native/native.h', ['Native'])]);
        const register = upath.join(work, 'dist/node/wasm.register.mjs');
        fs.writeFileSync(register, fs.readFileSync(register, 'utf8').replace(/\n {4}"schemes": \[[^\]]*\],/, ''));
        write('src/app.mjs', "import { initNative, Native } from './native/native.h';\nawait initNative();\nconsole.log(Native.sample());\n");
        write('src/conan.mjs', "import 'conan:zlib/zlib.h';\n");

        expect(fs.readFileSync(register, 'utf8')).not.toContain('schemes');
        expect(runApp('src/app.mjs')).toMatchObject({ stdout: 'J3', status: 0 });
        expect(runApp('src/conan.mjs').stderr).not.toContain('crossbind: conan:zlib/zlib.h, imported from');
    });

    test('fails to link an import of a name the header does not export', () => {
        write('src/native/native.h');
        writeBuild([bound('src/native/native.h', ['Native'])]);
        write('src/app.mjs', "import { Missing } from './native/native.h';\n");

        expect(runApp('src/app.mjs').stderr).toMatch(/does not provide an export named 'Missing'/);
    });

    test.skipIf(process.platform === 'win32')('matches a header under a linked directory by its real path', () => {
        write('shared/native/native.h');
        fs.mkdirSync(upath.join(work, 'src'));
        fs.symlinkSync('../shared/native', upath.join(work, 'src/native'));
        writeBuild([bound('src/native/native.h', ['Native'])]);
        write('src/app.mjs', "import { initNative, Native } from './native/native.h';\nawait initNative();\nconsole.log(Native.sample());\n");

        expect(runApp('src/app.mjs')).toMatchObject({ stdout: 'J3', status: 0 });
    });

    test('removes the hooks once the sources import nothing native, keeping what another binary still loads', () => {
        write('src/native/native.h');
        writeBuild([bound('src/native/native.h', ['Native'])]);
        write('dist/node/napi.register.mjs');
        const exists = (file) => fs.existsSync(upath.join(work, 'dist/node', file));

        removeImportHooks(upath.join(work, 'dist/node/wasm.mjs'));
        expect([exists('wasm.register.mjs'), exists('hooks.mjs')]).toEqual([false, true]);
        removeImportHooks(upath.join(work, 'dist/node/napi.mjs'));
        expect([exists('napi.register.mjs'), exists('hooks.mjs')]).toEqual([false, false]);
    });

    test.skipIf(process.platform === 'win32')('serves a relative import when the build named its output through a link', () => {
        write('deep/app/src/native/native.h');
        fs.symlinkSync(upath.join(work, 'deep/app'), upath.join(work, 'app'));
        writeBuild([bound('deep/app/src/native/native.h', ['Native'])], new Map(), 'app/dist');
        write('deep/app/src/app.mjs', "import { initNative, Native } from './native/native.h';\nawait initNative();\nconsole.log(Native.sample());\n");

        expect(runApp('deep/app/src/app.mjs', 'app/dist')).toMatchObject({ stdout: 'J3', status: 0 });
    });
});

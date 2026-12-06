import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
    PACKAGES, bindingOf, configSource, packagesFor,
} from '../compiler/packages.js';
import loadConfig from '../../../core/crossbind/src/state/loadConfig.js';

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

test('looks packages up by id and refuses one the image does not carry', () => {
    assert.deepEqual(packagesFor(['crate:uuid', 'port:sqlite3']).map(({ id }) => id), ['crate:uuid', 'port:sqlite3']);
    assert.throws(() => packagesFor(['port:gdal']), /port:gdal/);
});

test('the config declares the chosen packages only: ports as the extensions their packages give, crates and Conan pinned in their sources\' calls', () => {
    assert.equal(configSource(['port:sqlite3', 'crate:uuid', 'crate:semver', 'conan:zlib']), [
        "import sqlite3 from '@crossbind/port-sqlite3/crossbind.extension.js';",
        "import cargo from '@crossbind/extension-cargo/crossbind.extension.js';",
        "import conan from '@crossbind/extension-conan/crossbind.extension.js';",
        '',
        'export default {',
        "    general: { name: 'playground' },",
        '    extensions: [',
        '        sqlite3(),',
        '        cargo({',
        "            uuid: { version: '=1.28.0', features: ['v4'] },",
        "            semver: '=1.0.28',",
        '        }),',
        '        conan({',
        "            zlib: '1.3.2',",
        '        }),',
        '    ],',
        '    paths: { config: import.meta.url },',
        '};',
        '',
    ].join('\n'));
    assert.match(configSource(['port:sqlite3']), /\n {4}extensions: \[\n {8}sqlite3\(\),\n {4}\],\n/);
});

test('the config of a project with Rust of its own lists rust first, as its sources are written in it', () => {
    assert.equal(configSource(['crate:uuid'], ['main.js', 'native/math.rs']), [
        "import rust from '@crossbind/extension-rust/crossbind.extension.js';",
        "import cargo from '@crossbind/extension-cargo/crossbind.extension.js';",
        '',
        'export default {',
        "    general: { name: 'playground' },",
        '    extensions: [',
        '        rust(),',
        '        cargo({',
        "            uuid: { version: '=1.28.0', features: ['v4'] },",
        '        }),',
        '    ],',
        '    paths: { config: import.meta.url },',
        '};',
        '',
    ].join('\n'));
    assert.match(configSource([], ['native/units.rs']), /\n {4}extensions: \[\n {8}rust\(\),\n {4}\],\n/);
});

test('the config of a project without packages or Rust declares none', () => {
    assert.equal(configSource([], ['main.js', 'native/greet.h']), "export default {\n    general: { name: 'playground' },\n    paths: { config: import.meta.url },\n};\n");
    assert.equal(configSource([]), "export default {\n    general: { name: 'playground' },\n    paths: { config: import.meta.url },\n};\n");
});

// The image's crossbind is this repository's, and packModules puts its conan, cargo and rust in the template's node_modules,
// so the config a compile writes is one this loader takes.
test('crossbind reads the crates and the Conan packages of the config as it is written', async () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'playground-config-'));
    try {
        ['cargo', 'conan', 'rust'].forEach((name) => fs.cpSync(path.join(REPO_DIR, 'extensions', name), path.join(dir, 'node_modules', '@crossbind', `extension-${name}`), {
            recursive: true, filter: (source) => path.basename(source) !== 'node_modules',
        }));
        fs.writeFileSync(path.join(dir, 'crossbind.config.mjs'), configSource(['crate:uuid', 'conan:zlib'], ['native/units.rs']));

        const config = await loadConfig(dir);

        assert.deepEqual(config.packages.cargo, { uuid: { version: '=1.28.0', features: ['v4'] } });
        assert.deepEqual(Object.keys(config.packages.conan), ['zlib']);
        assert.deepEqual(config.extensions.filter(({ language }) => language).map(({ name }) => name), ['rust']);
    } finally {
        fs.rmSync(dir, { recursive: true, force: true });
    }
});

test('every port imports its config under a name JavaScript accepts', () => {
    PACKAGES.filter(({ source }) => source === 'port').forEach(({ name }) => assert.match(bindingOf(name), /^[A-Za-z_$][\w$]*$/, name));
});

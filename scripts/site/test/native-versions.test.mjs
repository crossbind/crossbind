import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { readNativeVersions, repoNativeVersions, resolveExpected, siteNativeVersions } from '../native-versions.mjs';

function tempDir(t) {
    const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'native-versions-'));
    t.after(() => fs.rmSync(directory, { recursive: true, force: true }));
    return directory;
}

function writePackage(directory, manifest) {
    fs.mkdirSync(directory, { recursive: true });
    fs.writeFileSync(path.join(directory, 'package.json'), JSON.stringify(manifest));
}

test('an installed project reports the native version of each port family it pulled in', (t) => {
    const project = tempDir(t);
    const scope = path.join(project, 'node_modules', '@crossbind');
    writePackage(path.join(scope, 'extension-expat'), { name: '@crossbind/extension-expat', nativeVersion: '2.9.0', crossbind: { upstream: {} } });
    writePackage(path.join(scope, 'extension-expat-wasm'), { name: '@crossbind/extension-expat-wasm', nativeVersion: '2.9.0' });
    writePackage(path.join(scope, 'extension-sqlite3'), {
        name: '@crossbind/extension-sqlite3',
        nativeVersion: '3.54.0',
        crossbind: { upstream: {} },
    });
    writePackage(path.join(scope, 'extension-vite'), { name: '@crossbind/extension-vite', version: '2.0.0-beta.88' });

    assert.deepEqual(readNativeVersions(project), { expat: '2.9.0', sqlite3: '3.54.0' });
});

test('a project without installed packages reports no versions', (t) => {
    assert.deepEqual(readNativeVersions(tempDir(t)), {});
});

test('expected output written as a function receives the versions, and a list stays as it is', () => {
    const versions = { expat: '2.9.0' };

    assert.deepEqual(
        resolveExpected(({ expat }) => [`Expat ${expat}`], versions),
        ['Expat 2.9.0'],
    );
    assert.deepEqual(resolveExpected(['true'], versions), ['true']);
});

test('the site takes the versions the live demos installed and the repository ports for the rest', (t) => {
    const root = tempDir(t);
    writePackage(path.join(root, 'extensions', 'expat', 'base'), { name: '@crossbind/extension-expat', nativeVersion: '2.10.0' });
    writePackage(path.join(root, 'extensions', 'zlib', 'base'), { name: '@crossbind/extension-zlib', nativeVersion: '1.3.2' });
    const manifest = { demos: [{ id: 'web-vanilla' }, { id: 'lib-expat', nativeVersions: { expat: '2.9.0' } }] };

    assert.deepEqual(repoNativeVersions(root), { expat: '2.10.0', zlib: '1.3.2' });
    assert.deepEqual(siteNativeVersions(manifest, root), { expat: '2.9.0', zlib: '1.3.2' });
});

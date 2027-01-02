import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { pathToFileURL } from 'node:url';

import { listFamilies } from '../../scripts/lib/ports.js';
import { scaffoldNodePackages } from '../../scripts/scaffold-node-packages.mjs';
import { parseArguments, scaffoldPort } from '../../scripts/scaffold-port.mjs';

const EXTENSIONS = path.resolve(import.meta.dirname, '../../extensions');
const CPP = path.join(EXTENSIONS, 'cpp');

test('parses port options independently of argument order', () => {
    assert.deepEqual(parseArguments(['--force', 'demo', '--lib', 'demo_core', '--license', 'Apache-2.0']), {
        name: 'demo',
        lib: 'demo_core',
        license: 'Apache-2.0',
        force: true,
    });
    assert.deepEqual(parseArguments(['demo', '--force']), {
        name: 'demo',
        lib: 'demo',
        license: 'MIT',
        force: true,
    });
});

test('rejects malformed port options', () => {
    assert.throws(() => parseArguments(['demo', '--license']), /--license requires a value/);
    assert.throws(() => parseArguments(['--unknown', 'demo']), /unknown option/);
    assert.throws(() => parseArguments(['demo', 'extra']), /unexpected argument/);
});

test('scaffolds a neutral port family without carrying zlib metadata', async (t) => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-scaffold-'));
    t.after(() => fs.rmSync(root, { recursive: true, force: true }));

    const destination = scaffoldPort({ name: 'demo-lib', lib: 'demo', license: 'Apache-2.0', root });
    const base = JSON.parse(fs.readFileSync(path.join(destination, 'base', 'package.json'), 'utf8'));
    const wasm = JSON.parse(fs.readFileSync(path.join(destination, 'wasm', 'package.json'), 'utf8'));
    const build = fs.readFileSync(path.join(destination, 'base', 'index.js'), 'utf8');
    const license = fs.readFileSync(path.join(destination, 'wasm', 'LICENSE'), 'utf8');

    assert.equal(base.name, '@crossbind/extension-demo-lib');
    assert.equal(base.nativeVersion, 'TODO');
    assert.equal(base.license, 'Apache-2.0');
    assert.equal(base.crossbind.upstream.license.declared, 'Apache-2.0');
    assert.equal(wasm.dependencies['@crossbind/extension-demo-lib'], 'workspace:^');
    assert.equal(wasm.dependencies['@crossbind/extension-zlib'], undefined);
    assert.match(build, /sha256: 'TODO'/);
    assert.match(license, /replace this file with the complete upstream demo-lib license/);

    assert.equal(base.exports['.'], './index.js');
    assert.equal(base.dependencies['@crossbind/extension-cpp'], 'workspace:^');
    // What pnpm links once the family is installed: the cpp extension its descriptor brings.
    fs.mkdirSync(path.join(root, 'node_modules', '@crossbind'), { recursive: true });
    fs.symlinkSync(CPP, path.join(root, 'node_modules', '@crossbind', 'extension-cpp'), 'junction');
    fs.symlinkSync(path.resolve(CPP, '../../core/crossbind'), path.join(root, 'node_modules', 'crossbind'), 'junction');
    const descriptor = (await import(pathToFileURL(path.join(destination, 'base', 'index.js')).href)).default();
    assert.equal(descriptor.name, 'demo-lib');
    assert.equal(descriptor.library.packages.wasm, '@crossbind/extension-demo-lib-wasm');
    assert.equal(descriptor.library.packages.windows, '@crossbind/extension-demo-lib-win32');
    assert.deepEqual(descriptor.extensions.map(({ name, options }) => [name, options]), [['cpp', { publicHeaders: ['demo-lib.h'] }]]);
    await scaffoldNodePackages('demo-lib', { root });
    const readme = fs.readFileSync(path.join(destination, 'standalone-napi', 'README.md'), 'utf8');
    assert.match(readme, /Headers: `demo-lib\.h`/);
    // An extension's entry is loaded before the build that makes this package's.
    const { keywords } = JSON.parse(fs.readFileSync(path.join(destination, 'standalone-napi', 'package.json'), 'utf8'));
    assert.ok(!keywords.includes('crossbind-extension'));
});

test('standalone Node packages keep the APIs needed to work with their image and database handles', async (t) => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-scaffold-'));
    t.after(() => fs.rmSync(root, { recursive: true, force: true }));

    const scope = path.join(root, 'node_modules', '@crossbind');
    fs.mkdirSync(scope, { recursive: true });
    fs.symlinkSync(CPP, path.join(scope, 'extension-cpp'), 'junction');
    for (const [family, dependency, header] of [
        ['geotiff', 'tiff', 'tiffio.h'],
        ['spatialite', 'sqlite3', 'sqlite3.h'],
    ]) {
        for (const name of [family, dependency]) {
            const dir = path.join(root, 'extensions', name);
            fs.mkdirSync(dir, { recursive: true });
            fs.symlinkSync(path.join(EXTENSIONS, name, 'base'), path.join(dir, 'base'), 'junction');
        }
        fs.symlinkSync(path.join(EXTENSIONS, family, 'base'), path.join(scope, `extension-${family}`), 'junction');
        await scaffoldNodePackages(family, { root });
        for (const source of [EXTENSIONS, path.join(root, 'extensions')]) {
            const dir = path.join(source, family, 'standalone-napi');
            const { default: config } = await import(pathToFileURL(path.join(dir, 'crossbind.config.js')).href);
            const cpp = config.extensions.find(({ name }) => name === 'cpp');
            assert.deepEqual(cpp.options.bindings.headers, [`@crossbind/extension-${family}`, `@crossbind/extension-${dependency}`]);
            assert.ok(fs.readFileSync(path.join(dir, 'README.md'), 'utf8').includes(`\`${header}\``));
        }
    }
});

// A root with one of crossbind's other extensions in extensions/, as the repository has them beside the families.
function rootWithVite(t) {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-scaffold-'));
    t.after(() => fs.rmSync(root, { recursive: true, force: true }));
    fs.mkdirSync(path.join(root, 'extensions', 'vite'), { recursive: true });
    fs.writeFileSync(path.join(root, 'extensions', 'vite', 'package.json'), '{"name":"@crossbind/extension-vite"}');
    return root;
}

test("scaffolds a family into extensions/, where listFamilies tells it from crossbind's other extensions", (t) => {
    const root = rootWithVite(t);

    assert.equal(scaffoldPort({ name: 'demo', root }), path.join(root, 'extensions', 'demo'));
    assert.deepEqual(listFamilies(root), ['demo']);
});

test('never replaces an extension that is no library family, even with --force', (t) => {
    const root = rootWithVite(t);

    assert.throws(() => scaffoldPort({ name: 'vite', root, force: true }), /extensions\/vite is one of crossbind's other extensions/);
    assert.ok(fs.existsSync(path.join(root, 'extensions', 'vite', 'package.json')));
});

test('rejects invalid or existing port names', (t) => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-scaffold-'));
    t.after(() => fs.rmSync(root, { recursive: true, force: true }));

    assert.throws(() => scaffoldPort({ name: '../escape', root }), /port name/);
    scaffoldPort({ name: 'demo', root });
    assert.throws(() => scaffoldPort({ name: 'demo', root }), /already exists/);
});

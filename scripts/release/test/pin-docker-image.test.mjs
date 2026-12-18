import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

// pin-docker-image.js writes into the tree it sits in, so each run is of a copy, in a tree of the repository's layout.
const SCRIPT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'pin-docker-image.js');
const ROLES = [
    'base',
    'web',
    'android',
    'android-app',
    'linux',
    'windows',
    'rust-sysroot',
    'rust',
    'rust-web',
    'rust-android',
    'rust-linux',
    'rust-windows',
];
const digest = (n) => `sha256:${String(n).repeat(64).slice(0, 64)}`;
const PLATFORM = { emscripten: '6.0.13', ndk: '30.0.16248370', llvm: '19.1.7', 'llvm-mingw': '20260922' };

function digests(change = (table) => table) {
    return change({
        version: '1.0.26',
        registry: 'ghcr.io/crossbind',
        toolchains: { rust: '1.99.1', ...PLATFORM },
        builtFor: { rust: { emscripten: '6.0.13' } },
        images: Object.fromEntries(ROLES.map((role, i) => [role, { index: digest(i % 10), platforms: { 'linux/amd64': digest((i + 1) % 10) } }])),
    });
}

function pin(table, t) {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'pin-docker-image-'));
    t.after(() => fs.rmSync(root, { recursive: true, force: true }));
    fs.mkdirSync(path.join(root, 'scripts'));
    fs.copyFileSync(SCRIPT, path.join(root, 'scripts', 'pin-docker-image.js'));
    fs.mkdirSync(path.join(root, 'tooling', 'docker'), { recursive: true });
    fs.writeFileSync(path.join(root, 'tooling', 'docker', 'VERSION'), '1.0.26\n');
    fs.mkdirSync(path.join(root, 'core', 'crossbind', 'src', 'assets'), { recursive: true });
    fs.mkdirSync(path.join(root, 'extensions', 'rust', 'src'), { recursive: true });
    for (const name of ['wasm', 'android', 'linux', 'windows']) fs.mkdirSync(path.join(root, 'extensions', name));
    fs.writeFileSync(path.join(root, 'digests.json'), JSON.stringify(table));
    const run = spawnSync(process.execPath, [path.join(root, 'scripts', 'pin-docker-image.js'), path.join(root, 'digests.json')], {
        encoding: 'utf8',
    });
    const read = (...parts) => JSON.parse(fs.readFileSync(path.join(root, ...parts, 'toolchain-digests.json'), 'utf8'));
    const image = (name) => JSON.parse(fs.readFileSync(path.join(root, 'extensions', name, 'image.json'), 'utf8'));
    return { run, image, core: () => read('core', 'crossbind', 'src', 'assets'), rust: () => read('extensions', 'rust', 'src') };
}

test("crossbind's table names the toolchains its platform images hold, Rust's the ones its tool images were built for", (t) => {
    const { run, image, core, rust } = pin(digests(), t);

    assert.equal(run.status, 0, run.stderr);
    assert.deepEqual(Object.keys(core()), ['version', 'registry', 'toolchains', 'images']);
    assert.deepEqual(core().toolchains, PLATFORM);
    for (const name of ['wasm', 'android', 'linux', 'windows']) {
        const role = name === 'wasm' ? 'web' : name;
        const pin = core().images[role];
        const digest = name === 'android' ? pin.platforms['linux/amd64'] : pin.index;
        assert.equal(image(name), core().registry + '/' + role + '@' + digest);
    }
    assert.deepEqual(Object.keys(rust()), ['version', 'registry', 'toolchains', 'builtFor', 'images']);
    assert.deepEqual(rust().toolchains, { rust: '1.99.1' });
    assert.deepEqual(rust().builtFor, { emscripten: '6.0.13' });
});

test('a run that names no version of a platform toolchain pins nothing', (t) => {
    const { run } = pin(
        digests((table) => ({ ...table, toolchains: { ...table.toolchains, ndk: '' } })),
        t,
    );

    assert.equal(run.status, 1);
    assert.match(run.stderr, /the table names no toolchains\.ndk version/);
});

test("a run whose Rust images were built for another emscripten than its web image's pins nothing", (t) => {
    const { run } = pin(
        digests((table) => ({ ...table, builtFor: { rust: { emscripten: '6.0.12' } } })),
        t,
    );

    assert.equal(run.status, 1);
    assert.match(run.stderr, /rust's tool images were built for emscripten 6\.0\.12, and the platform images of this run hold 6\.0\.13/);
});

test('a run whose Rust images name a toolchain no platform image holds pins nothing', (t) => {
    const { run } = pin(
        digests((table) => ({ ...table, builtFor: { rust: { zig: '0.15.1' } } })),
        t,
    );

    assert.equal(run.status, 1);
    assert.match(run.stderr, /rust's tool images were built for zig 0\.15\.1, which no platform image holds/);
});

test('a run that names nothing Rust was built for pins nothing', (t) => {
    const { run } = pin(
        digests((table) => ({ ...table, builtFor: {} })),
        t,
    );

    assert.equal(run.status, 1);
    assert.match(run.stderr, /the table names no toolchains rust's tool images were built for/);
});

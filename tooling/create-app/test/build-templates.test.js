import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { makeFilter, renderPnpmWorkspace } from '../scripts/build-templates.js';

const PKG_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const REPO_ROOT = path.resolve(PKG_DIR, '../..');
const MANIFEST = JSON.parse(fs.readFileSync(path.join(PKG_DIR, 'src/manifest.json'), 'utf8'));
const entryOf = (key) => MANIFEST.find((entry) => entry.key === key);

test('a workspace-only file stays out of its own template only', () => {
    const cli = entryOf('mobile-reactnative-cli');
    const vite = entryOf('web-react-vite');
    assert.equal(makeFilter(cli)(path.join(REPO_ROOT, cli.source, 'eslint.config.mjs')), false);
    assert.equal(makeFilter(cli)(path.join(REPO_ROOT, cli.source, '.eslintrc.js')), true);
    assert.equal(makeFilter(vite)(path.join(REPO_ROOT, vite.source, 'eslint.config.js')), true);
});

test('every workspace-only file exists in its sample', () => {
    for (const entry of MANIFEST) {
        for (const file of entry.workspaceOnly ?? []) {
            assert.ok(fs.existsSync(path.join(REPO_ROOT, entry.source, file)), `${entry.key} lists a missing ${file}`);
        }
    }
});

test('templates that need dependency build scripts ship a pnpm allowBuilds file', () => {
    const cloud = entryOf('cloud-cloudflare-worker');
    assert.deepEqual(cloud.allowBuilds, { esbuild: true, workerd: true });
    const rendered = renderPnpmWorkspace(cloud.allowBuilds);
    assert.match(rendered, /^allowBuilds:\n {2}esbuild: true\n {2}workerd: true\n$/m);
    assert.doesNotMatch(rendered, /packages:/);
});

test('a build script no template step needs is declined, so pnpm does not stop on it', () => {
    assert.equal(renderPnpmWorkspace(entryOf('desktop-electron').allowBuilds), 'allowBuilds:\n  electron-winstaller: false\n');
});

// What a project of its own gets of a package: what it depends on and the peers it cannot do without.
const readManifest = (dir) => JSON.parse(fs.readFileSync(path.join(dir, 'package.json'), 'utf8'));
function neededBy({ dependencies, optionalDependencies, peerDependencies = {}, peerDependenciesMeta = {} }) {
    const peers = Object.keys(peerDependencies).filter((name) => !peerDependenciesMeta[name]?.optional);
    return [...Object.keys({ ...dependencies, ...optionalDependencies }), ...peers];
}

// The package of a name as Node finds it from a folder; none where this machine skips an optional one.
function packageDir(from, name) {
    const dir = path.join(from, 'node_modules', name);
    if (fs.existsSync(path.join(dir, 'package.json'))) return fs.realpathSync(dir);
    return path.dirname(from) === from ? null : packageDir(path.dirname(from), name);
}

function installedFor(sample) {
    const found = new Map();
    const visit = (dir, names) => names.map((name) => packageDir(dir, name)).filter((at) => at && !found.has(at)).forEach((at) => {
        const manifest = readManifest(at);
        found.set(at, manifest);
        visit(at, neededBy(manifest));
    });
    const manifest = readManifest(sample);
    visit(sample, [...neededBy(manifest), ...Object.keys(manifest.devDependencies ?? {})]);
    return found;
}

const runsOnInstall = ([dir, { scripts = {} }]) => ['preinstall', 'install', 'postinstall'].some((name) => scripts[name])
    || fs.existsSync(path.join(dir, 'binding.gyp'));

test('a template decides on every package that runs a script on install, and on no other', () => {
    for (const entry of MANIFEST) {
        const scripted = [...installedFor(path.join(REPO_ROOT, entry.source))].filter(runsOnInstall).map(([, { name }]) => name);
        assert.deepEqual(Object.keys(entry.allowBuilds ?? {}).sort(), [...new Set(scripted)].sort(), entry.key);
    }
});

// A game with 20 MB of art, which the package does not carry.
const NOT_A_TEMPLATE = ['examples/godot-time-freeze'];

test('every example is a template', () => {
    const sources = new Set(MANIFEST.map((entry) => entry.source));
    const examples = fs.readdirSync(path.join(REPO_ROOT, 'examples'), { withFileTypes: true })
        .filter((dirent) => dirent.isDirectory())
        .map((dirent) => `examples/${dirent.name}`);
    assert.deepEqual(examples.filter((example) => !sources.has(example)), NOT_A_TEMPLATE);
});

test('no template ships a lockfile', () => {
    for (const entry of MANIFEST) {
        for (const lockfile of ['package-lock.json', 'pnpm-lock.yaml']) {
            assert.equal(makeFilter(entry)(path.join(REPO_ROOT, entry.source, lockfile)), false, `${entry.key} ships ${lockfile}`);
        }
    }
});

test('a packaged app stays out of its template', () => {
    const electron = entryOf('desktop-electron');
    assert.equal(makeFilter(electron)(path.join(REPO_ROOT, electron.source, 'out')), false);
});

test('OpenXR templates ship the scene and presets without local builds, credentials or Godot imports', () => {
    for (const entry of [entryOf('app-openxr'), entryOf('godot-openxr')]) {
        const keep = makeFilter(entry);
        const file = name => path.join(REPO_ROOT, entry.source, name);
        for (const name of ['release', 'dist', '.crossbind', 'node_modules', '.env', 'debug.keystore']) {
            assert.equal(keep(file(name)), false, name);
        }
        if (entry.key === 'godot-openxr') {
            for (const name of ['.godot', 'addons', 'android', 'main.gd.uid', 'pulse.svg.import', 'openxr_action_map.tres', 'export_credentials.cfg']) {
                assert.equal(keep(file(name)), false, name);
            }
        }
        const sources = entry.key === 'godot-openxr'
            ? ['project.godot', 'profile.json', 'export_presets.cfg', 'main.gd', 'main.tscn', 'src/native/pulse.cpp']
            : ['index.html', 'main.js', 'lights.js', 'crossbind.config.mjs'];
        for (const name of sources) assert.ok(fs.existsSync(file(name)) && keep(file(name)), name);
    }
});

test('all templates exclude local settings and signing material while keeping the example environment', () => {
    for (const entry of MANIFEST) {
        const keep = makeFilter(entry);
        const file = name => path.join(REPO_ROOT, entry.source, 'nested', name);
        assert.equal(keep(file('.env.example')), true);
        for (const name of ['.env', '.env.local', '.envrc', '.npmrc', '.netrc', '.ssh', 'credentials.json',
            'release.p8', 'upload.keystore', 'debug.keystore', 'sign.JKS', 'key.P12', 'private.pem', 'secrets.key']) {
            assert.equal(keep(file(name)), false, entry.key + ' includes ' + name);
        }
    }
});

test('the Android template leaves release signing to the developer and uses the SDK debug key', () => {
    const file = path.join(REPO_ROOT, entryOf('mobile-reactnative-cli').source, 'android/app/build.gradle');
    const gradle = fs.readFileSync(file, 'utf8');
    assert.match(gradle, /release\s*\{/);
    assert.doesNotMatch(gradle, /signingConfigs\.debug|debug\.keystore/);
    assert.doesNotMatch(gradle.match(/release\s*\{([^}]*)\}/)[1], /initWith|signingConfig/);
    const deviceTest = gradle.match(/deviceTest\s*\{([^}]*)\}/)[1];
    assert.match(deviceTest, /initWith debug/);
    assert.match(deviceTest, /manifestPlaceholders\["usesCleartextTraffic"\]\s*=\s*"false"/);
});

test('one mobile services template includes setup examples and excludes local settings', () => {
    const entry = entryOf('mobile-services');
    assert.equal(entry.group, 'Mobile');
    assert.equal(entry.framework, null);
    assert.equal(entry.label, 'Services');
    assert.equal(MANIFEST.some(item => item.key.startsWith('service-')), false);
    const keep = makeFilter(entry);
    assert.equal(keep('.env.example'), true);
    for (const file of ['.env', '.env.local', '.env.production', '.env.test.local']) assert.equal(keep(file), false);
});

import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { listFamilies } from '../../lib/ports.js';
import { platformFiles } from '../platform-tests.mjs';
import { pathFilter, pathsByEvent } from './workflow-paths.mjs';

const ROOT = path.resolve(import.meta.dirname, '../../..');
const FILES = execFileSync('git', ['ls-files', '-z'], { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 })
    .split('\0')
    .filter(Boolean);
const FAMILIES = listFamilies(ROOT);
const UNIT_TEST = /^(core|extensions)\/[^/]+\/test\//;

// The packages whose builds and tests each workflow runs.
const ZLIB = 'extensions/zlib/{wasm,wasi,android,linux,linuxmusl,win32}';
const RUNS = {
    'build-linux.yml': ['examples/*', ZLIB, 'e2e/{native-ui,cli-native}'],
    'build-macos.yml': ['examples/{lib,web,backend,cloud}-*'],
    'build-windows.yml': ['examples/lib-*', ZLIB],
    'test-android-sample.yml': ['examples/{lib-prebuilt-matrix,mobile-reactnative-cli}'],
    'test-conan-node-addons.yml': ['e2e/backend-nodejs-native-conan', 'extensions/zlib/{linux,linuxmusl,win32}'],
    'test-crossbind-app.yml': ['app', 'e2e/app-preview'],
    'test-ios-sample.yml': ['examples/{lib-prebuilt-matrix,mobile-reactnative-cli}'],
    'test-node-addon-conformance.yml': [
        'e2e/{desktop-app,app-*,backend-nodejs-native,conformance,conformance-rust,embind-rust-demo,language-toy}',
        'e2e/app-tools/*',
    ],
    'test-node-native-sample.yml': [
        'examples/{lib-prebuilt-matrix,backend-nodejs-native,native-executable,desktop-electron,desktop-app,native-ui}',
        'e2e/native-ui',
    ],
    'test-platforms.yml': ['core/{crossbind,mobile}', 'e2e/platform-*', 'e2e/platform-*/*'],
    'test-pack-install.yml': ['core/{crossbind,account,app-page,store-kit,embind-jsi}', 'extensions/app'],
};

const packages = new Map(
    FILES.filter((file) => path.basename(file) === 'package.json' && !file.includes('/fixtures/')).flatMap((file) => {
        const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, file), 'utf8'));
        return manifest.name ? [[manifest.name, { folder: path.posix.dirname(file), manifest }]] : [];
    }),
);

// The folders of those packages and of every workspace package they bring.
function foldersOf(patterns) {
    const roots = [...packages].filter(([, { folder }]) => patterns.some((pattern) => path.matchesGlob(folder, pattern)));
    const found = new Map();
    const pending = roots.map(([name, { manifest }]) => [
        name,
        Object.keys({ ...manifest.dependencies, ...manifest.optionalDependencies, ...manifest.devDependencies }),
    ]);
    while (pending.length) {
        const [name, dependencies] = pending.pop();
        if (found.has(name)) continue;
        found.set(name, packages.get(name).folder);
        for (const dependency of dependencies) {
            const { manifest } = packages.get(dependency) ?? {};
            if (manifest)
                pending.push([dependency, Object.keys({ ...manifest.dependencies, ...manifest.optionalDependencies, ...manifest.peerDependencies })]);
        }
    }
    return [...found.values()];
}

for (const [workflow, patterns] of Object.entries(RUNS)) {
    const folders = foldersOf(patterns);
    const isUsed = (file) => folders.some((folder) => file.startsWith(`${folder}/`));
    const filter = pathFilter(pathsByEvent(workflow).pull_request);
    // test-platforms.yml runs the extensions' own tests, and no other test of crossbind.
    const isUnitTest = (file) => (workflow === 'test-platforms.yml' ? file.startsWith('core/crossbind/test/') : UNIT_TEST.test(file));

    test(`a pull request starts ${workflow} for no library its packages do without, and for no unit test`, () => {
        assert.ok(folders.includes('core/crossbind'), `${workflow} reaches ${folders.join(', ')}`);
        const libraries = FILES.filter((file) => FAMILIES.some((family) => file.startsWith(`extensions/${family}/`)));
        const needless = [...libraries.filter((file) => !isUsed(file) && !file.startsWith('extensions/zlib/')), ...FILES.filter(isUnitTest)];
        assert.deepEqual(needless.filter(filter.starts), []);
    });

    test(`the filter of ${workflow} leaves out nothing its packages use`, () => {
        const missed = FILES.filter((file) => isUsed(file) && filter.leavesOut(file) && !file.endsWith('.md') && !isUnitTest(file));
        assert.deepEqual(missed, []);
    });
}

test('a pull request starts test-platforms.yml for every test it runs', () => {
    const filter = pathFilter(pathsByEvent('test-platforms.yml').pull_request);
    assert.deepEqual(
        platformFiles().filter((file) => !filter.starts(file)),
        [],
    );
});

test('build-windows.yml starts for every package its builds use', () => {
    const filter = pathFilter(pathsByEvent('build-windows.yml').pull_request);
    const missed = foldersOf(RUNS['build-windows.yml']).filter((folder) => !filter.starts(`${folder}/package.json`));
    assert.deepEqual(missed, []);
});

// codeOf() in core/crossbind/src/config/packages.js puts this code in the stamp of every library a platform builds: after a
// change of it, pull requests build the libraries main kept again.
test("main builds the libraries again when the code in their stamps changes, and when the lockfile's packages do", () => {
    const { starts } = pathFilter(pathsByEvent('build-libraries.yml').push);
    const platforms = ['android', 'ios', 'linux', 'linuxmusl', 'macos', 'wasi', 'wasm', 'windows'];
    const folders = [...platforms.map((platform) => `extensions/${platform}`), 'core/crossbind/src/kit', 'core/crossbind/src/runtime'];
    folders.forEach((folder) =>
        assert.ok(
            FILES.some((file) => file.startsWith(`${folder}/`)),
            folder,
        ),
    );
    const code = FILES.filter(
        (file) => folders.some((folder) => file.startsWith(`${folder}/`)) && /\.([cm]?js|json|ts|[ch](pp)?|cmake|sh)$/.test(file),
    );
    assert.deepEqual(
        [...code, 'pnpm-lock.yaml'].filter((file) => !starts(file)),
        [],
    );
});

test('a later pattern of a filter takes the place of an earlier one', () => {
    const { starts, leavesOut } = pathFilter(['extensions/**', '!extensions/*/android/**', 'extensions/app/android/**', '!**/*.md']);
    assert.deepEqual(
        [
            'extensions/vite/index.js',
            'extensions/gdal/android/.npmignore',
            'extensions/app/android/a.java',
            'extensions/app/README.md',
            'docs/a.js',
        ].map(starts),
        [true, false, true, false, false],
    );
    assert.deepEqual(['extensions/gdal/android/package.json', 'docs/a.js'].map(leavesOut), [true, false]);
});

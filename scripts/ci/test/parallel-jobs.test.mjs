import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { APP_SAMPLES } from '../../../app/scripts/samples.mjs';
import { projectChecks } from '../../../e2e/app-projects/e2e/suites.mjs';
import { assembleSamples, sampleBatch } from '../app-samples.mjs';

const root = path.resolve(import.meta.dirname, '../../..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const workflow = (name) => read(`.github/workflows/${name}.yml`);
const matrix = (name, axis) => workflow(name).split(`                ${axis}: [`)[1].split(']')[0].split(', ');

test("app sample jobs return exactly the app's catalog in order, regardless of download order", () => {
    const count = matrix('test-crossbind-app', 'shard').length;
    const parts = Array.from({ length: count }, (_, index) => sampleBatch(index, count));
    assert.ok(parts.every((batch) => batch.length));
    assert.deepEqual(assembleSamples(parts.reverse()), APP_SAMPLES);
    assert.throws(() => assembleSamples(parts.slice(1)), /Missing/);
    assert.throws(() => assembleSamples([...parts, parts[0]]), /duplicate/);
    assert.throws(() => sampleBatch(count, count), /Invalid/);
});

test('Linux jobs cover each example with a build or production test once', () => {
    const filters = [...workflow('build-linux').matchAll(/examples: '([^']+)'/g)].map((match) => match[1]);
    const selected = filters.flatMap((filter) => fs.globSync(`${filter}/package.json`, { cwd: root }));
    const runs = (file) => {
        const { scripts = {} } = JSON.parse(read(file));
        return scripts.build || scripts['build:desktop'] || scripts['e2e:prod'];
    };
    assert.deepEqual(selected.filter(runs).sort(), fs.globSync('examples/*/package.json', { cwd: root }).filter(runs).sort());
});

test('the iOS sample runs its local E2E commands in order with separate time limits', () => {
    const { scripts } = JSON.parse(read('examples/mobile-reactnative-cli/package.json'));
    const [build, ...steps] = workflow('test-ios-sample').split('\n            - name: ');
    assert.match(build, /runs-on: macos-latest\n +timeout-minutes: 30\n/);
    const pods = steps.find((step) => step.startsWith('Pod install\n'));
    assert.match(pods, /timeout-minutes: 8\n/);
    const sample = steps.filter((step) => step.includes('working-directory: examples/mobile-reactnative-cli\n'));
    assert.equal(sample.map((step) => step.match(/npm run [\w:]+/)[0]).join(' && '), scripts['e2e:ios']);
    sample.forEach((step) => assert.match(step, /timeout-minutes: 7\n/));
    const compiled = steps.find((step) => step.includes('xcodebuild build'));
    assert.match(compiled, /timeout-minutes: 15\n/);
    assert.ok(steps.indexOf(compiled) < steps.indexOf(sample[0]));
});

test("an iOS job boots its Simulator after its last build, and Lab's before its first", () => {
    const jobs = ['test-crossbind-app', 'test-ios-sample', 'test-node-native-sample', 'test-node-addon-conformance']
        .flatMap((name) => workflow(name).split(/\n {4}(?=[\w-]+:\n)/))
        .map((job) => job.split('\n            - ').map((step) => step.replaceAll(/#.*$/gm, '')))
        .filter((steps) => steps.some((step) => step.includes('uses: ./.github/actions/boot-simulator')));
    assert.equal(jobs.length, 5);
    const bootOf = (steps) => steps.findIndex((step) => step.includes('uses: ./.github/actions/boot-simulator'));
    const isBuild = (step) => /run build\b|run build:|xcodebuild build|pnpm install/.test(step);
    const [lab, ...others] = jobs;
    assert.ok(bootOf(lab) < lab.findIndex(isBuild));
    others.forEach((steps) => {
        const build = steps.findLastIndex(isBuild);
        assert.ok(build > 0 && build < bootOf(steps), steps[build]);
    });
});

test('iOS and Android run each packaged test app in a job of its own', () => {
    const conformance = workflow('test-node-addon-conformance');
    const apps = ['app-page-replaced', 'app-page-updates', 'desktop-app'];
    const android = conformance.split('\n    app-android:\n')[1];
    const suites = [...android.matchAll(/- suite: ([\w-]+)\n/g)].map((match) => match[1]);
    assert.deepEqual(matrix('test-node-addon-conformance', 'app').sort(), apps);
    assert.deepEqual(suites.filter((suite) => !['bare', 'projects', 'tv'].includes(suite)).sort(), apps);
    apps.forEach((app) => assert.ok(JSON.parse(read(`e2e/${app}/package.json`)).scripts['e2e:prod'], app));
});

test('the Conan jobs build each addon the fixture builds once', () => {
    const { scripts } = JSON.parse(read('e2e/backend-nodejs-native-conan/package.json'));
    assert.equal(scripts.build, `crossbind build -p ${matrix('test-conan-node-addons', 'platform').join(',')}`);
    assert.deepEqual(matrix('test-conan-node-addons', 'arch'), ['x64', 'arm64']);
});

test('the Windows jobs cover each local example build and zlib package once', () => {
    const { scripts } = JSON.parse(read('package.json'));
    const windows = workflow('build-windows');
    const examples = [...windows.matchAll(/examples: (build:examples:lib:\w+)/g)].map((match) => match[1]);
    assert.equal([...examples, 'ci:linux:build:port'].map((script) => `pnpm run ${script}`).join(' && '), scripts['ci:windows:build']);

    const [include, ...exclude] = [...scripts['ci:linux:build:port'].matchAll(/--filter="?!?([^" ]+)/g)].map((match) => match[1]);
    const packages = fs.globSync('extensions/zlib/*/package.json', { cwd: root }).filter((file) => {
        const { name, scripts } = JSON.parse(read(file));
        return scripts?.build && path.matchesGlob(name, include) && !exclude.some((pattern) => path.matchesGlob(name, pattern));
    });
    const groups = [...windows.matchAll(/zlib: '([^']+)'/g)].map((match) => match[1]);
    const selected = groups.flatMap((group) => fs.globSync(`extensions/zlib/${group}/package.json`, { cwd: root }));
    assert.deepEqual(selected.sort(), packages.sort());
    assert.ok(windows.includes('pnpm run ${{ matrix.examples }}'));
    assert.ok(windows.includes("pnpm --filter='./extensions/zlib/${{ matrix.zlib }}' --fail-if-no-match run build"));
});

test('each app tool runs on macOS with its Vite reference', () => {
    const tools = fs.globSync('e2e/app-tools/*/crossbind.config.*', { cwd: root }).map((file) => path.basename(path.dirname(file)));
    const jobs = matrix('test-node-addon-conformance', 'suite').filter((suite) => !['desktop', 'minimal', 'projects', 'tv'].includes(suite));
    assert.deepEqual(['vite', ...jobs].sort(), tools.sort());
});

test('iOS and Android run every projects check once and keep the snapshot with its live session', () => {
    const [ios, android] = workflow('test-node-addon-conformance').split('\n    app-bare-ios:\n')[1].split('\n    app-android:\n');
    const expected = ['sessions', 'consents', 'indicator', 'permissions', 'clearing', 'pickers', 'back', 'taken', 'keyboard', 'snapshot'].sort();
    [ios, android].forEach((job) => {
        const groups = [...job.matchAll(/- suite: projects\n +group: ([\w,]+)/g)].map((match) => match[1]);
        assert.ok(groups.length > 1);
        assert.deepEqual(groups.flatMap(projectChecks).sort(), expected);
        assert.match(job, /CROSSBIND_PROJECTS_SUITE: \$\{\{ matrix.group \}\}/);
    });
    assert.deepEqual(projectChecks().sort(), expected);
    assert.deepEqual(projectChecks('sessions'), ['sessions', 'snapshot']);
    assert.throws(() => projectChecks('unknown'), /Unknown projects suite/);
    assert.match(android, /if: always\(\) && matrix.group == 'indicator'/);
});

test('Android runs the TV package on a TV that takes 32-bit code alone', () => {
    const android = workflow('test-node-addon-conformance').split('\n    app-android:\n')[1];
    assert.match(android, /- suite: tv\n/);
    assert.match(android, /if: matrix.suite == 'tv'\n +run: pnpm --filter=@crossbind\/e2e-desktop-app run build -p android -o android-tv\n/);
    assert.match(android, /target: \$\{\{ matrix.suite == 'tv' && 'google-tv' \|\| 'default' \}\}/);
    assert.match(android, /arch: \$\{\{ matrix.suite == 'tv' && 'x86' \|\| 'x86_64' \}\}/);
    assert.match(android, /run e2e:prod --tv/);
});

test('the weekly jobs cover every web template in the create-app manifest', () => {
    const keys = JSON.parse(read('tooling/create-app/src/manifest.json'))
        .map(({ key }) => key)
        .filter((key) => key.includes('web'));
    assert.deepEqual(matrix('test-templates', 'template').sort(), keys.sort());
});

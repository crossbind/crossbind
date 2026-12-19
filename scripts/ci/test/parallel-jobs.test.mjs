import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { APP_SAMPLES } from '../../../app/scripts/samples.mjs';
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

test('the Windows jobs run every step of the local Windows build', () => {
    const { scripts } = JSON.parse(read('package.json'));
    const jobs = matrix('build-windows', 'script');
    assert.equal(jobs.map((script) => `pnpm run ${script}`).join(' && '), scripts['ci:windows:build']);
});

test('each app tool runs on macOS with its Vite reference', () => {
    const tools = fs.globSync('e2e/app-tools/*/crossbind.config.*', { cwd: root }).map((file) => path.basename(path.dirname(file)));
    const jobs = matrix('test-node-addon-conformance', 'suite').filter((suite) => !['desktop', 'minimal', 'projects'].includes(suite));
    assert.deepEqual(['vite', ...jobs].sort(), tools.sort());
});

test('the weekly jobs cover every web template in the create-app manifest', () => {
    const keys = JSON.parse(read('tooling/create-app/src/manifest.json'))
        .map(({ key }) => key)
        .filter((key) => key.includes('web'));
    assert.deepEqual(matrix('test-templates', 'template').sort(), keys.sort());
});

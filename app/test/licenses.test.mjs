import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { SAMPLE_LIST } from '@crossbind/learn/src/sampleList.js';
import { packagesFor } from '../../tooling/playground/compiler/packages.js';
import { sampleLicenses, samplesProblem, withSampleLicenses } from '../scripts/samples.mjs';

// The name crossbind licenses gives a package: a port's upstream name where its package carries one, else the port's
// own, as the ports of beta.63 the playground's compiler builds with carry none (SQLite reads sqlite3, 29 Nov).
const upstreamOf = (port) => JSON.parse(readFileSync(new URL(`../../extensions/${port}/base/package.json`, import.meta.url), 'utf8'))
    .crossbind?.upstream?.name;
const namesOf = (pkg) => (pkg.source === 'port' ? [upstreamOf(pkg.name), pkg.name] : [pkg.name]);

// The samples as `pnpm --filter @crossbind/app samples` built them, which a build of the app stops without; on a tree
// without them, a test that reads them says so in the words the build stops with. A push's hook, which sets
// CROSSBIND_APP_SAMPLES=optional, skips it there instead, as building them takes Docker; CI builds them first.
const problem = samplesProblem();
const skip = problem && process.env.CROSSBIND_APP_SAMPLES === 'optional' ? problem : false;
const sampleList = () => {
    if (problem) assert.fail(problem);
    return withSampleLicenses([], sampleLicenses());
};

test('Licenses lists every package a sample names, by the name crossbind licenses gives it, with its version and its text', { skip }, () => {
    const listed = sampleList();
    const ids = [...new Set(SAMPLE_LIST.flatMap(({ packages }) => packages))];
    assert.deepEqual(ids.sort(), ['conan:zlib', 'crate:semver', 'port:sqlite3', 'port:zstd']);
    for (const pkg of packagesFor(ids)) {
        const row = listed.find((entry) => namesOf(pkg).includes(entry.name));
        assert.ok(row, `${pkg.id} is listed as ${namesOf(pkg).filter(Boolean).join(' or ')}: ${listed.map((entry) => entry.name).join(', ')}`);
        assert.ok(row.version && row.license, `${pkg.id} has its version and its license: ${JSON.stringify({ ...row, text: undefined })}`);
        assert.ok(row.text, `${pkg.id} has the text of its license`);
    }
});

test("Licenses lists what the samples' modules link beside them: the toolchains' runtimes, Rust's own library, crossbind's", { skip }, () => {
    const listed = sampleList();
    ['emscripten', 'llvm-runtimes', 'rust-std', 'crossbind'].forEach((name) => {
        const row = listed.find((entry) => entry.name === name);
        assert.ok(row?.version && row.license && row.text, `${name}: ${JSON.stringify(row && { ...row, text: row.text?.length })}`);
    });
});

test('a component the page, its host and the samples carry is listed once for each version, by name', () => {
    const entry = (name, version) => ({
        name, version, license: 'MIT', source: null, text: 'text',
    });
    const page = [entry('preact', '11.2.0'), entry('crossbind', '2.0.0')];
    const samples = [entry('semver', '1.0.28'), entry('crossbind', '2.0.0'), entry('itoa', '1.0.19'), entry('itoa', '1.0.18'), entry('semver', '1.0.28')];

    assert.deepEqual(withSampleLicenses(page, samples).map(({ name, version }) => `${name}@${version}`), [
        'crossbind@2.0.0', 'itoa@1.0.19', 'itoa@1.0.18', 'preact@11.2.0', 'semver@1.0.28',
    ]);
});

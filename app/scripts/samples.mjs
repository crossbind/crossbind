import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildSampleModules, sampleSourceHash } from '../../scripts/site/build-example-demos.mjs';
import { SAMPLE_LIST } from '../../tooling/learn/src/sampleList.js';
import { DEVICE_STEPS } from '../src/device.js';

// The playground's samples and Learn's device steps (tooling/learn/src/device/<id>/), built ahead of time as the site's
// demo build builds a sample, which the app carries in its page under samples/<id>/, so that Learn and the Playground run them with no
// compile and no network. Needs Docker's pinned web image. Generated, not committed.
const APP_ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
export const SAMPLES_ROOT = path.join(APP_ROOT, 'public', 'samples');
export const APP_SAMPLES = Object.freeze([
    ...SAMPLE_LIST.map(({ id }) => ({ id })),
    ...DEVICE_STEPS.map(({ sample }) => ({ id: sample, dir: path.join(APP_ROOT, '..', 'tooling', 'learn', 'src', 'device', sample) })),
]);
// The licenses of what each sample's module carries, which the app's build reads into its list, out of the page's
// files: Vite copies public/ whole.
export const SAMPLE_LICENSES_ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'samples-licenses');
const MANIFEST = 'samples.json';
const MB = 1024 * 1024;
const AGAIN = 'run `pnpm --filter @crossbind/app samples` again';

const hashOf = (file) => crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');

// Why the samples in `root` cannot go into the app, or null: each sample's module is there, built from its sources as
// they are now, and in `licensesRoot` the licenses of what it carries that its build wrote, which the manifest records.
export function samplesProblem(root = SAMPLES_ROOT, licensesRoot = SAMPLE_LICENSES_ROOT) {
    const manifest = path.join(root, MANIFEST);
    if (!fs.existsSync(manifest)) return 'the samples are not built: run `pnpm --filter @crossbind/app samples` first';
    const built = new Map(JSON.parse(fs.readFileSync(manifest, 'utf8')).samples.map((sample) => [sample.id, sample]));
    const stale = APP_SAMPLES.filter(({ id, dir }) => built.get(id)?.sources !== sampleSourceHash(id, dir)
        || !['sample.js', 'sample.wasm', 'imports.json'].every((name) => fs.existsSync(path.join(root, id, name))));
    if (stale.length) return `the samples ${stale.map(({ id }) => id).join(', ')} changed since they were built: ${AGAIN}`;
    const unlisted = APP_SAMPLES.filter(({ id }) => {
        const file = path.join(licensesRoot, `${id}.json`);
        return !fs.existsSync(file) || built.get(id)?.licenses !== hashOf(file);
    });
    if (unlisted.length) return `the licenses of the samples ${unlisted.map(({ id }) => id).join(', ')} are missing or older than the samples: ${AGAIN}`;
    return null;
}

// A row of `crossbind licenses` as crossbind/licenses gives the page its entries (crossbind's pageLicenses.js).
const entryOf = (row) => ({
    name: row.name, version: row.nativeVersion ?? row.version ?? null, license: row.license ?? null, source: row.sourceUrl ?? null, text: row.licenseText ?? null,
});

// What the samples' modules carry, as entries of the page's list.
export const sampleLicenses = (licensesRoot = SAMPLE_LICENSES_ROOT) => APP_SAMPLES
    .flatMap(({ id }) => JSON.parse(fs.readFileSync(path.join(licensesRoot, `${id}.json`), 'utf8')).map(entryOf));

// The page's list with the samples' entries, each component once for each version, by name.
export function withSampleLicenses(listed, samples) {
    const seen = new Set();
    return [...listed, ...samples]
        .filter(({ name, version }) => !seen.has(`${name}@${version}`) && seen.add(`${name}@${version}`))
        .sort((a, b) => a.name.localeCompare(b.name));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    const samples = await buildSampleModules(SAMPLES_ROOT, SAMPLE_LICENSES_ROOT, APP_SAMPLES.filter(({ dir }) => dir));
    const bytes = samples.reduce((total, sample) => total + sample.bytes, 0);
    process.stderr.write(`${samples.length} samples in ${SAMPLES_ROOT}: ${(bytes / MB).toFixed(1)} MB\n`);
}

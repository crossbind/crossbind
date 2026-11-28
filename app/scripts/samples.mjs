import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildSampleModules, sampleSourceHash } from '../../scripts/site/build-example-demos.mjs';
import { SAMPLE_LIST } from '../../tooling/learn/src/sampleList.js';

// The playground's samples, built ahead of time as the site's demo build builds them, which the app carries in its
// page under samples/<id>/, so that Learn and the Playground run them with no compile and no network. Needs Docker's
// pinned web image. Generated, not committed.
export const SAMPLES_ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'public', 'samples');
const MANIFEST = 'samples.json';
const MB = 1024 * 1024;

// Why the samples in `root` cannot go into the app, or null: each sample's module is there, built from its sources as
// they are now.
export function samplesProblem(root = SAMPLES_ROOT) {
    const manifest = path.join(root, MANIFEST);
    if (!fs.existsSync(manifest)) return 'the samples are not built: run `pnpm --filter @crossbind/app samples` first';
    const built = new Map(JSON.parse(fs.readFileSync(manifest, 'utf8')).samples.map((sample) => [sample.id, sample]));
    const stale = SAMPLE_LIST.filter(({ id }) => built.get(id)?.sources !== sampleSourceHash(id)
        || !['sample.js', 'sample.wasm', 'imports.json'].every((name) => fs.existsSync(path.join(root, id, name))));
    if (stale.length) return `the samples ${stale.map(({ id }) => id).join(', ')} changed since they were built: run \`pnpm --filter @crossbind/app samples\` again`;
    return null;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    const samples = await buildSampleModules(SAMPLES_ROOT);
    const bytes = samples.reduce((total, sample) => total + sample.bytes, 0);
    process.stderr.write(`${samples.length} samples in ${SAMPLES_ROOT}: ${(bytes / MB).toFixed(1)} MB\n`);
}

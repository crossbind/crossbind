import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { APP_SAMPLES, SAMPLE_LICENSES_ROOT, SAMPLES_ROOT, samplesProblem } from '../../app/scripts/samples.mjs';
import { buildSampleBatch } from '../site/build-example-demos.mjs';

export function sampleBatch(index, count) {
    if (!Number.isInteger(count) || count < 1 || count > APP_SAMPLES.length || !Number.isInteger(index) || index < 0 || index >= count) {
        throw new Error(`Invalid sample shard ${index} of ${count}`);
    }
    return APP_SAMPLES.filter((_, position) => position % count === index);
}

export function assembleSamples(parts) {
    const samples = parts.flat();
    const byId = new Map(samples.map((sample) => [sample.id, sample]));
    if (samples.length !== APP_SAMPLES.length || APP_SAMPLES.some(({ id }) => !byId.has(id))) {
        throw new Error('Missing or duplicate app samples in the parallel build.');
    }
    return APP_SAMPLES.map(({ id }) => byId.get(id));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    // Keep partial manifests out of public/ and out of the artifact the platform jobs take.
    if (process.argv[2] === 'assemble') {
        const parts = fs.globSync('app/sample-part-*.json').map((file) => JSON.parse(fs.readFileSync(file, 'utf8')).samples);
        fs.writeFileSync(path.join(SAMPLES_ROOT, 'samples.json'), `${JSON.stringify({ samples: assembleSamples(parts) }, null, 2)}\n`);
        const problem = samplesProblem();
        if (problem) throw new Error(problem);
    } else {
        const index = Number(process.argv[2]);
        const batch = sampleBatch(index, Number(process.argv[3]));
        await buildSampleBatch(SAMPLES_ROOT, SAMPLE_LICENSES_ROOT, batch, `app/sample-part-${index}.json`);
    }
}

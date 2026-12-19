import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { APP_LIST, PREVIEW_THEMES, previewOf } from '../../landing/src/apps/appList.js';
import { DEMOS } from './build-example-demos.mjs';

// An app opens its family's lib-<family> demo. Capture it on the runner that built that module.
// Distribute npm demos, samples and apps separately so the slow work spreads across the jobs.
export function demoShards(count) {
    if (!Number.isInteger(count) || count < 1) throw new Error('Expected a positive shard count.');
    const shards = Array.from({ length: count }, () => ({ demos: [], apps: [] }));
    const modules = new Set(APP_LIST.map((app) => `lib-${app.family}`));
    const next = { modules: 0, samples: 0, npm: 0 };
    for (const { id, kind } of DEMOS) {
        const group = modules.has(id) ? 'modules' : kind === 'sample' ? 'samples' : 'npm';
        const shard = shards[next[group]++ % count];
        shard.demos.push(id);
        shard.apps.push(...APP_LIST.filter((app) => `lib-${app.family}` === id).map((app) => app.id));
    }
    return shards;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    const { demos, apps } = demoShards(Number(process.argv[3]))[Number(process.argv[2])];
    if (!demos.length) throw new Error('Empty demo shard.');
    const paths = [
        ...demos.map((id) => `landing/public/examples/${id}`),
        ...apps.flatMap((id) => PREVIEW_THEMES.map((theme) => `landing/public${previewOf(id, theme)}`)),
    ];
    fs.appendFileSync(process.env.GITHUB_OUTPUT, `demos=${demos.join(',')}\napps=${apps.join(',')}\npaths<<END\n${paths.join('\n')}\nEND\n`);
}

import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { archiveNames, sha256 } from '../xr/package.mjs';

export async function vrAssets(directory, commit) {
    if (!directory) throw new Error('The verified VR archive directory is required.');
    const assets = [];
    for (const name of archiveNames) {
        const file = path.resolve(directory, name);
        const build = execFileSync('unzip', ['-p', file, 'BUILD.txt'], { encoding: 'utf8' });
        if (build !== `https://github.com/crossbind/crossbind/commit/${commit}\n`) {
            throw new Error(`${name} does not belong to release commit ${commit}.`);
        }
        assets.push({ name, file, digest: `sha256:${await sha256(file)}` });
    }
    return assets;
}

if (import.meta.main) await vrAssets(process.argv[2], process.env.GITHUB_SHA);

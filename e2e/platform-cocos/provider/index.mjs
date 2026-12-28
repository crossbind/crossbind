import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { creator, files, manifest, sha256 } from '../install.mjs';

export default function cocos() {
    return {
        name: 'cocos', contract: 13, root: import.meta.dirname,
        outputs: {
            cocos: {
                runsOn: ({ platform, arch, buildType }) => platform === 'macos' && arch === process.arch && buildType === 'release',
                product: { facts: () => ({}) },
                forms: { macos: ['cocos-plugin'] },
                inputs: () => [path.resolve(import.meta.dirname, '../install.mjs'), ...files.map(([, source]) => source)],
                build({ work }) {
                    const cwd = fs.mkdtempSync(path.join(work, 'creator-'));
                    const meta = { creator, sha256: {} };
                    for (const [name, source] of files) {
                        if (!fs.lstatSync(source).isFile()) throw new Error('Expected a regular Creator source ' + source);
                        const target = path.join(cwd, name);
                        fs.mkdirSync(path.dirname(target), { recursive: true });
                        fs.copyFileSync(source, target, fs.constants.COPYFILE_EXCL);
                        meta.sha256[name] = sha256(fs.readFileSync(target));
                    }
                    fs.writeFileSync(path.join(cwd, manifest), JSON.stringify(meta));
                    const name = 'CrossbindProbe-Creator-' + creator + '.zip';
                    execFileSync('zip', ['-qX', name, manifest, ...files.map(([entry]) => entry)], { cwd, env: { ...process.env, ZIPOPT: '' } });
                    return { [path.join(cwd, name)]: { name, form: 'cocos-plugin' } };
                },
            },
        },
    };
}

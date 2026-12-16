import fs from 'node:fs';
import path from 'node:path';
import { androidArch } from './module.js';
import { moduleFile } from '../src/modules.js';

// Gradle runs this after building the Release modules. Runtime data is shared across ABIs.
const [abi, output] = process.argv.slice(2);
if (!androidArch(abi) || !output || path.basename(output) !== 'crossbindAssets') {
    throw new Error('crossbind: expected an Android ABI and the generated crossbindAssets directory.');
}
const name = moduleFile({ platform: 'android', arch: androidArch(abi), buildType: 'release' });
const { data } = JSON.parse(fs.readFileSync(path.join('.crossbind', name + '.json'), 'utf8'));
const dir = path.resolve(output, 'crossbind');
const copies = Object.entries(data).map(([source, dest]) => {
    const target = path.resolve(dir, dest);
    if (target !== dir && !target.startsWith(dir + path.sep)) throw new Error('crossbind: data outside the assets folder: ' + dest);
    return { source, target };
});
fs.rmSync(dir, { recursive: true, force: true });
fs.mkdirSync(dir, { recursive: true });
for (const { source, target } of copies) fs.cpSync(source, target, { recursive: true });

// Repackage the existing Linux desktop export without rerunning Godot or contacting Steam.
import fs from 'node:fs';
import { join, resolve } from 'node:path';
import { steamDeck } from '../deck.mjs';
import steamPreview from '../publisher.mjs';
import { copyApp } from '../preview.mjs';

const root = import.meta.dirname;
const source = resolve(root, '../../../extensions/godot/test/desktop/dist/godot-probe.linux-x64');
const game = {
    runsOn: ({ platform, arch, buildType }) => platform === 'linux' && arch === 'x64' && buildType === 'release',
    forms: { linux: ['app'] },
    product: { facts: () => ({ executable: 'godot-probe.x86_64' }) },
    assemble({ work }) {
        if (!fs.lstatSync(source, { throwIfNoEntry: false })?.isDirectory()) throw new Error('Export the Linux x64 Godot probe first.');
        const target = join(work, 'game');
        fs.rmSync(target, { recursive: true, force: true });
        copyApp(source, target);
        return { game: { form: 'app', name: 'godot-probe.linux-x64', arch: 'x64' } };
    },
};

export default {
    platforms: ['linux'], arch: 'x64', output: 'game',
    extensions: [
        { name: 'game', contract: 13, root, outputs: { game } },
        steamDeck({ root, appId: 1000, depotId: 1001 }),
        steamPreview({ root, appId: 1000, depots: { 'linux-x64': 1001 } }),
    ],
};

// Repackage the existing Linux desktop export without rerunning Godot or contacting Steam.
import { resolve } from 'node:path';
import steamDeck, { deckGame } from '@crossbind/extension-steam-deck';
import steamPreview from '../publisher.mjs';

const root = import.meta.dirname;
export default {
    platforms: ['linux'], arch: 'x64', output: 'game',
    extensions: [
        deckGame({
            root: resolve(root, '../../../extensions/godot/test/desktop'),
            source: 'dist/godot-probe.linux-x64', executable: 'godot-probe.x86_64',
        }),
        steamDeck({ appId: 1000, depotId: 1001 }),
        steamPreview({ root, appId: 1000, depots: { 'linux-x64': 1001 } }),
    ],
};

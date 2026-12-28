// node e2e/platform-steam/deck.mjs path/to/export/game.x86_64
import fs from 'node:fs';
import path from 'node:path';
import { stage } from '../../extensions/steam-deck/src/game.js';
import { checkSteamCmd } from './publisher.mjs';

const demo = { appId: 1000, depots: { 'linux-x64': 1001 } };

export function deck(executable, work) {
    if (!work) {
        work = path.join(import.meta.dirname, 'dist');
        fs.mkdirSync(work, { recursive: true });
    }
    if (!executable) throw new Error('Pass the Linux x64 game executable in its exported app directory.');
    const file = path.resolve(executable);
    return stage(path.dirname(file), path.basename(file), work, path.resolve(import.meta.dirname, '../..'), demo);
}

if (import.meta.main) {
    const result = deck(process.argv[2]);
    const report = checkSteamCmd(result.script, demo);
    console.log(JSON.stringify({ ...result, report }, null, 2));
}

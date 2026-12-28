// node e2e/platform-steam/deck.mjs path/to/export/game.x86_64
import fs from 'node:fs';
import path from 'node:path';
import { writeSteamPreview } from './preview.mjs';
import { checkSteamCmd } from './publisher.mjs';

const demo = { appId: 1000, depots: { 'linux-x64': 1001 } };

// A Linux PIE and an ordinary shared object both use ET_DYN. Require an entry point.
function checkGame(file) {
    if (!fs.lstatSync(file).isFile()) throw new Error('Expected a regular game executable.');
    const fd = fs.openSync(file, 'r');
    try {
        const elf = Buffer.alloc(64);
        if (fs.readSync(fd, elf) !== elf.length || elf.toString('latin1', 0, 7) !== '\x7fELF\x02\x01\x01'
            || ![0, 3].includes(elf[7]) || ![2, 3].includes(elf.readUInt16LE(16))
            || elf.readUInt16LE(18) !== 62 || elf.readBigUInt64LE(24) === 0n) {
            throw new Error('Expected a Linux x64 ELF game executable.');
        }
    } finally {
        fs.closeSync(fd);
    }
}

function stage(executable, work, root, options) {
    if (!executable) throw new Error('Pass the Linux x64 game executable in its exported app directory.');
    const game = path.resolve(executable);
    const name = path.basename(game);
    const file = path.dirname(game);
    if (!fs.realpathSync(file).startsWith(fs.realpathSync(root) + path.sep)) throw new Error('Expected a game directory inside the worktree.');
    checkGame(game);
    if (fs.existsSync(path.join(file, 'launch.sh'))) throw new Error('Game already contains launch.sh.');
    const files = [{ file, form: 'app', platform: 'linux', arch: 'x64' }];
    const script = writeSteamPreview({ files, project: { root }, work }, options);
    const directory = path.join(path.dirname(script), 'content', 'linux-x64');
    const launcher = path.join(directory, 'launch.sh');
    fs.chmodSync(path.join(directory, name), 0o755);
    const quoted = name.replaceAll("'", "'\\''");
    fs.writeFileSync(launcher, `#!/bin/sh
set -eu
CDPATH= cd -- "$(dirname -- "$0")"
exec './${quoted}' "$@"
`, { mode: 0o755, flag: 'wx' });
    return { script, directory, launcher };
}

export function deck(executable, work) {
    if (!work) {
        work = path.join(import.meta.dirname, 'dist');
        fs.mkdirSync(work, { recursive: true });
    }
    return stage(executable, work, path.resolve(import.meta.dirname, '../..'), demo);
}

// The app output (including Godot's) supplies the executable. No Steam account or client is involved.
export function steamDeck({ root, appId, depotId }) {
    return {
        name: 'steam-deck', contract: 13, root, options: { appId, depotId },
        packager: {
            from: { linux: 'app' }, makes: 'steam-deck',
            needs: { executable: { why: 'the Steam Deck launcher needs the game executable' } },
            inputs: () => [import.meta.filename, path.join(import.meta.dirname, 'preview.mjs')],
            make({ file, work, arch, name, project, product, run }) {
                if (arch !== 'x64') throw new Error('Steam Deck needs one Linux x64 app.');
                if (typeof name !== 'string' || !/^[a-z0-9][a-z0-9._-]*$/i.test(name)) throw new Error('Invalid Steam archive name.');
                const entry = product.executable;
                if (typeof entry !== 'string' || !entry || /[/\\:\p{Cc}]/u.test(entry) || ['.', '..'].includes(entry)) {
                    throw new Error('Expected a game executable filename.');
                }
                const { script } = stage(path.join(file, entry), work, project.root, { appId, depots: { 'linux-x64': depotId } });
                const preview = path.dirname(script);
                try {
                    const archive = path.join(work, name + '.steam.tar.gz');
                    run(['tar', '--no-xattrs', '-czf', archive, '-C', preview, './' + path.basename(script), './content', './output'],
                        { image: null, env: { COPYFILE_DISABLE: '1' } });
                    return [archive];
                } finally {
                    fs.rmSync(preview, { recursive: true, force: true });
                }
            },
        },
    };
}

if (import.meta.main) {
    const result = deck(process.argv[2]);
    const report = checkSteamCmd(result.script, demo);
    console.log(JSON.stringify({ ...result, report }, null, 2));
}

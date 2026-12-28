import fs from 'node:fs';
import path from 'node:path';
import { checkProgram } from 'crossbind/kit';
import { depotEntry, inside, writeSteamPreview } from './preview.js';

export function executableName(entry) {
    if (typeof entry !== 'string' || !entry || /[/\\:*?"<>|\p{Cc}]/u.test(entry) || ['.', '..'].includes(entry)) {
        throw new Error('Expected a game executable filename.');
    }
}

export function checkGame(directory, entry) {
    executableName(entry);
    if (!fs.lstatSync(directory, { throwIfNoEntry: false })?.isDirectory()) throw new Error('Expected a game directory.');
    const file = path.join(directory, entry);
    const names = fs.readdirSync(directory);
    if (names.some(name => name.toLowerCase() === 'launch.sh')) throw new Error('Game already contains launch.sh.');
    if (!names.includes(entry) || !fs.lstatSync(file).isFile()) throw new Error('Expected a regular game executable.');
    checkProgram(file, { target: 'Linux x64', machine: 62, loader: '/lib64/ld-linux-x86-64.so.2', allowStatic: true });
}

// The packager cache hashes bytes. Include depot IDs and Unix permissions too,
// and reject links before crossbind fingerprints the input directory.
export function gameInputs({ file, work, project, product }, ids) {
    const root = fs.realpathSync(project.root);
    const source = fs.realpathSync(file);
    const folder = fs.realpathSync(work);
    if (!inside(root, source) || !inside(root, folder) || inside(source, folder) || inside(folder, source)) {
        throw new Error('Expected separate game and Steam work directories in the project.');
    }
    checkGame(file, product.executable);
    const modes = fs.readdirSync(file, { recursive: true, withFileTypes: true })
        .map(entry => path.join(entry.parentPath, entry.name)).sort()
        .map(item => [path.relative(file, item), depotEntry(item).mode]);
    const stamp = path.join(work, '.steam-deck-inputs.json');
    fs.rmSync(stamp, { force: true });
    fs.writeFileSync(stamp, JSON.stringify({ ...ids, modes }), { flag: 'wx' });
    return stamp;
}

export function stage(file, name, work, root, options) {
    if (!inside(fs.realpathSync(root), fs.realpathSync(file))) throw new Error('Expected a game directory in the project.');
    checkGame(file, name);
    const files = [{ file, form: 'app', platform: 'linux', arch: 'x64' }];
    const script = writeSteamPreview({ files, project: { root }, work }, options);
    const directory = path.join(path.dirname(script), 'content', 'linux-x64');
    const launcher = path.join(directory, 'launch.sh');
    try {
        fs.chmodSync(path.join(directory, name), 0o755);
        const quoted = name.replaceAll("'", "'\\''");
        fs.writeFileSync(launcher, `#!/bin/sh
set -eu
CDPATH= cd -- "$(dirname -- "$0")"
exec './${quoted}' "$@"
`, { mode: 0o755, flag: 'wx' });
        return { script, directory, launcher };
    } catch (error) {
        fs.rmSync(path.dirname(script), { recursive: true, force: true });
        throw error;
    }
}

// Feed both tar implementations the same ordered, literal paths. Only the
// private preview is touched. The exported game keeps its original times.
export function archivePreview(script, output, run) {
    const folder = path.dirname(script);
    const files = fs.readdirSync(folder, { recursive: true, withFileTypes: true }).map(entry => {
        if (!entry.isDirectory() && !entry.isFile()) throw new Error('Unexpected Steam preview entry.');
        const file = path.join(entry.parentPath, entry.name);
        fs.lutimesSync(file, 0, 0);
        return './' + path.relative(folder, file).split(path.sep).join('/');
    }).sort();
    const list = path.join(folder, 'paths.list');
    fs.writeFileSync(list, files.join('\0') + '\0', { flag: 'wx' });
    // GNU tar uses a timestamp-free gzip stream by default. Apple's bsdtar
    // needs an explicit gzip option, and gnutar avoids per-file pax timestamps.
    const metadata = process.platform === 'linux'
        ? ['--format=gnu', '--numeric-owner', '--owner=0', '--group=0']
        : ['--format=gnutar', '--uid', '0', '--gid', '0', '--uname', 'root', '--gname', 'root',
            '--no-acls', '--no-fflags', '--options', 'gzip:!timestamp'];
    run(['tar', '-czf', output, ...metadata, '--no-xattrs', '--no-recursion', '--null', '-C', folder, '-T', list],
        { image: null, env: { COPYFILE_DISABLE: '1', TAR_OPTIONS: '', GZIP: '' } });
}

// What crossbind puts into the project's addons/crossbind, where Godot loads and exports it from.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { apiVersionOf, dataOf, LIBRARY } from './native.js';

export const ADDON = path.join(import.meta.dirname, '..', 'addons', 'crossbind');
export const FOLDER = 'addons/crossbind';
export const GDEXTENSION = 'bin/crossbind.gdextension';
// A library's file ending, by platform: macOS alone so far.
const ENDINGS = { macos: 'dylib' };
// crossbind's platform of the machine it runs on, where the editor runs.
export const HOST = { darwin: 'macos' }[process.platform];

const sha256 = (bytes) => crypto.createHash('sha256').update(bytes).digest('hex');

// The .gdextension's feature tags: Godot's name of the platform is crossbind's.
export const tagOf = ({ platform, buildType }) => `${platform}.${buildType}`;

// A name known in advance, but for the host's debug library, which its content names once built, so that the editor
// reloads it.
export const libraryNameOf = (target, hash) => `libcrossbind.${tagOf(target)}${hash ? `.${hash}` : ''}.${ENDINGS[target.platform]}`;

// One library per platform and build type, of the targets built so far: a Mac's holds both kinds of Mac, as Godot's
// macOS template does.
export function libraries({ work, targets, run, host = HOST }) {
    const slices = new Map();
    for (const target of targets.filter(({ files }) => Object.keys(files ?? {}).includes(LIBRARY))) {
        const tag = tagOf(target);
        slices.set(tag, { target, files: [...(slices.get(tag)?.files ?? []), path.join(target.work, LIBRARY)] });
    }
    return [...slices.entries()].map(([tag, { target, files }]) => {
        const file = path.join(work, `${tag}.${ENDINGS[target.platform]}`);
        run(['lipo', '-create', ...files, '-output', file]);
        const hash = target.buildType === 'debug' && target.platform === host ? sha256(fs.readFileSync(file)).slice(0, 16) : undefined;
        return { tag, file, name: libraryNameOf(target, hash) };
    });
}

// Every target of the config from the start, built or not.
export function gdextension({ api, targets, names = {} }) {
    const tags = new Map(targets.map((target) => [tagOf(target), target]));
    return [
        '[configuration]',
        '',
        'entry_symbol = "crossbind_init"',
        `compatibility_minimum = "${api}"`,
        'reloadable = true',
        '',
        '[libraries]',
        '',
        ...[...tags].map(([tag, target]) => `${tag} = "res://${FOLDER}/bin/${names[tag] ?? libraryNameOf(target)}"`),
        '',
    ].join('\n');
}

// The folder's files by where they go in it, in the order they are written: the editor finds the .gdignore before the
// libraries' data, and what the .gdextension names before it. A game without a library gets crossbind's plugin alone,
// whichever Godot it is for.
export function folderFiles({ work, targets, run, godot, data, host = HOST }) {
    const built = libraries({ work, targets, run, host });
    const gitignore = { [path.join(ADDON, 'gitignore')]: 'bin/.gitignore' };
    const plugin = Object.fromEntries(fs.readdirSync(ADDON).filter((name) => name !== 'gitignore').map((name) => [path.join(ADDON, name), name]));
    if (!built.length) return { ...gitignore, ...plugin };
    const extension = path.join(work, 'crossbind.gdextension');
    const names = Object.fromEntries(built.map(({ tag, name }) => [tag, name]));
    fs.writeFileSync(extension, gdextension({ api: apiVersionOf(godot), targets, names }));
    const { files } = dataOf(data);
    const ignore = path.join(work, 'gdignore');
    if (files.length) fs.writeFileSync(ignore, '');
    return {
        ...gitignore,
        ...(files.length && { [ignore]: 'bin/data/.gdignore' }),
        ...Object.fromEntries(files.map(({ source, path: at }) => [source, `bin/data/${at}`])),
        ...Object.fromEntries(built.map(({ file, name }) => [file, `bin/${name}`])),
        [extension]: GDEXTENSION,
        ...plugin,
    };
}

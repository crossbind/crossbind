// What crossbind puts into the project's addons/crossbind, where Godot loads and exports it from.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { assertBinary, cpuOf, libraryOf, platformOf } from './platform.js';
import { apiVersionOf, dataOf } from './native.js';

export const ADDON = path.join(import.meta.dirname, '..', 'addons', 'crossbind');
export const FOLDER = 'addons/crossbind';
export const GDEXTENSION = 'bin/crossbind.gdextension';
// crossbind's platform of the machine it runs on, where the editor runs.
export const HOST = { darwin: 'macos', win32: 'windows', linux: 'linux' }[process.platform];

const sha256 = (bytes) => crypto.createHash('sha256').update(bytes).digest('hex');

// The .gdextension's feature tags: Godot's name of the platform is crossbind's.
export const tagOf = (target) => [target.platform, target.buildType, cpuOf(target)].filter(Boolean).join('.');

// A name known in advance, but for the host's debug library, which its content names once built, so that the editor
// reloads it.
export const libraryNameOf = (target, hash) => `libcrossbind.${tagOf(target)}${hash ? `.${hash}` : ''}.${target.platform === 'ios' ? 'xcframework' : platformOf(target.platform).ending}`;

// Apple feature tags can join multiple machines. Keep simulator and device slices separate even on arm64.
export function libraries({ work, targets, run, host = HOST }) {
    const slices = new Map();
    for (const target of targets) {
        const library = libraryOf(target.platform);
        if (!Object.hasOwn(target.files ?? {}, library)) continue;
        const tag = tagOf(target);
        slices.set(tag, { target, files: [...(slices.get(tag)?.files ?? []), path.join(target.work, library)] });
    }
    return [...slices.entries()].map(([tag, { target, files }]) => {
        let [file] = files;
        if (target.platform === 'ios') {
            // xcodebuild refuses to replace an existing bundle. Only refresh our own staging copy,
            // leaving the project's previously published files intact if the tool fails.
            if (!['debug', 'release'].includes(target.buildType)) throw new Error(`crossbind: invalid Godot iOS build type ${target.buildType}.`);
            file = path.join(work, libraryNameOf(target));
            fs.rmSync(file, { recursive: true, force: true });
            run(['xcodebuild', '-create-xcframework', ...files.flatMap(slice => ['-library', slice]), '-output', file]);
            if (!fs.lstatSync(path.join(file, 'Info.plist'), { throwIfNoEntry: false })?.isFile()) {
                throw new Error(`crossbind: xcodebuild did not create ${file}.`);
            }
        } else if (target.platform === 'macos') {
            file = path.join(work, `${tag}.dylib`);
            run(['lipo', '-create', ...files, '-output', file]);
        } else {
            if (files.length > 1) throw new Error(`crossbind: duplicate Godot library for ${tag}.`);
            assertBinary(target, file, 'library');
        }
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
    // A Mac editor tries to open a missing dylib as a bundle and aborts (Godot 4.6.1). While cross-compiling,
    // advertise the editor's debug library only once it exists.
    const listed = targets.filter(target => target.platform !== host || target.buildType !== 'debug' || names[tagOf(target)]);
    fs.writeFileSync(extension, gdextension({ api: apiVersionOf(godot), targets: listed, names }));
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

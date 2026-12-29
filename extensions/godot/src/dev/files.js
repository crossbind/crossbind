// What a running game reads as res://: the project's files as Godot's own file server sends them, an imported file as what
// Godot made of it.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { parseConfig } from '../configFile.js';
import { FOLDER, libraryNameOf } from '../folder.js';
import { filesOf } from '../project.js';

const RES = 'res://';
// Native sources, which no game reads, and the libraries of other extensions, which are in the game's APK.
const CODE = /\.(?:c|cc|cpp|cxx|h|hh|hpp|hxx|rs|a|lib|so|dll|dylib|exe|jar|aar)$|\.(?:xc)?framework\//;
const SCRIPT = `${FOLDER}/dev.gd`;
const AUTOLOAD = `\n[autoload]\n\nCrossbindDev="*${RES}${SCRIPT}"\n`;

export const isCode = (name) => CODE.test(name);
export const resOf = (name) => `${RES}${name}`;
const inProject = (file) => file?.startsWith(RES) ? [file.slice(RES.length)] : [];

export const importOf = (root, name) => parseConfig(fs.readFileSync(path.join(root, `${name}.import`), 'utf8')).remap ?? {};

const stampOf = (file) => {
    const stat = fs.statSync(file, { throwIfNoEntry: false });
    return stat?.isFile() ? Math.round(stat.mtimeMs) : undefined;
};
const withContent = (content) => ({ stamp: crypto.createHash('sha256').update(content).digest().readUIntBE(0, 6), content });

// Each of the project's files by when it was written.
export const sourcesOf = (project) => new Map(filesOf(project).map((name) => [name, { stamp: stampOf(path.join(project.root, name)) }]));

// The names whose file is new, gone or another one.
export const changed = (before, now) => [...new Set([...before.keys(), ...now.keys()])].filter((name) => before.get(name)?.stamp !== now.get(name)?.stamp);

export function gameFiles(project, { arch, tags }) {
    const { root, dataFolder, config: { application = {} } } = project;
    const names = filesOf(project);
    const all = new Set(names);
    const madeOf = (name) => {
        const made = Object.entries(importOf(root, name)).filter(([key]) => key === 'path' || tags.some((tag) => key === `path.${tag}`));
        return made.length ? made.flatMap(([, file]) => inProject(file)) : [name];
    };
    // A device may load formats besides those it asks for. As an export does, an import names only what is sent.
    const importText = (name) => fs.readFileSync(path.join(root, name), 'utf8').replace(/^path\.(\w+)=.*\r?\n/gm, (line, tag) => (tags.includes(tag) ? line : ''));
    const data = path.join(root, FOLDER, 'bin', 'data');
    const files = [
        ...names.filter((name) => !isCode(name)).flatMap((name) => (all.has(`${name}.import`) ? madeOf(name) : [name])),
        ...[application['config/icon'], application['boot_splash/image']].flatMap(inProject),
        `${FOLDER}/bin/${libraryNameOf({ platform: 'android', buildType: 'debug', arch })}`,
        ...(fs.existsSync(data) ? fs.readdirSync(data, { recursive: true }).map((name) => `${FOLDER}/bin/data/${name.replaceAll(path.sep, '/')}`) : []),
    ].map((name) => [name, { stamp: stampOf(path.join(root, name)), file: path.join(root, name) }]).filter(([, { stamp }]) => stamp !== undefined);
    // Godot writes these anew with the same content.
    const own = ['global_script_class_cache.cfg', 'uid_cache.bin', 'extension_list.cfg'].map((name) => `${dataFolder}/${name}`)
        .filter((name) => fs.existsSync(path.join(root, name))).map((name) => [name, withContent(fs.readFileSync(path.join(root, name)))]);
    return new Map([
        ...files, ...own,
        ...names.filter((name) => name.endsWith('.import')).map((name) => [name, withContent(importText(name))]),
        ['project.godot', withContent(fs.readFileSync(path.join(root, 'project.godot'), 'utf8') + AUTOLOAD)],
        [SCRIPT, withContent(fs.readFileSync(path.join(import.meta.dirname, 'dev.gd')))],
    ]);
}

export const contentOf = ({ content, file }) => Buffer.from(content ?? fs.readFileSync(file));

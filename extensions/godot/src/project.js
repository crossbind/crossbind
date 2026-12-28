import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { parseConfig } from './configFile.js';
import { GODOT_ARCHS, platformOf } from './platform.js';

const readConfig = (file) => parseConfig(fs.readFileSync(file, 'utf8'));

export function projectOf(root) {
    const file = path.join(root, 'project.godot');
    if (!fs.existsSync(file)) throw new Error(`crossbind: ${root} holds no project.godot, which godot() exports: run crossbind in the Godot project's folder.`);
    const config = readConfig(file);
    const application = config.application ?? {};
    const features = application['config/features'] ?? [];
    return {
        root, config,
        name: application['config/name'],
        version: application['config/version'],
        icon: application['config/icon'],
        godot: features.find((feature) => /^\d+\.\d+$/.test(feature)),
        plugins: config.editor_plugins?.enabled ?? [],
        dataFolder: application['config/use_hidden_project_data_directory'] === false ? 'godot' : '.godot',
    };
}

export function presetsOf(root) {
    const file = path.join(root, 'export_presets.cfg');
    if (!fs.existsSync(file)) return [];
    const config = readConfig(file);
    return Object.keys(config).filter((name) => /^preset\.\d+$/.test(name))
        .map((name) => ({ ...config[name], section: name, options: config[`${name}.options`] ?? {} }));
}

// The CPU a Windows or Linux preset exports for.
export const cpuIn = (preset) => preset.options['binary_format/architecture'] ?? 'x86_64';

// The platform's only preset, or the one the config names where there are more. Windows and Linux may have one for each CPU:
// then the build's CPU picks it.
export function presetFor(root, platform, named = {}, archs = []) {
    const godotName = platformOf(platform).name;
    const all = presetsOf(root).filter((preset) => preset.platform === godotName);
    const names = all.map(({ name }) => name).join(', ');
    if (named[platform]) {
        const preset = all.find(({ name }) => name === named[platform]);
        if (!preset) throw new Error(`crossbind: godot({ presets }) names the ${godotName} export preset ${named[platform]}, which the project does not have${all.length ? `: it has ${names}` : ''}.`);
        return preset;
    }
    if (all.length === 1) return all[0];
    if (!all.length) throw new Error(`crossbind: the Godot project has no ${godotName} export preset, which crossbind exports with: add one in Godot's Project > Export.`);
    const fitting = ['windows', 'linux'].includes(platform) ? all.filter((preset) => archs.some((arch) => GODOT_ARCHS[arch] === cpuIn(preset))) : [];
    if (fitting.length === 1) return fitting[0];
    throw new Error(`crossbind: the Godot project has ${all.length} ${godotName} export presets, ${names}: name the one crossbind exports with in crossbind.config.js, as godot({ presets: { ${platform}: '${all[0].name}' } }).`);
}

// The project's files as Godot's file system sees them (EditorFileSystem): no hidden name, not its data folder, and no folder
// that holds a project of its own or a .gdignore. Paths are res:// ones without the scheme.
export function filesOf(project) {
    const files = [];
    const seen = new Set();
    const walk = (folder, relative) => {
        const real = fs.realpathSync(folder);
        if (seen.has(real)) return;
        seen.add(real);
        for (const name of fs.readdirSync(folder).sort()) {
            if (name.startsWith('.')) continue;
            const full = path.join(folder, name);
            const stat = fs.statSync(full, { throwIfNoEntry: false });
            const inside = relative ? `${relative}/${name}` : name;
            if (stat?.isFile()) files.push(inside);
            if (!stat?.isDirectory() || (!relative && name === project.dataFolder)) continue;
            if (['project.godot', '.gdignore'].some((marker) => fs.existsSync(path.join(full, marker)))) continue;
            walk(full, inside);
        }
    };
    walk(project.root, '');
    return files;
}

export const extensionsOf = (files) => files.filter((file) => file.endsWith('.gdextension')).map((file) => `res://${file}`);

export function listedExtensions(project) {
    const file = path.join(project.root, project.dataFolder, 'extension_list.cfg');
    if (!fs.existsSync(file)) return null;
    return fs.readFileSync(file, 'utf8').split('\n').map((line) => line.trim()).filter(Boolean);
}

// Godot's first import of a GDExtension it has not listed yet may crash at its exit (godotengine/godot#111048). One in recovery
// mode lists every extension and loads none, after which the import loads them from the list.
export const needsRecovery = (found, listed) => found.length > 0 && (!listed || found.some((one) => !listed.includes(one)));

// A crossbind project's folders that Godot is to leave alone where they lie in its project.
export function ignoreFolders(root, folders) {
    const inside = folders.filter((folder) => {
        const relative = path.relative(root, folder);
        return relative && !relative.startsWith('..') && !path.isAbsolute(relative) && fs.existsSync(folder);
    });
    for (const folder of inside) {
        const marker = path.join(folder, '.gdignore');
        if (!fs.existsSync(marker)) fs.writeFileSync(marker, '');
    }
}

const digestOf = (file) => crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');

// Export templates and APKs can be too large to read into memory at once.
export async function fileHash(file) {
    const hash = crypto.createHash('sha256');
    for await (const chunk of fs.createReadStream(file)) hash.update(chunk);
    return hash.digest('hex');
}

// What an export is made of: each of the project's files Godot sees, by its content.
export const stampOf = (project, files) => files.map((file) => [file, digestOf(path.join(project.root, file))]);

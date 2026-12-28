import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { parseConfig } from './configFile.js';
import { editorFor } from './editor.js';
import { desktopArch, exportOf } from './facts.js';
import { FOLDER, GDEXTENSION, tagOf } from './folder.js';
import { assertBinary, libraryOf } from './desktop.js';
import { extensionsOf, filesOf, ignoreFolders, listedExtensions, needsRecovery, presetFor, projectOf, stampOf } from './project.js';

const VERSION = JSON.parse(fs.readFileSync(new URL('../package.json', import.meta.url), 'utf8')).version;
export const PLUGIN = 'res://addons/crossbind/plugin.cfg';

const digest = (value) => crypto.createHash('sha256').update(JSON.stringify(value)).digest('hex');

// An app's files by size and time, which a tool that changes the app where it lies changes.
export function appStamp(app) {
    if (!fs.existsSync(app)) return null;
    const entries = fs.readdirSync(app, { recursive: true, withFileTypes: true }).filter((entry) => !entry.isDirectory());
    return digest(entries.map((entry) => {
        const file = path.join(entry.parentPath, entry.name);
        const { size, mtimeMs, mode } = fs.lstatSync(file);
        return [path.relative(app, file), size, mtimeMs, mode];
    }).sort(([a], [b]) => a.localeCompare(b)));
}

export function readRecord(file) {
    try {
        return JSON.parse(fs.readFileSync(file, 'utf8'));
    } catch (error) {
        if (error.code === 'ENOENT' || error instanceof SyntaxError) return null;
        throw error;
    }
}

// crossbind's plugin, which gives Godot the options crossbind sets over the preset's.
export function assertPlugin(project, overrides, data) {
    const hasData = Object.keys(data ?? {}).length > 0;
    if (!hasData && !Object.keys(overrides).length) return;
    if (project.plugins.includes(PLUGIN) && fs.existsSync(path.join(project.root, 'addons', 'crossbind', 'plugin.cfg'))) return;
    if (hasData) throw new Error("crossbind: to include the libraries' data, enable crossbind in Project > Project Settings > Plugins.");
    const options = Object.entries(overrides).map(([key, value]) => `${key} ${JSON.stringify(value)}`).join(', ');
    throw new Error(`crossbind: this export takes ${options} over the preset's, which crossbind's Godot plugin sets: enable crossbind in Project > Project Settings > Plugins.`);
}

// Godot exports a game without its library and says nothing.
function assertLibrary({ root, platform, buildType, targets }) {
    if (!targets.some(({ files }) => Object.hasOwn(files ?? {}, libraryOf(platform)))) return;
    const file = path.join(root, FOLDER, GDEXTENSION);
    const tag = tagOf({ platform, buildType, arch: targets[0].arch });
    const line = fs.existsSync(file) ? parseConfig(fs.readFileSync(file, 'utf8')).libraries?.[tag] : undefined;
    const library = line?.startsWith('res://') && path.join(root, line.slice('res://'.length));
    if (!library || !fs.existsSync(library)) {
        throw new Error(`crossbind: the ${buildType} export needs ${library || `the ${tag} library of ${file}`}, which is not there: Godot would export the game without it.`);
    }
    return path.basename(library);
}

function checkDesktop({ platform, arch, executable, library, preset }) {
    const required = (file) => {
        if (!fs.lstatSync(file, { throwIfNoEntry: false })?.isFile()) throw new Error(`crossbind: Godot exported no ${file}.`);
    };
    required(executable);
    assertBinary({ platform, arch }, executable, 'executable');
    if (!preset.options['binary_format/embed_pck']) required(executable.slice(0, -path.extname(executable).length) + '.pck');
    if (library) {
        const file = path.join(path.dirname(executable), library);
        required(file);
        assertBinary({ platform, arch }, file, 'library');
    }
    if (platform === 'linux') fs.chmodSync(executable, 0o755);
}

// P7 of the design: a project whose GDExtensions Godot has not listed yet is first imported in recovery mode.
export function importProject({ program, run, project, files }) {
    if (needsRecovery(extensionsOf(files), listedExtensions(project))) run([program, '--headless', '--recovery-mode', '--path', project.root, '--import']);
    run([program, '--headless', '--path', project.root, '--import']);
}

export function assemble(context, presets) {
    const { platform, buildType, targets, number, needs, product, project: { root }, outDir, settings, work, run, log } = context;
    // First, so that an export stopped below leaves no node_modules for the editor to scan.
    const out = path.resolve(root, outDir);
    fs.mkdirSync(out, { recursive: true });
    ignoreFolders(root, [path.join(root, 'node_modules'), out]);
    const project = projectOf(root);
    const preset = presetFor(root, platform, presets);
    const archs = [...new Set(targets.map(({ arch }) => arch))];
    const mac = platform === 'macos';
    const arch = mac ? archs[0] : desktopArch({ preset, platform, archs });
    const overrides = mac ? exportOf({ preset, archs, number, needs }).overrides : {};
    const library = assertLibrary({ root, platform, buildType, targets: mac ? targets : targets.filter(target => target.arch === arch) });
    assertPlugin(project, overrides, library && context.data);
    const name = mac ? `${product.name.replace(/[/:]/g, '-')}.app`
        : `${context.project.name}.${platform === 'windows' ? 'win32' : platform}-${arch}${buildType === 'debug' ? '.debug' : ''}`;
    const app = path.join(work, 'export', name);
    const executable = mac ? app : path.join(app, product.executable);
    const made = { [app]: { name, form: 'app', ...((!mac || archs.length === 1) && { arch }) } };
    const { program, version, template } = editorFor({ settings, run, platform, arch, buildType, project });
    const { mtimeMs, size } = fs.statSync(template);
    const key = (files) => digest({ VERSION, godot: version.text, template, mtimeMs, size, preset: preset.name, buildType, overrides, name, files: stampOf(project, files) });
    const record = path.join(work, 'export.json');
    const kept = readRecord(record);
    if (kept?.key === key(filesOf(project)) && kept.app === appStamp(app)) {
        log(`godot: ${name} is up to date.`);
        return made;
    }
    importProject({ program, run, project, files: filesOf(project) });
    fs.rmSync(app, { recursive: true, force: true });
    fs.mkdirSync(path.dirname(executable), { recursive: true });
    log(`godot: exporting ${name} with Godot ${version.text}.`);
    run([program, '--headless', '--path', root, buildType === 'debug' ? '--export-debug' : '--export-release', preset.name, executable], {
        env: { CROSSBIND_GODOT_OVERRIDES: JSON.stringify(overrides) },
    });
    if (!mac) checkDesktop({ platform, arch, executable, library, preset });
    else if (!fs.existsSync(app)) throw new Error(`crossbind: Godot exported no app to ${app}: its output above says why.`);
    // Godot's import writes files of its own beside the project's, as .import and .uid: the record is of the project as it is now.
    fs.writeFileSync(record, JSON.stringify({ key: key(filesOf(project)), app: appStamp(app) }));
    return made;
}

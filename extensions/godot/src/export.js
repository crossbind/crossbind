import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { androidSigner } from './androidSigner.js';
import { parseConfig } from './configFile.js';
import { editorFor, OWN_ADB } from './editor.js';
import { androidExport, desktopArch, exportOf, formOf } from './facts.js';
import { FOLDER, GDEXTENSION, tagOf } from './folder.js';
import { importProject } from './imported.js';
import { ANDROID_ABIS, assertBinary, libraryOf } from './platform.js';
import { filesOf, ignoreFolders, presetFor, projectOf, stampOf } from './project.js';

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

// Read the archive's directory only. The engine and any GDExtension must both be loadable on each processor.
const ARCHIVES = {
    apk: { manifest: 'AndroidManifest.xml', lib: 'lib' },
    aab: { manifest: 'base/manifest/AndroidManifest.xml', lib: 'base/lib' },
};
function checkAndroid({ app, form, libraries, run, xrMode }) {
    const title = form.toUpperCase();
    if (!fs.lstatSync(app, { throwIfNoEntry: false })?.isFile()) throw new Error(`crossbind: Godot exported no ${title} to ${app}.`);
    const { manifest, lib } = ARCHIVES[form];
    const list = process.platform === 'win32' ? ['jar', 'tf', app, manifest, `${lib}/`] : ['unzip', '-Z1', app, manifest, `${lib}/*/*.so`];
    const entries = new Set(run(list, { isRead: true }).split(/\r?\n/));
    const required = [manifest, ...libraries.flatMap(([arch, library]) => ['libgodot_android.so', library, xrMode === 1 && 'libopenxr_loader.so']
        .filter(Boolean).map((file) => `${lib}/${ANDROID_ABIS[arch]}/${file}`))];
    for (const file of required) {
        if (!entries.has(file)) throw new Error(`crossbind: Godot exported an ${title} without ${file}.`);
    }
}

// Each contributor sees the project's actual settings and selected preset. An option has just one value per export.
function overridesOf({ platform, buildType, number, needs, forms, given }, project, preset, archs) {
    const overrides = platform === 'macos' ? exportOf({ preset, archs, number, needs }).overrides
        : platform === 'android' ? androidExport({ preset, archs, number, needs, forms }) : {};
    return applyExportOptions({ platform, buildType, given }, project, preset, overrides);
}

export function applyExportOptions({ platform, buildType, given }, project, preset, overrides, required = {}) {
    for (const { name, value } of given?.['godot:export'] ?? []) {
        const options = value({ project, config: project.config, preset, platform, buildType });
        for (const [key, option] of Object.entries(options)) {
            // A preset may already match a required option, leaving it absent from overrides.
            if (Object.hasOwn(required, key)) {
                if (required[key] !== option) throw new Error(`crossbind: ${name} conflicts with Godot's required ${key} for ${platform}.`);
                continue;
            }
            if (Object.hasOwn(overrides, key) && overrides[key] !== option) {
                throw new Error(`crossbind: ${name} conflicts with another override of Godot's ${key}.`);
            }
            overrides[key] = option;
        }
    }
    return overrides;
}

// The name of what a build exports for a platform other than macOS, whose app has the product's. A package for more than
// one processor names none.
export const exportName = ({ project, platform, arch, buildType, form = 'apk' }) =>
    `${project.name}.${platform === 'windows' ? 'win32' : platform}${arch ? `-${arch}` : ''}${buildType === 'debug' ? '.debug' : ''}${platform === 'android' ? `.${form}` : ''}`;

export function assemble(context, presets) {
    const { platform, buildType, targets, product, project: { root }, outDir, settings, forms, work, run, log } = context;
    // First, so that an export stopped below leaves no node_modules for the editor to scan.
    const out = path.resolve(root, outDir);
    fs.mkdirSync(out, { recursive: true });
    ignoreFolders(root, [path.join(root, 'node_modules'), out]);
    const project = projectOf(root);
    const archs = [...new Set(targets.map(({ arch }) => arch))];
    const preset = presetFor(root, platform, presets, archs);
    const mac = platform === 'macos';
    const android = platform === 'android';
    const arch = mac || android ? archs[0] : desktopArch({ preset, platform, archs });
    const form = android ? formOf({ preset, forms }) : 'app';
    const overrides = overridesOf(context, project, preset, archs);
    const libraries = (android ? archs : [arch]).map((one) => [one, assertLibrary({ root, platform, buildType, targets: mac ? targets : targets.filter(target => target.arch === one) })]);
    const [[, library]] = libraries;
    assertPlugin(project, overrides, library && context.data);
    const name = mac ? `${product.name.replace(/[/:]/g, '-')}.app`
        : exportName({ project: context.project, platform, arch: android && archs.length > 1 ? undefined : arch, buildType, form });
    const app = path.join(work, 'export', name);
    const executable = mac || android ? app : path.join(app, product.executable);
    const made = { [app]: { name, form, ...((!(mac || android) || archs.length === 1) && { arch }) } };
    const { program, version, template, install } = editorFor({ settings, run, platform, arch, buildType, project, preset });
    const { mtimeMs, size } = fs.statSync(template);
    const key = (files) => digest({ VERSION, godot: version.text, template, mtimeMs, size, preset: preset.name, buildType, overrides, name, files: stampOf(project, files) });
    const record = path.join(work, 'export.json');
    const kept = readRecord(record);
    // Android signing keys and Gradle inputs can change outside the project Godot sees. Let Gradle cache its own work.
    if (!android && kept?.key === key(filesOf(project)) && kept.app === appStamp(app)) {
        log(`godot: ${name} is up to date.`);
        return made;
    }
    importProject({ program, run, project, files: filesOf(project) });
    fs.rmSync(app, { recursive: true, force: true });
    fs.mkdirSync(path.dirname(executable), { recursive: true });
    log(`godot: exporting ${name} with Godot ${version.text}.`);
    const signer = android ? androidSigner({ project, preset, settings, buildType }) : null;
    const args = install ? ['--install-android-build-template'] : [];
    run([program, '--headless', '--path', root, ...args, buildType === 'debug' ? '--export-debug' : '--export-release', preset.name, executable], {
        ...signer, env: { ...signer?.env, ...OWN_ADB, CROSSBIND_GODOT_OVERRIDES: JSON.stringify(overrides) },
    });
    if (android) checkAndroid({ app, form, libraries, run, xrMode: overrides['xr_features/xr_mode'] ?? preset.options['xr_features/xr_mode'] });
    else if (!mac) checkDesktop({ platform, arch, executable, library, preset });
    else if (!fs.existsSync(app)) throw new Error(`crossbind: Godot exported no app to ${app}: its output above says why.`);
    // Godot's import writes files of its own beside the project's, as .import and .uid: the record is of the project as it is now.
    if (!android) fs.writeFileSync(record, JSON.stringify({ key: key(filesOf(project)), app: appStamp(app) }));
    return made;
}

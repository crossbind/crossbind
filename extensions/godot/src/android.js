import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { KEY, releaseKey } from '@crossbind/extension-android-key/signing';
import { checkBundleTemplate, packageAndroid, toolsFor } from './androidTools.js';
import { parseConfig } from './configFile.js';
import { assertBinary, libraryOf } from './platform.js';
import { editorFor, OWN_ADB } from './editor.js';
import { applyExportOptions, assertPlugin, readRecord } from './export.js';
import { FOLDER, GDEXTENSION, libraryNameOf, tagOf } from './folder.js';
import { importProject } from './imported.js';
import { dataOf } from './native.js';
import { fileHash, filesOf, ignoreFolders, presetFor, projectOf, stampOf } from './project.js';

const ABIS = { arm64: 'arm64-v8a', x64: 'x86_64' };
const descriptor = `${FOLDER}/${GDEXTENSION}`;
const digest = file => crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
export const hideSigning = Object.fromEntries(KEY.map(name => [`CROSSBIND_${name}`, '']));

export const androidSetIn = {
    id: "package/unique_name in the Godot Android export preset",
    isSigned: 'the Android upload key from crossbind key create android or CROSSBIND_ANDROID_KEYSTORE and its password',
};

// The stock exporter produces an APK. Its native libraries, DEX and assets also form the bundle's base module.
export function bundleId(preset, buildType) {
    const options = preset.options;
    if (options['gradle_build/use_gradle_build'] || options['gradle_build/export_format'] || options[`custom_template/${buildType}`]) {
        throw new Error(`crossbind: Android preset ${preset.name} needs the stock APK template with Use Gradle Build disabled.`);
    }
    if (options['apk_expansion/enable']) throw new Error(`crossbind: disable APK expansion in ${preset.name} to include game data in the Android package.`);
    const id = options['package/unique_name'];
    if (typeof id !== 'string' || !/^[a-zA-Z][\w]*(?:\.[a-zA-Z][\w]*)+$/.test(id)) {
        throw new Error(`crossbind: set ${androidSetIn.id} to an explicit id such as com.example.game.`);
    }
    return id;
}

function optionsFor({ project, preset, archs, buildType, number }) {
    const { options } = preset;
    const id = bundleId(preset, buildType);
    if (!archs.length || archs.some(arch => !Object.hasOwn(ABIS, arch))) {
        throw new Error(`crossbind: Godot Android needs arm64 or x64, received ${archs.join(', ')}.`);
    }
    const code = number ?? options['version/code'] ?? 1;
    if (!Number.isInteger(code) || code <= 0 || code > 2100000000) {
        throw new Error(`crossbind: Godot Android version/code must be an integer from 1 to 2100000000, received ${code}.`);
    }
    const version = options['version/name'] || project.version || '1.0';
    const wanted = {
        'package/signed': false,
        'version/code': code, 'version/name': version,
        'architectures/armeabi-v7a': false, 'architectures/x86': false,
        ...Object.fromEntries(Object.entries(ABIS).map(([arch, abi]) => [`architectures/${abi}`, archs.includes(arch)])),
    };
    const overrides = Object.fromEntries(Object.entries(wanted).filter(([key, value]) => options[key] !== value));
    return { id, code, version, overrides, wanted };
}

export function androidFacts({ project, preset, settings = {}, buildType, ...asked }) {
    const { id, code, version } = optionsFor({ project, preset, buildType, ...asked });
    return {
        id, name: preset.options['package/name'] || project.name, version, number: code,
        isSigned: buildType === 'release' && Boolean(releaseKey(settings)?.isOpen),
    };
}

// Godot may finish an export without the requested GDExtension. Check every ABI, including the files inside the result.
function expectedFiles({ targets, buildType, data }, project, archs) {
    const plan = { abis: archs.map(arch => ABIS[arch]), dataFolder: project.dataFolder, extension: null, files: {} };
    const builds = targets.filter(target => Object.hasOwn(target.files ?? {}, libraryOf('android')));
    if (!builds.length) return plan;
    const file = path.join(project.root, descriptor);
    if (!fs.existsSync(file)) throw new Error(`crossbind: missing Android GDExtension ${file}.`);
    const { libraries } = parseConfig(fs.readFileSync(file, 'utf8'));
    plan.extension = `res://${descriptor}`;
    plan.files[`assets/${descriptor}`] = digest(file);
    for (const arch of archs) {
        const target = { platform: 'android', arch, buildType };
        const tag = tagOf(target);
        const name = libraryNameOf(target);
        const library = `${FOLDER}/bin/${name}`;
        const source = path.join(project.root, library);
        if (!builds.some(build => build.arch === arch) || libraries?.[tag] !== `res://${library}` || !fs.statSync(source, { throwIfNoEntry: false })?.isFile()) {
            throw new Error(`crossbind: the ${tag} export needs ${library} in ${descriptor}.`);
        }
        assertBinary(target, source, 'library');
        plan.files[`lib/${ABIS[arch]}/${name}`] = digest(source);
    }
    for (const item of dataOf(data ?? {}).files) plan.files[`assets/${FOLDER}/bin/data/${item.path}`] = item.sha256;
    return plan;
}

// The name of the packages for every ABI, without their form.
export const packageName = ({ name, buildType }) => `${name}.android${buildType === 'debug' ? '.debug' : ''}`;

export async function assembleAndroid(context, presets) {
    const { project: { root, name }, buildType, targets, number, settings, forms = [], work, log } = context;
    // A Godot plugin can inspect its process environment. Only signing tools receive the selected key's passwords.
    const run = (argv, options = {}) => context.run(argv, { ...options, env: { ...options.env, ...hideSigning } });
    if (!name || /[<>:"/\\|?*]/.test(name)) throw new Error(`crossbind: invalid Godot Android project name ${name}.`);
    const project = projectOf(root);
    const preset = presetFor(root, 'android', presets);
    const archs = [...new Set(targets.map(target => target.arch))];
    const { wanted, ...options } = optionsFor({ project, preset, archs, buildType, number });
    applyExportOptions(context, project, preset, options.overrides, {
        ...wanted, 'package/unique_name': options.id, 'gradle_build/use_gradle_build': false,
        'gradle_build/export_format': 0, [`custom_template/${buildType}`]: '', 'apk_expansion/enable': false,
    });
    const upload = buildType === 'release' && releaseKey(settings);
    if (upload && !upload.isOpen) throw new Error('crossbind: set CROSSBIND_ANDROID_KEYSTORE_PASSWORD for the Android upload key.');
    if (!upload && forms.includes('aab')) throw new Error('crossbind: an Android App Bundle needs a release build with an upload key.');
    const bundle = Boolean(upload && (!forms.length || forms.includes('aab')));
    const plan = expectedFiles(context, project, archs);
    assertPlugin(project, options.overrides, context.data);
    const tools = toolsFor(bundle, run);
    const { program, version, template } = editorFor({ settings, run, platform: 'android', arch: archs[0], buildType, project, preset });
    if (bundle) checkBundleTemplate(run, tools, template);
    const out = path.resolve(root, context.outDir);
    fs.mkdirSync(out, { recursive: true });
    ignoreFolders(root, [path.join(root, 'node_modules'), out, work]);
    const base = packageName({ name, buildType });
    const folder = path.join(work, 'export');
    fs.mkdirSync(folder, { recursive: true });
    const raw = path.join(folder, 'godot.apk');
    const unsigned = path.join(folder, 'unsigned.apk');
    const expected = path.join(folder, 'expected.json');
    fs.writeFileSync(expected, JSON.stringify(plan));
    const record = path.join(folder, 'export.json');
    const previous = readRecord(record);
    const templateHash = await fileHash(template);
    const key = () => crypto.createHash('sha256').update(JSON.stringify([
        version.text, templateHash, buildType, preset.name, options, plan, stampOf(project, filesOf(project)),
    ])).digest('hex');
    const regular = () => fs.lstatSync(raw, { throwIfNoEntry: false })?.isFile();
    const cached = regular() && previous?.key === key() && previous.digest === await fileHash(raw);
    if (cached) {
        log(`godot: the unsigned ${base} export is up to date.`);
    } else {
        importProject({ program, run, project, files: filesOf(project) });
        fs.rmSync(raw, { force: true });
        log(`godot: exporting ${base} with Godot ${version.text}.`);
        run([program, '--headless', '--path', root, `--export-${buildType}`, preset.name, raw], {
            env: { ...OWN_ADB, CROSSBIND_GODOT_OVERRIDES: JSON.stringify(options.overrides) },
        });
        if (!regular()) throw new Error(`crossbind: Godot exported no ${raw}.`);
    }
    // Preparing the archive can restore a missing resource. Keep Godot's exact bytes and always sign a fresh copy.
    fs.copyFileSync(raw, unsigned, fs.constants.COPYFILE_FICLONE);
    const made = packageAndroid({ ...context, run }, { tools, options, template, base, folder, unsigned, expected, upload, bundle });
    if (!cached) fs.writeFileSync(record, JSON.stringify({ key: key(), digest: await fileHash(raw) }));
    return made;
}

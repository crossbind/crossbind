// Godot writes the Xcode project. Xcode links each requested SDK without an account, signing or deployment.
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { parseConfig } from './configFile.js';
import { editorFor, OWN_ADB } from './editor.js';
import { applyExportOptions, appStamp, assertPlugin, PLUGIN, readRecord } from './export.js';
import { importProject } from './imported.js';
import { isLower } from './facts.js';
import { FOLDER, GDEXTENSION } from './folder.js';
import { fileHash, filesOf, ignoreFolders, presetFor, projectOf, stampOf } from './project.js';

const VERSION = JSON.parse(fs.readFileSync(new URL('../package.json', import.meta.url), 'utf8')).version;
const machines = {
    device: { sdk: 'iphoneos', platform: 'IOS', destination: 'iOS', cpus: ['arm64'], form: 'xcarchive' },
    simulator: { sdk: 'iphonesimulator', platform: 'IOSSIMULATOR', destination: 'iOS Simulator', cpus: ['arm64', 'x86_64'], form: 'app' },
};

export const iosSetIn = {
    id: 'application/bundle_identifier in the iOS export preset',
    version: 'application/short_version in the iOS export preset',
    icon: 'application/config/icon in Project Settings',
    team: 'application/app_store_team_id in the iOS export preset or XCODE_DEVELOPMENT_TEAM',
};

export function iosFacts({ project, preset, number, needs = {}, settings = {} }) {
    const { options } = preset;
    const build = String(number ?? options['application/version'] ?? '');
    const icon = project.icon?.startsWith('res://') && path.join(project.root, project.icon.slice(6));
    const minimumSystem = [options['application/min_ios_version'], needs.minimumSystem].filter(Boolean)
        .reduce((version, requested) => isLower(version, requested) ? requested : version, '15.1');
    // Godot requires a placeholder for a project-only export. A staged archive needs a real team setting.
    const team = [options['application/app_store_team_id'], settings.XCODE_DEVELOPMENT_TEAM]
        .find(value => value && value !== 'XXXXXXXXXX');
    if (team && !/^[A-Z0-9]{10}$/.test(team)) throw new Error(`crossbind: set ${iosSetIn.team} to a ten-character Apple team ID.`);
    return {
        name: project.name, id: options['application/bundle_identifier'] || undefined,
        version: options['application/short_version'] || (/^\d+(\.\d+)*$/.test(project.version ?? '') ? project.version : '1.0.0'),
        number: /^\d+$/.test(build) ? Number(build) : undefined,
        icon: icon && fs.existsSync(icon) ? icon : undefined, team,
        minimumSystem, isSigned: false,
    };
}

const read = (run, ...args) => String(run(args, { isRead: true })).trim();

// plutil reports some failures on stdout. Send only its JSON to a private file
// so the runner can show diagnostics without printing the contents of the plist.
function plist({ run, work }, file, key) {
    const dir = fs.mkdtempSync(path.join(work, 'plist-'));
    const output = path.join(dir, 'value.json');
    try {
        // macOS 15 checks the entire archive plist for JSON compatibility
        // even with -extract. Isolate the record before it sees CreationDate.
        const input = key ? path.join(dir, 'record.plist') : file;
        if (key) run(['plutil', '-extract', key, 'xml1', '-o', input, file]);
        run(['plutil', '-convert', 'json', '-o', output, input]);
        return JSON.parse(fs.readFileSync(output, 'utf8'));
    } catch (cause) {
        const what = key ? key + ' from ' + file : file;
        throw new Error(`crossbind: cannot read ${what}. ${cause.message.replace(/^crossbind: /, '')}`, { cause });
    } finally {
        fs.rmSync(dir, { recursive: true, force: true });
    }
}

// The stock template writes three empty permission prompts. Keep the project's real descriptions and
// the original export intact. Xcode builds from a separate plist when there are empty placeholders.
function infoSettings(context, dir, name) {
    const folder = path.join(dir, name);
    const file = name + '-Info.plist';
    const info = plist(context, path.join(folder, file));
    const empty = ['NSCameraUsageDescription', 'NSPhotoLibraryUsageDescription', 'NSMicrophoneUsageDescription']
        .filter(key => info[key] === '');
    if (!empty.length) return [];
    const copy = path.join(dir, 'Unsigned-Info.plist');
    fs.copyFileSync(path.join(folder, file), copy, fs.constants.COPYFILE_EXCL);
    for (const key of empty) context.run(['plutil', '-remove', key, copy]);
    return ['INFOPLIST_FILE=' + copy];
}

// Godot 4.6.1's simulator plist lists both CPUs, but the actual engine archive contains x86_64 only.
function sliceCPUs(context, folder, arch) {
    const { run, log } = context;
    const variant = arch === 'simulator' ? 'simulator' : undefined;
    const slices = plist(context, path.join(folder, 'Info.plist')).AvailableLibraries?.filter(item =>
        item.SupportedPlatform === 'ios' && item.SupportedPlatformVariant === variant);
    if (slices?.length !== 1) throw new Error(`crossbind: expected one iOS ${arch} slice in ${folder}.`);
    const { LibraryIdentifier: id, LibraryPath: file, SupportedArchitectures: advertised = [] } = slices[0];
    if (!/^[\w-]+$/.test(id) || !/^[\w.-]+\.a$/.test(file)) throw new Error(`crossbind: invalid iOS library path in ${folder}.`);
    const archive = path.join(folder, id, file);
    if (!fs.lstatSync(archive, { throwIfNoEntry: false })?.isFile() || !fs.realpathSync(archive).startsWith(fs.realpathSync(folder) + path.sep)) {
        throw new Error(`crossbind: missing or misplaced archive ${archive}.`);
    }
    const cpus = read(run, 'xcrun', 'lipo', '-archs', archive).split(/\s+/);
    if (advertised.some(cpu => !cpus.includes(cpu))) {
        log(`godot: ${id}/${file} advertises ${advertised.join(', ')} in Info.plist but contains only ${cpus.join(', ')}.`);
    }
    const supported = cpus.filter(cpu => machines[arch].cpus.includes(cpu));
    if (!supported.length) throw new Error(`crossbind: no supported iOS ${arch} architecture in ${archive} (${cpus}).`);
    // An arm64 object can target either iOS or its simulator. lipo alone cannot tell the two apart.
    for (const cpu of supported) {
        // Thousands of load commands exceed the CLI's read buffer. Pass paths as arguments to a
        // fixed pipeline and keep only the platform records, propagating failures from otool.
        const commands = read(run, '/bin/bash', '-o', 'pipefail', '-c',
            `xcrun otool -arch "$1" -lv "$2" | /usr/bin/awk '$1 == "platform"'`, 'otool', cpu, archive);
        const platforms = [...commands.matchAll(/^\s*platform\s+(\S+)/gm)].map(match => match[1]);
        if (!platforms.length || platforms.some(platform => platform !== machines[arch].platform)) {
            throw new Error(`crossbind: expected ${machines[arch].platform} Mach-O objects for ${cpu} in ${archive}.`);
        }
    }
    return supported;
}

function checkArchive(context, archive, name, cpu, info, commands) {
    const record = plist(context, path.join(archive, 'Info.plist'), 'ApplicationProperties');
    if (record.SigningIdentity || record.Team) throw new Error(`crossbind: unexpected signing identity or team in unsigned archive ${archive}.`);
    const apps = fs.readdirSync(path.join(archive, 'Products/Applications')).filter(file => file.endsWith('.app'));
    if (apps.length !== 1 || record.ApplicationPath !== `Applications/${name}.app` ||
        record.Architectures?.length !== 1 || record.Architectures[0] !== cpu ||
        ['CFBundleIdentifier', 'CFBundleVersion', 'CFBundleShortVersionString'].some(key => record[key] !== info[key])) {
        throw new Error(`crossbind: Xcode archive metadata does not match ${name}.app in ${archive}.`);
    }
    const symbols = path.join(archive, 'dSYMs', name + '.app.dSYM');
    const uuid = commands.match(/^\s*uuid\s+([\da-f-]+)/im)?.[1];
    if (!uuid || !read(context.run, 'xcrun', 'dwarfdump', '--uuid', symbols).includes(`UUID: ${uuid} (${cpu})`)) {
        throw new Error(`crossbind: missing or mismatched debug symbols for ${name}.app in ${archive}.`);
    }
}

function buildApp(context, { arch, app, archive, derived, map }, { dir, name, framework, infoFile }) {
    const { run, buildType, product, log } = context;
    const { sdk, destination, platform, cpus } = machines[arch];
    const engine = sliceCPUs(context, path.join(dir, name + '.xcframework'), arch);
    const extension = framework && sliceCPUs(context, framework, arch);
    const cpu = cpus.find(item => engine.includes(item) && (!extension || extension.includes(item)));
    if (!cpu) {
        const reason = `no common iOS ${arch} architecture for Godot (${engine}) and the extension (${extension}). `
            + 'Use a Godot template matching the extension and its native dependencies.';
        if (arch === 'simulator' && context.targets.some(target => target.arch === 'device')) return reason;
        throw new Error('crossbind: ' + reason);
    }
    if (arch === 'simulator' && cpu === 'x86_64') {
        log('godot: this app requires an iOS Simulator runtime supporting x86_64. For an arm64-only runtime, use an arm64 simulator template and extension.');
    }
    run(['xcodebuild', '-quiet', '-jobs', '2', '-project', path.join(dir, name + '.xcodeproj'), '-scheme', name,
        '-configuration', buildType === 'debug' ? 'Debug' : 'Release', '-sdk', sdk, '-derivedDataPath', derived,
        '-destination', 'generic/platform=' + destination, 'ARCHS=' + cpu, 'DEVELOPMENT_TEAM=', 'CODE_SIGNING_ALLOWED=NO',
        'CODE_SIGNING_REQUIRED=NO', 'CODE_SIGN_IDENTITY=', 'ENABLE_DEBUG_DYLIB=NO',
        'OTHER_LDFLAGS=$(inherited) -Xlinker -no_adhoc_codesign', ...infoFile,
        ...(framework ? ['LD_GENERATE_MAP_FILE=YES', 'LD_MAP_FILE_PATH=' + map] : []),
        ...(archive ? ['DEBUG_INFORMATION_FORMAT=dwarf-with-dsym', '-archivePath', archive, 'archive'] : ['build'])]);

    const info = plist(context, path.join(app, 'Info.plist'));
    const binary = path.join(app, name);
    const commands = read(run, 'xcrun', 'otool', '-lv', binary);
    if (/\bLC_CODE_SIGNATURE\b/.test(commands) || ['embedded.mobileprovision', '_CodeSignature'].some(file => fs.existsSync(path.join(app, file)))) {
        throw new Error(`crossbind: expected an unsigned Godot app without a provisioning profile at ${app}.`);
    }
    if (info.DTPlatformName !== sdk || info.CFBundleIdentifier !== product.id || info.CFBundleExecutable !== name ||
        info.CFBundlePackageType !== 'APPL' || info.CFBundleShortVersionString !== product.version ||
        (product.number != null && info.CFBundleVersion !== String(product.number)) ||
        !info.MinimumOSVersion || isLower(info.MinimumOSVersion, product.minimumSystem) ||
        read(run, 'xcrun', 'lipo', '-archs', binary) !== cpu ||
        commands.match(/^\s*platform\s+(\S+)/m)?.[1] !== platform) {
        throw new Error(`crossbind: unexpected Godot app for ${sdk} ${cpu} at ${app}.`);
    }
    if (archive) checkArchive(context, archive, name, cpu, info, commands);
    if (!info.CFBundleIcons?.CFBundlePrimaryIcon?.CFBundleIconName ||
        !fs.lstatSync(path.join(app, 'Assets.car'), { throwIfNoEntry: false })?.size) {
        throw new Error(`crossbind: missing compiled AppIcon in ${app}.`);
    }
    const pack = name + '.pck';
    const size = fs.statSync(path.join(app, pack), { throwIfNoEntry: false })?.size;
    if (!size || size !== fs.statSync(path.join(dir, pack)).size) throw new Error(`crossbind: missing or incomplete ${pack} in ${app}.`);
    // Godot permits an undefined entry point. Check the live symbols even when Xcode strips the executable.
    if (framework && !/^0x.*\s_crossbind_init$/m.test(fs.readFileSync(map, 'utf8').split('# Dead Stripped Symbols:')[0])) {
        throw new Error(`crossbind: Xcode did not link crossbind_init for ${sdk}.`);
    }
}

export async function assembleIos(context, presets) {
    const { project: { root, name }, outDir, work, settings, product, buildType, targets, number, run, log } = context;
    if (!name || !/^[\p{L}\p{N}_][\p{L}\p{N}\p{M}_. -]*$/u.test(name)) throw new Error(`crossbind: invalid Godot iOS project name ${name}.`);
    const project = projectOf(root);
    const preset = presetFor(root, 'ios', presets);
    // A normal iOS export can ask Xcode to provision a device. Require project-only export before invoking the editor.
    if (preset.options['application/export_project_only'] !== true) {
        throw new Error('crossbind: set application/export_project_only=true in the iOS preset to build without signing.');
    }
    if (!product.id) throw new Error('crossbind: set application/bundle_identifier in the iOS export preset.');
    const overrides = {};
    if (!preset.options['application/app_store_team_id']) overrides['application/app_store_team_id'] = 'XXXXXXXXXX';
    if (number != null) overrides['application/version'] = String(number);
    if (product.minimumSystem !== preset.options['application/min_ios_version']) overrides['application/min_ios_version'] = product.minimumSystem;
    applyExportOptions(context, project, preset, overrides, { 'application/export_project_only': true });
    assertPlugin(project, overrides, context.data);
    const native = targets.some(target => Object.hasOwn(target.files ?? {}, 'libcrossbind.a'));
    const library = `libcrossbind.ios.${buildType}.xcframework`;
    if (native) {
        const descriptor = path.join(root, FOLDER, GDEXTENSION);
        const entry = fs.existsSync(descriptor) && parseConfig(fs.readFileSync(descriptor, 'utf8')).libraries?.['ios.' + buildType];
        if (entry !== `res://${FOLDER}/bin/${library}` || !fs.existsSync(path.join(path.dirname(descriptor), library, 'Info.plist'))) {
            throw new Error(`crossbind: the iOS export needs ${library} in ${descriptor}.`);
        }
    }
    const archs = [...new Set(targets.map(item => item.arch))];
    const { program, version, template } = editorFor({
        settings, run, platform: 'ios', arch: archs[0], buildType, project, preset: { options: { ...preset.options, ...overrides } },
    });
    // Godot 4.6.1's "Same as Logo" reads the removed boot_splash/fullsize setting and falls back to
    // Center. Ask for that same mode directly in the export only, keeping explicit choices untouched.
    if (version.text.startsWith('4.6.1.stable.official.') && !preset.options['storyboard/image_scale_mode'] &&
        project.plugins.includes(PLUGIN) && fs.existsSync(path.join(root, FOLDER, 'plugin.cfg'))) {
        overrides['storyboard/image_scale_mode'] ??= 1;
    }
    const out = path.resolve(root, outDir);
    fs.mkdirSync(out, { recursive: true });
    ignoreFolders(root, [path.join(root, 'node_modules'), out]);
    const dir = path.join(work, 'export');
    const configuration = buildType === 'debug' ? 'Debug' : 'Release';
    const made = {};
    const outputs = archs.map(arch => {
        if (!Object.hasOwn(machines, arch)) throw new Error(`crossbind: invalid Godot iOS machine ${arch}.`);
        const derived = path.join(work, 'DerivedData', arch);
        const archive = arch === 'device' ? path.join(work, name + '.xcarchive') : undefined;
        const app = archive ? path.join(archive, 'Products/Applications', name + '.app')
            : path.join(derived, 'Build/Products', configuration + '-iphonesimulator', name + '.app');
        const suffix = buildType === 'debug' ? '.debug' : '';
        made[archive ?? app] = { arch, form: machines[arch].form,
            name: name + '.ios' + suffix + (archive ? '.xcarchive' : '-simulator.app') };
        return { arch, archive, app, derived, map: path.join(work, arch + '.map') };
    });
    const record = path.join(work, 'export.json');
    const previous = readRecord(record);
    const tools = [VERSION, program, version.text, template, await fileHash(template),
        read(run, 'xcodebuild', '-version'), fs.readFileSync(import.meta.filename, 'utf8')];
    const key = () => createHash('sha256').update(JSON.stringify([tools, made, overrides, preset.name, stampOf(project, filesOf(project))])).digest('hex');
    // Include both requested machines in the key even when only the device archive can be built.
    const products = skipped => skipped ? Object.fromEntries(Object.entries(made).filter(([, item]) => item.arch !== 'simulator')) : made;
    const stamps = skipped => Object.keys(products(skipped)).map(file => appStamp(file));
    const result = skipped => {
        if (skipped) log('godot: skipping the simulator app: ' + skipped);
        return products(skipped);
    };
    if (previous?.key === key() && stamps(previous.skipped).every((stamp, i) => stamp && stamp === previous.stamps?.[i])) {
        log(`godot: ${name} for iOS is up to date.`);
        return result(previous.skipped);
    }
    importProject({ program, run, project, files: filesOf(project) });
    fs.rmSync(dir, { recursive: true, force: true });
    fs.mkdirSync(dir, { recursive: true });
    log(`godot: exporting ${name} for iOS with Godot ${version.text}.`);
    run([program, '--headless', '--path', root, '--export-' + buildType, preset.name, path.join(dir, name + '.ipa')],
        { env: { ...OWN_ADB, CROSSBIND_GODOT_OVERRIDES: JSON.stringify(overrides) } });
    const framework = native && path.join(dir, name, 'dylibs', FOLDER, 'bin', library);
    const infoFile = infoSettings(context, dir, name);
    let skipped;
    for (const target of outputs) skipped = buildApp(context, target, { dir, name, framework, infoFile }) ?? skipped;
    fs.writeFileSync(record, JSON.stringify({ key: key(), stamps: stamps(skipped), skipped }));
    return result(skipped);
}

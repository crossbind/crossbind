import fs from 'node:fs';
import path from 'node:path';
import { hasKey } from './androidSigner.js';
import { ANDROID_ABIS, cpuOf, GODOT_ARCHS } from './platform.js';
import { cpuIn } from './project.js';

const MINIMUMS = { arm64: 'application/min_macos_version_arm64', x64: 'application/min_macos_version_x86_64' };
const SANDBOX = 'codesign/entitlements/app_sandbox/enabled';
const AD_HOC = 1;
// What Godot takes for an option a preset leaves out (platform/macos/export/export_plugin.cpp).
const DEFAULTS = {
    'binary_format/architecture': 'universal', 'application/app_category': 'Games', [MINIMUMS.x64]: '11.00', [MINIMUMS.arm64]: '13.00',
    'codesign/codesign': 3, 'codesign/identity': '', [SANDBOX]: false,
};
const PRESET = "in the project's macOS export preset, in Godot's Project > Export";

export function isLower(one, other) {
    const parts = (text) => `${text}`.split('.').map(Number);
    const [a, b] = [parts(one), parts(other)];
    for (let at = 0; at < Math.max(a.length, b.length); at += 1) {
        if ((a[at] ?? 0) !== (b[at] ?? 0)) return (a[at] ?? 0) < (b[at] ?? 0);
    }
    return false;
}

// Godot signs with an identity only where its tool is rcodesign or Xcode's, and else ad hoc.
const isSigned = (options) => [2, 3].includes(Number(options['codesign/codesign'])) && !['', '-'].includes(options['codesign/identity']);

const archsOf = (options) => Object.keys(GODOT_ARCHS).filter((arch) => ['universal', GODOT_ARCHS[arch]].includes(options['binary_format/architecture']));

// Godot's export templates hold a universal program, for both kinds of Mac; a project's own template may hold one kind's.
function assertMachines(options, archs) {
    const serves = archsOf(options);
    if (serves.length === archs.length && serves.every((arch) => archs.includes(arch))) return;
    if (serves.length > 1) {
        throw new Error(`crossbind: Godot exports the project's macOS app for both kinds of Mac, as its export template holds a universal program, and this build is for ${archs.join(' and ')} alone: build it without -a.`);
    }
    throw new Error(`crossbind: the project's macOS export preset makes an app for ${options['binary_format/architecture']} alone, as its binary_format/architecture says, and this build is for ${archs.join(' and ')}: build it with -a ${serves[0]}.`);
}

// The options an export takes, and those crossbind sets over the preset's: the build number it is given, and what a store
// asks of the app, which crossbind meets as it does for its own apps.
export function exportOf({ preset, archs, number, needs = {} }) {
    const own = { ...DEFAULTS, ...preset.options };
    assertMachines(own, archs);
    const wanted = {
        ...(number != null && { 'application/version': `${number}` }),
        ...(needs.isSandboxed && { [SANDBOX]: true }),
        ...(needs.isSigned === false && isSigned(own) && { 'codesign/codesign': AD_HOC }),
        ...Object.fromEntries(archsOf(own).map((arch) => MINIMUMS[arch]).filter((key) => needs.minimumSystem && isLower(own[key], needs.minimumSystem))
            .map((key) => [key, needs.minimumSystem])),
    };
    const overrides = Object.fromEntries(Object.entries(wanted).filter(([key, value]) => own[key] !== value));
    return { options: { ...own, ...overrides }, overrides };
}

const fileOf = (root, resource) => {
    const file = resource?.startsWith('res://') && path.join(root, resource.slice('res://'.length));
    return file && fs.existsSync(file) ? file : undefined;
};

// Godot's version of a project whose preset names none, as EditorExportPreset::get_version takes it.
const versionOf = (text) => (/^\d+(\.\d+)*$/.test(text ?? '') ? text : '1.0.0');

export function macosFacts({ project, preset, settings, ...asked }) {
    const { options } = exportOf({ preset, ...asked });
    const build = `${options['application/version'] ?? ''}`;
    return {
        id: options['application/bundle_identifier'] || undefined,
        name: project.name,
        version: options['application/short_version'] || versionOf(project.version),
        number: /^\d+$/.test(build) ? Number(build) : undefined,
        team: options['codesign/apple_team_id'] || settings.XCODE_DEVELOPMENT_TEAM || undefined,
        icon: fileOf(project.root, options['application/icon'] || project.icon),
        category: `public.app-category.${`${options['application/app_category']}`.toLowerCase()}`,
        isSandboxed: options[SANDBOX],
        isSigned: isSigned(options),
        minimumSystem: archsOf(options).map((arch) => options[MINIMUMS[arch]]).reduce((low, one) => (isLower(one, low) ? one : low)),
    };
}

function assertName(name) {
    if (!name || /[<>:"/\\|?*]/.test(name) || ['.', '..'].includes(name)) throw new Error(`crossbind: invalid Godot executable name ${name}.`);
}

// The file an Android export makes: what a store asks for, else what the preset says.
const FORMATS = ['apk', 'aab'];
export const formOf = ({ preset, forms = [] }) => FORMATS.find((form) => forms.includes(form)) ?? FORMATS[preset.options['gradle_build/export_format'] ?? 0];

// The options crossbind sets over the preset's.
export function androidExport({ preset, archs, number, forms, needs = {} }) {
    const { options } = preset;
    const abis = archs.map((arch) => ANDROID_ABIS[arch]);
    if (['arm64-v8a', 'armeabi-v7a', 'x86', 'x86_64'].some((abi) => (options[`architectures/${abi}`] ?? abi === 'arm64-v8a') !== abis.includes(abi))) {
        const forTv = options['architectures/armeabi-v7a'] && !archs.includes('arm') ? ", or for a TV that runs 32-bit code alone set arch: ['arm64', 'arm'] in crossbind.config.js" : '';
        throw new Error(`crossbind: select only ${abis.join(' and ')} in Godot's Android export preset ${preset.name}${forTv}.`);
    }
    if (options['apk_expansion/enable']) {
        throw new Error(`crossbind: export without APK expansion in Godot's Android export preset ${preset.name}.`);
    }
    const form = formOf({ preset, forms });
    if (!form) throw new Error(`crossbind: choose Export APK or Export AAB in Godot's Android export preset ${preset.name}.`);
    if (form === 'aab' && !options['gradle_build/use_gradle_build']) {
        throw new Error(`crossbind: an app bundle needs the Android build template and Use Gradle Build enabled in Godot's Android export preset ${preset.name}, or godot({ androidBundle: true }) with the stock template.`);
    }
    const format = FORMATS.indexOf(form);
    return {
        ...(number != null && number !== (options['version/code'] ?? 1) && { 'version/code': number }),
        ...(format !== (options['gradle_build/export_format'] ?? 0) && { 'gradle_build/export_format': format }),
        ...(needs.isSigned && options['package/signed'] === false && { 'package/signed': true }),
        ...(needs.targetSystem && options['gradle_build/use_gradle_build'] && options['gradle_build/target_sdk'] !== needs.targetSystem && { 'gradle_build/target_sdk': needs.targetSystem }),
    };
}

export function androidFacts({ project, preset, settings, buildType, name, ...asked }) {
    assertName(name);
    const options = { ...preset.options, ...androidExport({ preset, ...asked }) };
    // EditorExportPlatformAndroid::get_valid_basename strips non-identifiers and leading digits.
    const basename = (project.name ?? '').toLowerCase().replace(/[^a-z0-9_]/g, '').replace(/^\d+/, '') || 'noname';
    return {
        name: options['package/name'] || project.name,
        id: (options['package/unique_name'] ?? 'com.example.$genname').replaceAll('$genname', basename),
        version: options['version/name'] || versionOf(project.version),
        number: options['version/code'] ?? 1,
        isSigned: (options['package/signed'] ?? true) && hasKey({ project, preset, settings, buildType }),
        // The stock template keeps its own level, whatever the preset says.
        targetSystem: (options['gradle_build/use_gradle_build'] && options['gradle_build/target_sdk']) || undefined,
        icon: fileOf(project.root, options['launcher_icons/main_192x192'] || project.icon),
    };
}

// A project can request both machines. A desktop preset exports one of them.
export function desktopArch({ preset, platform, archs }) {
    const selected = cpuIn(preset);
    const arch = Object.keys(GODOT_ARCHS).find(key => GODOT_ARCHS[key] === selected);
    if (arch && archs.includes(arch)) return arch;
    const message = `crossbind: Godot preset ${preset.name} for ${platform} has binary_format/architecture="${selected}".`;
    if (!arch) throw new Error(`${message} Choose x86_64 or arm64 in Godot's export preset.`);
    throw new Error(`${message} The build selects ${archs.join(' and ')}. Use -a ${arch} or set arch: '${arch}' in crossbind.config.js.`);
}

export function desktopFacts({ project, preset, platform, archs, name }) {
    const cpu = cpuOf({ platform, arch: desktopArch({ preset, platform, archs }) });
    assertName(name);
    return {
        name: project.name, version: versionOf(project.version),
        executable: `${name}.${platform === 'windows' ? 'exe' : cpu}`,
        icon: fileOf(project.root, project.icon),
    };
}

export const macosSetIn = {
    id: `application/bundle_identifier ${PRESET}`,
    team: `codesign/apple_team_id ${PRESET}, or this machine's XCODE_DEVELOPMENT_TEAM`,
    icon: `application/icon ${PRESET}, or application/config/icon in Project Settings`,
    category: `application/app_category ${PRESET}`,
    version: `application/short_version ${PRESET}, or application/config/version in Project Settings`,
};

export const androidSetIn = {
    id: "package/unique_name in the project's Android export preset, in Godot's Project > Export",
    isSigned: "keystore/release in the project's Android export preset, or this machine's key with crossbind key create android",
    targetSystem: "gradle_build/target_sdk in the project's Android export preset, with Use Gradle Build",
};

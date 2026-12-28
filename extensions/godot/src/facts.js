import fs from 'node:fs';
import path from 'node:path';
import { cpuOf, GODOT_ARCHS } from './desktop.js';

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

// The CLI offers both machines by default. A desktop preset exports one of them.
export function desktopArch({ preset, platform, archs }) {
    const selected = preset.options['binary_format/architecture'] ?? 'x86_64';
    const cpus = archs.map(arch => cpuOf({ platform, arch }));
    const index = cpus.indexOf(selected);
    if (index < 0) throw new Error(`crossbind: Godot preset ${preset.name} has binary_format/architecture ${selected}, expected ${cpus.join(' or ')} for ${platform}.`);
    return archs[index];
}

export function desktopFacts({ project, preset, platform, archs, name }) {
    const cpu = cpuOf({ platform, arch: desktopArch({ preset, platform, archs }) });
    if (!name || /[<>:"/\\|?*]/.test(name) || ['.', '..'].includes(name)) throw new Error(`crossbind: invalid Godot executable name ${name}.`);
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

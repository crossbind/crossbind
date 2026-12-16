import { matrix } from '../config/targets.js';

// Preserve the order of the package and runtime lists still printed by the old commands.
const platformOrder = ['wasm', 'wasi', 'android', 'ios', 'darwin', 'linux', 'linuxmusl', 'win32'];
const runtimeOrder = ['node', 'native', 'app'];
export const TARGETS = [...new Set(matrix.map(job => job.target))].sort((a, b) =>
    platformOrder.indexOf(a.platform) - platformOrder.indexOf(b.platform)
    || runtimeOrder.indexOf(a.runtimeEnv) - runtimeOrder.indexOf(b.runtimeEnv));
export const PLATFORMS = [...new Set(TARGETS.map(target => target.platform))];

// The desktop platforms, where a library's build makes the archives apps link into Node.js addons and executables.
export const DESKTOP_PLATFORMS = ['darwin', 'linux', 'linuxmusl', 'win32'];

// Built only when named with -p: a plain `crossbind build` keeps producing what it did before native Node.js addons
// existed, and builds no WASI command, which a project's libraries and extensions need not build.
export const OPT_IN_PLATFORMS = [...DESKTOP_PLATFORMS, 'wasi'];

// Built on the host itself: Apple's linker and SDKs exist in no toolchain image.
export const HOST_BUILT_PLATFORMS = ['ios', 'darwin'];

// The runtime environment names the binary a build makes; on android and ios React Native links
// the archives, and the app is the one binary.
export const runtimeEnvsOf = (platform) => [
    ...new Set(TARGETS.filter((target) => target.platform === platform && target.runtimeEnv).map((target) => target.runtimeEnv)),
];

export const RUNTIME_ENVS = [...new Set(TARGETS.map((target) => target.runtimeEnv).filter(Boolean))];

// A build makes only the binaries it is asked for: -e first, then the config's target.runtimeEnv.
// Bundler plugins ask through getTargetParams instead.
export function selectRuntimeEnvs(cliRuntimeEnvs, configRuntimeEnv) {
    if (cliRuntimeEnvs?.length) return cliRuntimeEnvs;
    return configRuntimeEnv ? [configRuntimeEnv] : [];
}

export function targetPathOf(target) {
    return `${target.platform}-${target.arch}-${target.runtime}-${target.buildType}`;
}

// The release build of a target, whose prebuilts a debug build of it falls back to.
export const releaseTargetOf = (target) => ({ ...target, buildType: 'release', path: target.releasePath });

// Every platform/arch addon of one build type sits next to a single loader, which fills in
// {platform} and {arch} from the running process. The loader is CommonJS whatever the package
// "type" says, since it needs __dirname and process.dlopen.
export function nodeAddonNamesOf(target, projectName) {
    const suffix = target.buildType === 'debug' ? '.debug' : '';
    const addonPattern = `${projectName}.{platform}-{arch}${suffix}.node`;
    return {
        addonPattern,
        addonName: addonPattern.replace('{platform}', target.platform).replace('{arch}', target.arch),
        jsName: `${projectName}.native${suffix}.cjs`,
    };
}

// A wasi build is one component, with no JS glue: the command keeps the plain name, an http component adds its own.
export const wasiNamesOf = (target, projectName) => ({
    wasmName: `${projectName}-${targetPathOf(target)}${target.runtimeEnv === 'http' ? '.http' : ''}.wasm`,
});

// One app per platform, arch and build type, and one page runtime per build type for all of them. A macOS app is a
// bundle; a Linux app a directory; an iOS or Android one what its SDK or ABI brings to the app's Xcode or Gradle
// project.
export function appNamesOf(target, projectName) {
    const suffix = target.buildType === 'debug' ? '.debug' : '';
    return {
        appName: `${projectName}.${target.platform}-${target.arch}${suffix}${target.platform === 'darwin' ? '.app' : ''}`,
        appJsName: `${projectName}.app${suffix}.js`,
    };
}

// One executable per platform, arch and build type, named like the addons it replaces.
export function nativeCommandNamesOf(target, projectName) {
    const suffix = target.buildType === 'debug' ? '.debug' : '';
    const extension = target.platform === 'win32' ? '.exe' : '';
    return { commandName: `${projectName}.${target.platform}-${target.arch}${suffix}${extension}` };
}

export function filterTargetSpecs(targetSpecs, target) {
    return targetSpecs?.filter(t => (
        (!t.platform || t.platform === target.platform)
        && (!t.arch || t.arch === target.arch)
        && (!t.runtime || t.runtime === target.runtime)
        && (!t.buildType || t.buildType === target.buildType)
        && (!t.runtimeEnv || t.runtimeEnv === target.runtimeEnv)
    ))?.map(t => (typeof t?.specs === 'function' ? t.specs(target) : t?.specs))?.filter(t => t) || [];
}

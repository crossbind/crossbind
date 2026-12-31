import { iosHostFlags } from './iosHostFlags.js';
import { builtins } from '../product/builtins.js';
import { filesUnder } from '../utils/hostInputs.js';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { rollup } from 'rollup';
import { nodeResolve } from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';
import virtual from '@rollup/plugin-virtual';
import {
    activityTypeOwners, androidAppId, appBackgroundColor, appCategory, appCopyright, appDarkBackgroundColor,
    appDisplayName, appEncryption, appFiles, appHeader, appId, appLanguages, appPermissions, appPrivacy, appUrlSchemes,
    appleInfoTexts, appleLanguageKeys, archiveSources,
    carriedFilesOf, copyCarriedFiles, extensionCmakeArgs, extensionPart, fileTypeOwners, findFiles, getContentHash,
    getFilesFingerprint, iosAppGroup, iosMultipleWindows, linkOwners, macDocumentTypes, macEntitlements,
    macMinimumVersion, mergedEntitlements, mergedPlist, mergedPrivacy, prohibitedLines, registrationSource, shortcutItemOwners,
    suppressNodeBuiltinWarnings, unreasonedApis, unreasonedWarning, urlSchemeOwners, usageDescriptions, writeIfChanged,
    appConfig, host,
} from '../crossbind.js';
import writeXcodeProject, { HERMES_SLICES, writeInfoTexts } from './xcodeProject.js';
import writeGradleProject, { androidPermissions } from './gradleProject.js';
import { packageAndroidRelease } from './androidGradle.js';
import { TV_MIN_SDK, TV_OUTPUT, isTv } from '../utils/androidTv.js';
import { compileSwift, swiftLinkArgs } from './appSwift.js';
import { unpackPackages } from './linuxPackages.js';
import { APPLE_SIGNING, appleSigning, notarizeApp } from './appleSigning.js';
import { windowsSigner } from '@crossbind/extension-windows/signing';
import { xmlPlist } from '../utils/plist.js';
import { androidIcons, iosIcon, linuxIcon, macIcon, readAppIcon, readBanner, windowsIcon } from '../utils/appIcon.js';
import resolveAppHostRoot, { resolveAppEmbindJsiRoot } from '../utils/resolveAppHost.js';
import resolveHermes, { HERMES } from '../utils/hermes.js';
import extensionsInApp from './extensionsInApp.js';

const cpuCount = Math.max(1, os.cpus().length - 1);
const BRIDGE = 'AppBridge';
const LINUX_MULTIARCH = { x64: 'x86_64-linux-gnu', arm64: 'aarch64-linux-gnu' };
// Where the android-app, linux and windows images keep the Hermes of the release crossbind pins.
const IMAGE_HERMES = `/opt/crossbind/hermes/${HERMES.version}`;

// What the app's extensions add to an app of this platform.
const extensionsOf = (platform) => extensionPart(extensionsInApp(platform), platform);

// The App Group an iOS app shares with the targets of its extensions' that ask for one, or none; app({ ios: { appGroup } }) is
// checked all the same.
function appGroupOf(platform, extensions) {
    if (platform !== 'ios') return null;
    const group = iosAppGroup(appConfig());
    return extensions.targets.some(({ appGroup }) => appGroup) ? group : null;
}

// Where an app keeps its executable and its files: a macOS bundle, a Linux or Windows directory, or the app folder of an
// iOS app's Xcode project or of an Android app's Gradle project, which link the executable themselves.
export function appLayout(target) {
    const { name } = appConfig().general;
    if (target.platform === 'darwin') return { executable: `Contents/MacOS/${name}`, resources: 'Contents/Resources' };
    if (target.platform === 'ios') return { executable: null, resources: 'app' };
    if (target.platform === 'android') return { executable: null, resources: 'app/src/main/assets/app' };
    return { executable: target.platform === 'win32' ? `${name}.exe` : name, resources: 'resources' };
}

// The name a bundler gives the app beside the page it built. An iOS app is one Xcode project for both SDKs, and an
// Android app one Gradle project for both ABIs.
export function appOutputName(target) {
    const { name } = appConfig().general;
    if (target.platform === 'darwin') return `${name}.app`;
    if (isTv(target)) return `${name}-${TV_OUTPUT}`;
    if (['ios', 'android'].includes(target.platform)) return `${name}-${target.platform}`;
    return `${name}-${target.platform}-${target.arch}`;
}

// An Android, Linux or Windows app builds in one of crossbind's images, which a local or remote runner does not have.
export function assertAppRunner(target) {
    if (['darwin', 'ios'].includes(target.platform)) return;
    const runner = host().runner();
    if (runner.runner?.usesDocker) return;
    const app = { android: 'an Android', win32: 'a Windows' }[target.platform] ?? 'a Linux';
    throw new Error(`crossbind: ${app} app builds in crossbind's ${host().container.role(target)} image, which RUNNER=${runner.name} does not use. Build it with RUNNER=docker.`);
}

// The Apple team that signs an iOS app: the project's app({ team }), else the machine's XCODE_DEVELOPMENT_TEAM, else none.
export function appTeam() {
    const team = appConfig().app.team ?? appConfig().system.XCODE_DEVELOPMENT_TEAM ?? '';
    if (team && !/^[A-Z0-9]{10}$/.test(team)) {
        throw new Error(`crossbind: ${JSON.stringify(team)} (app({ team }) or XCODE_DEVELOPMENT_TEAM) is no Apple team id, which is ten capital letters and digits.`);
    }
    return team;
}

// Apple takes dot-separated integers alone as an app's version.
export const appVersion = () => (appConfig().package?.version ?? '1.0.0').replace(/[-+].*$/, '');

const BUILD_NUMBER = 'CROSSBIND_APP_BUILD_NUMBER';
// Google Play takes no larger version code.
export const MAX_VERSION_CODE = 2100000000;

// The number CI or an upload gives a build, which iOS takes as its build and Android as its version code:
// CROSSBIND_APP_BUILD_NUMBER, a whole number both stores take, else none.
export function appBuildNumber(env = process.env) {
    const value = env === process.env && appConfig().number != null ? String(appConfig().number) : env[BUILD_NUMBER];
    if (!value) return null;
    if (!/^[1-9]\d*$/.test(value) || Number(value) > MAX_VERSION_CODE) {
        throw new Error(`crossbind: ${BUILD_NUMBER} ${JSON.stringify(value)} is no build number, which is a whole number from 1 to ${MAX_VERSION_CODE}, as both stores take.`);
    }
    return Number(value);
}

// Android takes any name for an app's version, and a positive integer that grows from release to release as its code:
// the build number, else one made of the version's numbers.
export function androidVersion(env = process.env) {
    const [major = 0, minor = 0, patch = 0] = appVersion().split('.').map(Number);
    return { name: appConfig().package?.version ?? '1.0.0', code: appBuildNumber(env) ?? Math.max(1, major * 1000000 + minor * 1000 + patch) };
}

// What a host compiles and links against beside the project's archives: Hermes, on Linux WebKitGTK and on Windows the
// WebView2 SDK's headers. Apple's Hermes is React Native's release on this machine; the others are in the image the host
// builds in, android-app, linux or windows, whose reference stands for them in the fingerprint. An Android host shares
// the C++ runtime of Hermes' libraries.
async function hostInputs(target) {
    if (['darwin', 'ios'].includes(target.platform)) {
        const hermes = await resolveHermes();
        return { hermes, cmakeArgs: [], inputs: [hermes] };
    }
    assertAppRunner(target);
    const inputs = [host().container.image(host().container.role(target), target.platform === 'android' ? 'linux/amd64' : undefined)];
    if (target.platform === 'android') {
        // Linked against the oldest Android it runs on, whose libraries lack what a newer one has.
        return { hermes: `${IMAGE_HERMES}/android`, cmakeArgs: isTv(target) ? [`-DCROSSBIND_ANDROID_PLATFORM=android-${TV_MIN_SDK}`] : [], inputs };
    }
    if (target.platform === 'win32') {
        return { hermes: `${IMAGE_HERMES}/win32-${target.arch}`, cmakeArgs: ['-DCROSSBIND_WEBVIEW2_INCLUDE=/opt/crossbind/webview2/include'], inputs };
    }
    return {
        hermes: `${IMAGE_HERMES}/linux-${target.arch}`,
        cmakeArgs: [
            `-DCROSSBIND_GTK_SYSROOT=/opt/crossbind/webkitgtk/${LINUX_MULTIARCH[target.arch]}`,
            `-DCROSSBIND_GTK_MULTIARCH=${LINUX_MULTIARCH[target.arch]}`,
        ],
        inputs,
    };
}

export async function bundle(input, file, plugins, format = 'iife') {
    const build = await rollup({ input, plugins, onwarn: suppressNodeBuiltinWarnings });
    await build.write({ file, format });
    await build.close();
}

// @crossbind/extension-app/page as the page of an origin an extension serves imports it, which the host answers at /__crossbind/app.js
// from the file of this name beside its bytecode, in a built app and a development session alike: the app's own version,
// whatever the page's source holds. It bundles the host's scripts, @crossbind/core-app-page and the page side of each of
// crossbind's own extensions.
const SERVED_PAGE_API = 'served-page.js';
const servedPageApiInputs = () => [
    fileURLToPath(import.meta.resolve('@crossbind/core-app-page')), ...builtins().map(({ root }) => `${root}/page.js`),
];

// A development build claims no scheme, no file type and no user activity: the built app, of the same id, owns them, and
// a link it opens shows its own page.
const urlSchemesOf = (target) => (target.buildType === 'release' ? appUrlSchemes(appConfig()) : []);
const fileTypesOf = (target) => (target.buildType === 'release' ? fileTypeOwners(appConfig()) : []);
const activityTypesOf = (target) => (target.buildType === 'release' ? activityTypeOwners(appConfig()).map(({ type }) => type) : []);

// The app's Info.plist, with the keys its extensions give.
const infoPlist = (name, version, hasIcon, urlSchemes, fileTypes, activityTypes) => xmlPlist(mergedPlist({
    CFBundleDisplayName: appDisplayName(appConfig()),
    ...(fileTypes.length > 0 ? { CFBundleDocumentTypes: macDocumentTypes(fileTypes) } : {}),
    CFBundleExecutable: name,
    // Contents/Resources/icon.icns.
    ...(hasIcon ? { CFBundleIconFile: 'icon' } : {}),
    CFBundleIdentifier: appId(appConfig()),
    CFBundleName: appDisplayName(appConfig()),
    CFBundlePackageType: 'APPL',
    CFBundleShortVersionString: version,
    ...(urlSchemes.length > 0 ? { CFBundleURLTypes: [{ CFBundleURLName: appId(appConfig()), CFBundleURLSchemes: urlSchemes }] } : {}),
    // The build number CI or an upload gives, as iOS takes it, else the version.
    CFBundleVersion: String(appBuildNumber() ?? version),
    ...(appEncryption(appConfig()) === null ? {} : { ITSAppUsesNonExemptEncryption: appEncryption(appConfig()) }),
    ...(appCategory(appConfig()) ? { LSApplicationCategoryType: appCategory(appConfig()).darwin } : {}),
    LSMinimumSystemVersion: macMinimumVersion(appConfig(), host().minimum('macos')),
    NSPrincipalClass: 'NSApplication',
    NSHighResolutionCapable: true,
    // The app menu's About item shows it.
    ...(appCopyright(appConfig()) ? { NSHumanReadableCopyright: appCopyright(appConfig()) } : {}),
    ...(activityTypes.length > 0 ? { NSUserActivityTypes: activityTypes } : {}),
    ...appleLanguageKeys(appConfig()),
    ...usageDescriptions(appConfig(), 'darwin'),
}, extensionsOf('darwin').plist));

// The app's own files, as app({ files }) lists them, by the project's folder.
const ownFiles = () => ({ root: appConfig().paths.project, paths: appFiles(appConfig()) });

// The host's bytecode, with the page API beside it, and the data the packages ship, beside the page's folder.
function copyAppFiles(dir, hbc, target) {
    fs.mkdirSync(`${dir}/page`, { recursive: true });
    fs.copyFileSync(hbc, `${dir}/host.hbc`);
    fs.copyFileSync(`${path.dirname(hbc)}/${SERVED_PAGE_API}`, `${dir}/${SERVED_PAGE_API}`);
    Object.entries(host().data(target)).forEach(([source, dataName]) => {
        if (fs.existsSync(source)) fs.cpSync(source, `${dir}/data/${dataName}`, { recursive: true });
    });
    copyCarriedFiles(dir, extensionsOf(target.platform).files, ownFiles());
}

// Everything but the page: the host and the app's files, its icon, and on macOS Hermes beside them. A Windows host
// carries its icon itself.
function assembleApp(target, { executable, hbc, hermes, icon }) {
    const app = `${appConfig().paths.build}/${target.appName}`;
    const { name } = appConfig().general;
    const layout = appLayout(target);
    fs.rmSync(app, { recursive: true, force: true });
    fs.mkdirSync(path.dirname(`${app}/${layout.executable}`), { recursive: true });
    fs.copyFileSync(executable, `${app}/${layout.executable}`);
    copyAppFiles(`${app}/${layout.resources}`, hbc, target);
    if (target.platform === 'linux' && icon) fs.writeFileSync(`${app}/${layout.resources}/icon.png`, linuxIcon(icon));
    if (target.platform !== 'darwin') return;
    fs.writeFileSync(`${app}/Contents/Info.plist`, infoPlist(name, appVersion(), Boolean(icon), urlSchemesOf(target), fileTypesOf(target), activityTypesOf(target)));
    if (icon) fs.writeFileSync(`${app}/Contents/Resources/icon.icns`, macIcon(icon));
    writeInfoTexts(`${app}/Contents/Resources`, appleInfoTexts(appConfig(), 'darwin', extensionsOf('darwin').localizedPlist));
    const framework = `${app}/Contents/Frameworks/hermesvm.framework`;
    fs.cpSync(`${hermes}/Library/Frameworks/macosx/hermesvm.framework`, framework, { recursive: true, verbatimSymlinks: true });
    // The release carries Intel and Apple silicon; an app of one arch needs its own half.
    const library = `${framework}/Versions/Current/hermesvm`;
    host().run(null, ['lipo', library, '-thin', target.arch === 'x64' ? 'x86_64' : 'arm64', '-output', `${library}.thin`], null, target);
    fs.renameSync(`${library}.thin`, library);
}

// What an iOS SDK target brings to the app's Xcode project: the host and the archives it links, copied beside a link
// line that names them under {lib}, its slice of Hermes, and the app's files.
function assembleIosPart(target, { library, linkArgs, hbc, hermes }) {
    const part = `${appConfig().paths.build}/${target.appName}`;
    fs.rmSync(part, { recursive: true, force: true });
    fs.mkdirSync(`${part}/lib`, { recursive: true });
    let count = 0;
    const place = (file) => {
        const name = `${count++}-${path.basename(file)}`;
        fs.copyFileSync(file, `${part}/lib/${name}`);
        return `{lib}/${name}`;
    };
    const args = [`-Wl,-force_load,${place(library)}`, ...linkArgs.map((arg) => {
        const archive = arg.match(/^(-Wl,-force_load,)?(\/.+\.a)$/);
        if (archive) return `${archive[1] ?? ''}${place(archive[2])}`;
        if (arg.endsWith('.a')) throw new Error(`crossbind: the iOS app cannot take ${arg} into its Xcode project, as it names no absolute path.`);
        return arg;
    })];
    fs.writeFileSync(`${part}/link.json`, JSON.stringify(args, null, 2));
    fs.cpSync(`${hermes}/Library/Frameworks/universal/hermesvm.xcframework/${HERMES_SLICES[target.arch]}/hermesvm.framework`,
        `${part}/hermesvm.framework`, { recursive: true, verbatimSymlinks: true });
    copyAppFiles(`${part}/app`, hbc, target);
}

// What an Android ABI target brings to the app's Gradle project: the host, the libraries beside it and the packages'
// shared libraries it links, and the app's files. A release's host build left the packages' libraries stripped beside
// the host, and every library as linked in symbols/.
function assembleAndroidPart(target, { libDir, sharedLibs, hbc }) {
    const part = `${appConfig().paths.build}/${target.appName}`;
    fs.rmSync(part, { recursive: true, force: true });
    fs.mkdirSync(`${part}/lib`, { recursive: true });
    const shipped = sharedLibs.map((file) => (fs.existsSync(`${libDir}/${path.basename(file)}`) ? `${libDir}/${path.basename(file)}` : file));
    [...['libcrossbind_app.so', 'libjsi.so', 'libc++_shared.so'].map((file) => `${libDir}/${file}`), ...shipped]
        .forEach((file) => fs.copyFileSync(file, `${part}/lib/${path.basename(file)}`));
    if (fs.existsSync(`${libDir}/symbols`)) fs.cpSync(`${libDir}/symbols`, `${part}/symbols`, { recursive: true });
    copyAppFiles(`${part}/app`, hbc, target);
}

// The container that signs a Windows app sees the project's base alone.
function assertUnderBase(app, target) {
    if (host().container.sees(app)) return;
    throw new Error(`crossbind: the Windows app ${app} is outside ${appConfig().paths.base}, the project's base and all the ${host().container.role(target)} container sees. Build the app into a directory under it.`);
}

// Apple silicon runs signed code only, and a bundle's signature covers every file in it, so an app is signed once the
// page is in: with the Developer ID the environment names, in the hardened runtime notarizing asks for, or else ad hoc,
// which runs on the machine that built it.
function signApp(app, target, signing) {
    const sign = signing ? ['--sign', signing.identity, '--options', 'runtime', '--timestamp'] : ['--sign', '-', '--timestamp=none'];
    host().run(null, ['codesign', '--force', ...sign, `${app}/Contents/Frameworks/hermesvm.framework`], null, target);
    // The hardened runtime keeps the app from the devices of app({ permissions }) unless its signature claims them, and
    // app({ macos: { sandbox } }) puts it in the App Sandbox, beside what its extensions claim.
    const claims = mergedEntitlements([...macEntitlements(appConfig()), ...extensionsOf('darwin').entitlements]);
    const entitlements = Object.keys(claims).length > 0 ? `${appConfig().paths.build}/${path.basename(app)}.entitlements` : null;
    if (entitlements) fs.writeFileSync(entitlements, xmlPlist(claims));
    host().run(null, ['codesign', '--force', ...sign, ...(entitlements ? ['--entitlements', entitlements] : []), app], null, target);
}

// A Windows app is signed before its zip and its setup program are made of it; one with its page that is not, the build
// says SmartScreen warns of.
function signWindowsApp(app, target, page, settings, execute) {
    assertUnderBase(app, target);
    const signer = windowsSigner(settings ?? {});
    if (signer) execute(['sh', signer.script, path.join(app, appLayout(target).executable)], { ...signer.options, in: app });
    else if (page) console.warn(`crossbind: ${path.basename(app)} is not signed, so SmartScreen warns of it and of its setup program once they are downloaded. Set CROSSBIND_WINDOWS_SIGNING_STORETYPE and the key it names to sign them with Authenticode.`);
}

// A macOS app with its page is the one that ships: Apple notarizes it, or the build says why another Mac refuses it.
function shipMacApp(app, signing) {
    const notarize = `${APPLE_SIGNING.key}, ${APPLE_SIGNING.keyId} and ${APPLE_SIGNING.issuer}, or crossbind config set APPLE_API_KEY and APPLE_API_ISSUER, to have Apple notarize it`;
    if (signing?.notary) notarizeApp(app, signing.notary);
    else if (signing) console.warn(`crossbind: ${path.basename(app)} is signed with your Developer ID but not notarized, so another Mac opens it only once its user allows it in System Settings. Set ${notarize}.`);
    else console.warn(`crossbind: ${path.basename(app)} is signed ad hoc, which opens it on this Mac alone. Set ${APPLE_SIGNING.identity} to sign it with your Developer ID, and ${notarize}.`);
}

// App Store Connect refuses an iOS app whose archives call required reason API without app({ privacy })'s reasons; the build
// names them, from the archives a device gets.
function warnUnreasonedApis(project, privacy) {
    const device = `${project}/lib/iphoneos`;
    if (!fs.existsSync(device)) return;
    const archives = fs.readdirSync(device).filter((file) => file.endsWith('.a')).map((file) => `${device}/${file}`);
    const warning = unreasonedWarning(unreasonedApis(archives, privacy));
    if (warning) console.warn(warning);
}

// One app per platform, arch and build type, and one page runtime per build type for all of them. A macOS app is a
// bundle; a Linux app a directory; an iOS or Android one what its SDK or ABI brings to the app's Xcode or Gradle
// project.
export function appNamesOf(target, projectName) {
    const suffix = target.buildType === 'debug' ? '.debug' : '';
    return {
        appName: `${projectName}.${isTv(target) ? TV_OUTPUT : target.platform}-${target.arch}${suffix}${target.platform === 'darwin' ? '.app' : ''}`,
        appJsName: `${projectName}.app${suffix}.js`,
    };
}

export const DESKTOP_PLATFORMS = { darwin: 'macos', linux: 'linux', win32: 'windows' };

// Where a build without a bundler puts an app: under its own name, or for iOS and Android as the project of its build
// type.
export function appOutputPath(target) {
    const { output } = appConfig().paths;
    if (!['ios', 'android'].includes(target.platform)) return `${output}/${target.appName}`;
    return `${output}/${appOutputName(target)}${target.buildType === 'debug' ? '.debug' : ''}`;
}

// The app that runs, as in `app dev`, may be where the next one goes. Windows does not delete a program that runs but
// moves its folder. So the next app is copied beside the one before, which then moves aside, marked, for the next to
// take its place; if it cannot, the one before goes back. A marked folder is deleted once its executable can be: at
// once elsewhere, on Windows once its app has closed.
const SET_ASIDE = '.crossbind-set-aside';

function replaceApp(to, built, executable) {
    fs.mkdirSync(path.dirname(to), { recursive: true });
    const next = fs.mkdtempSync(`${to}.next-`);
    let aside = null;
    try {
        // mkdtemp's folder opens to its owner alone, which a package would install for every user.
        fs.chmodSync(next, fs.statSync(built).mode);
        fs.cpSync(built, next, { recursive: true, verbatimSymlinks: true });
        if (fs.existsSync(to)) {
            let n = 1;
            while (fs.lstatSync(`${to}.old-${n}`, { throwIfNoEntry: false })) n += 1;
            aside = `${to}.old-${n}`;
            fs.renameSync(to, aside);
        }
        fs.renameSync(next, to);
    } catch (error) {
        if (aside && !fs.existsSync(to)) fs.renameSync(aside, to);
        fs.rmSync(next, { recursive: true, force: true });
        throw error;
    }
    if (aside) fs.writeFileSync(path.join(aside, SET_ASIDE), '');
    removeSetAside(to, executable);
}

// Only a folder a publish marked, and never a link, whatever its name.
function removeSetAside(to, executable) {
    const prefix = `${path.basename(to)}.old-`;
    for (const entry of fs.readdirSync(path.dirname(to))) {
        const folder = path.join(path.dirname(to), entry);
        if (!entry.startsWith(prefix) || !/^\d+$/.test(entry.slice(prefix.length))) continue;
        if (!fs.lstatSync(folder).isDirectory() || !fs.existsSync(path.join(folder, SET_ASIDE))) continue;
        try {
            fs.rmSync(path.join(folder, executable), { force: true });
            fs.rmSync(folder, { recursive: true, force: true });
        } catch (error) {
            if (!['EPERM', 'EBUSY'].includes(error.code)) throw error;
        }
    }
}

// Each output supplies the SDKs or ABIs selected for this assembly.
export function publishApp(target, { to = appOutputPath(target), page = null, group = [], run: merge, needs, settings } = {}) {
    const pieces = () => group.map(({ arch, appName }) => ({ arch, dir: appConfig().paths.build + '/' + appName }));
    const built = `${appConfig().paths.build}/${target.appName}`;
    if (target.platform === 'ios') {
        const parts = pieces().map(({ arch, dir }) => ({ sdk: arch, dir }));
        const icon = readAppIcon(appConfig());
        const ownPrivacy = appPrivacy(appConfig());
        const build = appBuildNumber();
        // The app's own options are checked first, then what its extensions add.
        const options = {
            parts, identity: { id: appId(appConfig()), team: appTeam() }, label: appDisplayName(appConfig()), version: appVersion(),
            build: build === null ? appVersion() : String(build), icon: icon && iosIcon(icon), urlSchemes: appUrlSchemes(appConfig()),
            fileTypes: fileTypeOwners(appConfig()), links: linkOwners(appConfig()).map(({ link }) => link),
            activityTypes: activityTypeOwners(appConfig()).map(({ type }) => type), shortcutItems: shortcutItemOwners(appConfig()),
            background: appBackgroundColor(appConfig()), darkBackground: appDarkBackgroundColor(appConfig()), usage: usageDescriptions(appConfig(), 'ios'),
            encryption: appEncryption(appConfig()), multipleWindows: iosMultipleWindows(appConfig()), languageKeys: appleLanguageKeys(appConfig()),
        };
        const extensions = extensionsOf('ios');
        const privacy = mergedPrivacy(ownPrivacy, extensions.privacy);
        writeXcodeProject(to, {
            ...options, infoTexts: appleInfoTexts(appConfig(), 'ios', extensions.localizedPlist),
            privacy, entitlements: mergedEntitlements(extensions.entitlements), plist: extensions.plist, targets: extensions.targets,
            swiftPackages: extensions.swiftPackages, xcodeSources: extensions.xcodeSources,
            appGroup: appGroupOf('ios', extensions), isDevelopment: target.buildType === 'debug',
        });
        if (target.buildType === 'release') warnUnreasonedApis(to, privacy);
    } else if (target.platform === 'android') {
        const icon = readAppIcon(appConfig());
        const options = {
            parts: pieces(), id: androidAppId(appConfig()), label: appDisplayName(appConfig()), version: androidVersion(), icons: icon && androidIcons(icon),
            urlSchemes: appUrlSchemes(appConfig()), background: appBackgroundColor(appConfig()), darkBackground: appDarkBackgroundColor(appConfig()),
            permissions: Object.keys(appPermissions(appConfig())), languages: appLanguages(appConfig()),
            fileTypes: fileTypeOwners(appConfig()), links: linkOwners(appConfig()).map(({ link }) => link), shortcutItems: shortcutItemOwners(appConfig()),
        };
        const extensions = extensionsOf('android');
        writeGradleProject(to, {
            ...options, banner: isTv(target) ? readBanner(extensions.tv.banner, appConfig().paths.project) : null, java: extensions.java, extensionPermissions: extensions.permissions, manifests: extensions.manifests, resources: extensions.resources, assets: extensions.assets, maven: extensions.maven,
            cleartext: extensions.cleartext, strings: extensions.strings, window: extensions.window, targetSystem: needs?.targetSystem,
        });
        prohibitedLines(extensions.prohibited, [['app({ permissions })', androidPermissions(options.permissions)], ...extensions.permissionOwners]).forEach((line) => console.warn(line));
    } else if (path.resolve(to) !== path.resolve(built)) {
        replaceApp(to, built, appLayout(target).executable);
        if (target.platform === 'darwin' && group?.length > 1) {
            for (const file of [appLayout(target).executable, 'Contents/Frameworks/hermesvm.framework/Versions/Current/hermesvm']) {
                merge(['lipo', '-create', ...pieces().map(({ dir }) => dir + '/' + file), '-output', to + '/' + file]);
            }
        }
    }
    if (page) {
        fs.readdirSync(page).forEach((entry) => {
            fs.cpSync(`${page}/${entry}`, `${to}/${appLayout(target).resources}/page/${entry}`, { recursive: true });
        });
    }
    if (target.platform === 'darwin') {
        const env = settings ? Object.fromEntries(Object.values(APPLE_SIGNING).map(name => [name, settings[name.slice('CROSSBIND_'.length)]])) : process.env;
        const signing = needs?.isSigned === false ? null : appleSigning(env, appConfig().system);
        signApp(to, target, signing);
        if (page) shipMacApp(to, signing);
    } else if (target.platform === 'android' && target.buildType === 'release') {
        packageAndroidRelease(to, settings);
    }
    if (target.platform === 'win32' && needs?.isSigned !== false) signWindowsApp(to, target, page, settings, merge);
    return to;
}

// Builds an app's host from the project's archives and the given bridges, its Hermes bytecode and the page runtime the
// page loads as crossbind.js, and puts them into an app without a page.
export default async function buildApp(target, { bridges = [], force = false, nativePart } = {}) {
    if (['darwin', 'ios'].includes(target.platform) && process.platform !== 'darwin') {
        host().logger.info(`[${target.path}] app skipped (macOS and iOS apps build on a macOS host)`);
        return false;
    }
    const staticlibSkip = host().skip(target, 'app');
    if (staticlibSkip) {
        host().logger.info(staticlibSkip);
        return false;
    }
    // A desktop host's title and window, a Windows one's version, the app's icon and its extensions with their options, as
    // where the page opens files: a bad app({ … }) stops the build before anything compiles.
    const icon = readAppIcon(appConfig());
    const extensions = extensionsOf(target.platform);
    const hasPush = extensions.entitlements.some(([, entitlements]) => Object.hasOwn(entitlements, 'aps-environment'));
    const header = appHeader(appConfig(), target.platform, appGroupOf(target.platform, extensions), hasPush, nativePart);
    const carried = carriedFilesOf(extensions.files, ownFiles());
    const carriedPaths = new Set(carried);
    // Whether the extension that owns a launch has native code, or for the app's own one that holds the role.
    const hasNative = (extension, role) => extensions.native.some(({ name, roles }) => (extension === null ? roles.includes(role) : name === extension));
    // A desktop's system hands an app no https link: its owners there are those with native code, whose onOpenUrl a
    // phone's code may share.
    const isPhone = ['ios', 'android'].includes(target.platform);
    const links = linkOwners(appConfig()).filter(({ extension }) => isPhone || hasNative(extension, 'links'));
    // Another system continues no user activity: its owners there are those with native code, whose onUserActivity
    // Apple's code may share.
    const isApple = ['darwin', 'ios'].includes(target.platform);
    const activities = activityTypeOwners(appConfig()).filter(({ extension }) => isApple || hasNative(extension, 'activities'));
    // A desktop has no quick actions either.
    const shortcuts = shortcutItemOwners(appConfig()).filter(({ extension }) => isPhone || hasNative(extension, 'shortcuts'));
    const registration = registrationSource(extensions.native, urlSchemeOwners(appConfig()), fileTypeOwners(appConfig()), links, activities, shortcuts);

    const buildType = target.buildType === 'release' ? 'Release' : 'Debug';
    const { build } = appConfig().paths;
    const appHostRoot = resolveAppHostRoot();
    const jsiRoot = resolveAppEmbindJsiRoot();
    const { hermes, cmakeArgs, inputs } = await hostInputs(target);

    // The bridges compile against the embind runtime, which speaks the JSI of the Hermes the host links. Android's
    // Hermes comes without JSI's headers, which the host package has from the same release.
    const headerDirs = [`${jsiRoot}/cpp/src`, `${hermes}/include`, ...(target.platform === 'android' ? [`${appHostRoot}/third_party/jsi/include`] : [])];
    host().compile(target, BRIDGE, {
        bridges, headerDirs,
        // Headers in the image count by their path, which names the Hermes release.
        inputs: headerDirs.flatMap((dir) => (fs.existsSync(dir) ? findFiles('**/*.h', { cwd: dir }) : [dir])),
    });
    const { libs, linkArgs, extraSources } = host().linkInputs(target, { bridge: BRIDGE, isMachO: ['darwin', 'ios'].includes(target.platform) });
    const sharedLibs = libs.filter((lib) => lib.endsWith('.so'));
    // The extensions' sources compile with the host, which links what they need: a framework on macOS, a library elsewhere.
    // An iOS host is a static library, whose frameworks the app's Xcode project links.
    const hostLinkArgs = [...linkArgs, ...(target.platform === 'darwin' ? extensions.frameworks.map((framework) => `-framework ${framework}`) : extensions.libraries)];

    const fingerprintFile = `${build}/${target.appName}.fingerprint`;
    const fingerprint = getContentHash(JSON.stringify({
        builder: getFilesFingerprint([fileURLToPath(import.meta.url), fileURLToPath(new URL('../utils/appIcon.js', import.meta.url))]),
        header,
        // A desktop app carries its icon; an iOS or Android one gets it as its project is written.
        icon: ['ios', 'android'].includes(target.platform) ? null : icon?.hash ?? null,
        // A macOS app's bundle takes its id, name and version from it.
        infoPlist: target.platform === 'darwin'
            ? infoPlist(appConfig().general.name, appVersion(), Boolean(icon), urlSchemesOf(target), fileTypesOf(target), activityTypesOf(target)) : null,
        hermes: HERMES.version,
        inputs,
        linkArgs,
        libs: libs.map((lib) => {
            const stat = fs.existsSync(lib) ? fs.statSync(lib) : null;
            return { lib, size: stat ? stat.size : null, mtimeMs: stat ? stat.mtimeMs : null };
        }),
        env: host().environment(target),
        data: host().data(target),
        // What the app carries, by its size and time, as a large model would take long to read at each build.
        carried: carried.map((file) => {
            const stat = fs.statSync(file);
            return { file, size: stat.size, mtimeMs: stat.mtimeMs };
        }),
        version: appConfig().package?.version,
        runtime: getFilesFingerprint(filesUnder([
            `${appHostRoot}/cpp`, `${appHostRoot}/js`, `${appHostRoot}/third_party`, `${jsiRoot}/cpp/src`, `${jsiRoot}/js`,
            host().adapters,
        ])),
        pageApi: getFilesFingerprint(servedPageApiInputs()),
        extraSources: getFilesFingerprint(extraSources),
        // An iOS app's frameworks reach its Xcode project through what the host's build writes.
        extensions: {
            registration,
            files: getFilesFingerprint(filesUnder(extensions.roots).filter((file) => !carriedPaths.has(path.resolve(file)))),
            compiled: extensions.compiled,
            link: hostLinkArgs.slice(linkArgs.length),
            frameworks: extensions.frameworks,
        },
    }));
    const isChanged = !fs.existsSync(fingerprintFile) || fs.readFileSync(fingerprintFile, { encoding: 'utf8' }) !== fingerprint;
    if (!force && !isChanged && fs.existsSync(`${build}/${target.appName}`) && fs.existsSync(`${build}/${target.appJsName}`)) {
        host().logger.cachedStep(target, 'app');
        return false;
    }

    const platformPrefix = `App${isTv(target) ? 'Tv' : ''}-${buildType}`;
    const workDir = `${build}/${platformPrefix}/${target.path}`;
    const { name } = appConfig().general;
    // An Android app's activity loads its host by this one name.
    const hostName = target.platform === 'android' ? 'crossbind_app' : name;
    host().logger.startStep(target, 'app');
    host().resetCache(workDir, `${appHostRoot}/cpp`, target);
    // The host includes it from its build directory; written only when it changed, it recompiles nothing otherwise.
    writeIfChanged(`${workDir}/crossbind_app.h`, header);
    writeIfChanged(`${workDir}/extensions.cpp`, registration);
    // A Windows host's executable carries the app's icon, which its resource script takes from beside the header.
    if (target.platform === 'win32') {
        if (icon) writeIfChanged(`${workDir}/icon.ico`, windowsIcon(icon));
        else fs.rmSync(`${workDir}/icon.ico`, { force: true });
    }
    // An Apple app's Swift, which CMake's Makefiles take none of: each extension's compiles first, its header joins the
    // extension's includes, and its library the host's link, or an iOS app's Xcode project's.
    const swift = ['darwin', 'ios'].includes(target.platform) ? compileSwift(target, extensions.compiled, workDir, buildType === 'Release') : [];
    const swiftLink = swiftLinkArgs(target, swift.map(({ library }) => library));
    // A Linux app's extensions' packages beside crossbind's sysroot, each extension's in a sysroot of its own, whose
    // headers its sources include and whose libraries the host links against.
    const sysroots = target.platform === 'linux' ? await unpackPackages(target, extensions.compiled, {
        cache: `${build}/linux-packages`, workDir, unpack: (deb, root) => host().run(null, ['dpkg-deb', '-x', deb, root], platformPrefix, target),
    }) : [];
    const compiled = extensions.compiled.map((part) => ({
        ...part, includes: [...part.includes, ...[...swift, ...sysroots].filter(({ name: owner }) => owner === part.name).flatMap(({ includes }) => includes)],
    }));
    const ownLink = target.platform === 'darwin' ? swiftLink : sysroots.flatMap(({ libDir }) => [`-L${libDir}`, `-Wl,-rpath-link,${libDir}`]);
    const ios = target.platform === 'ios';
    // No extension's name starts with an underscore.
    const named = (owner, sources) => (ios ? archiveSources(owner, sources, `${workDir}/sources`) : sources);
    host().run(ios ? 'cmake' : null, [
        ...(ios ? [] : ['cmake']), `${appHostRoot}/cpp`,
        `-DCMAKE_BUILD_TYPE=${buildType}`,
        `-DCROSSBIND_APP_FILE=${hostName}`,
        `-DCROSSBIND_JSI_ROOT=${jsiRoot}`,
        `-DCROSSBIND_HERMES=${hermes}`,
        `-DCROSSBIND_EXTRA_SOURCES=${named('_languages', extraSources).join(';')}`,
        `-DCROSSBIND_EXTENSION_REGISTRATION=${workDir}/extensions.cpp`,
        ...extensionCmakeArgs(compiled.map((part) => ({ ...part, sources: named(part.name, part.sources) }))),
        `-DCROSSBIND_LINK_ARGS=${[...hostLinkArgs, ...ownLink].join(';')}`,
        `-DCROSSBIND_LINK_DEPENDS=${libs.join(';')}`,
        // An Android release ships the packages' shared libraries stripped as well, and keeps them as they come.
        ...(target.platform === 'android' ? [`-DCROSSBIND_SHARED_LIBS=${sharedLibs.join(';')}`] : []),
        ...cmakeArgs,
        ...(ios ? iosHostFlags({
            arch: target.arch, name, root: appHostRoot, version: host().minimum('ios'), team: appConfig().system?.XCODE_DEVELOPMENT_TEAM,
        }) : []),
    ], platformPrefix, target);
    // Apple make compares whole seconds and ageObjects backdates rebuilt archives. A changed
    // host must link again even when its archives look as old as the previous executable.
    // The running app uses a separate copy in its bundle.
    if (target.platform === 'darwin' && (isChanged || force)) {
        fs.rmSync(path.join(workDir, path.basename(appLayout(target).executable)), { force: true });
    }
    host().run(null, ['cmake', '--build', '.', '-j', String(cpuCount)], platformPrefix, target, { exclusive: true });
    host().notices(target);

    const systemConfig = `export default ${JSON.stringify({ env: host().environment(target) })};`;
    await bundle(`${appHostRoot}/js/host.js`, `${workDir}/host.js`, [
        virtual({ 'crossbind/systemConfig': systemConfig }), nodeResolve(), commonjs(),
    ]);
    // Without -Xes6-block-scoping, hermesc compiles let and const as var, and closures made in a loop share one binding.
    host().run(null, [`${hermes}/bin/hermesc`, '-O', '-Xes6-block-scoping', '-emit-binary', '-out', `${workDir}/host.hbc`, `${workDir}/host.js`],
        platformPrefix, target);
    await bundle(`${appHostRoot}/js/page.js`, `${build}/${target.appJsName}`, []);
    await bundle(`${appHostRoot}/js/served-page.js`, `${workDir}/${SERVED_PAGE_API}`, [nodeResolve()], 'es');
    if (target.platform === 'ios') {
        const frameworks = extensions.frameworks.flatMap((framework) => ['-framework', framework]);
        assembleIosPart(target, { library: `${workDir}/lib${name}.a`, linkArgs: [...linkArgs, ...frameworks, ...swiftLink], hbc: `${workDir}/host.hbc`, hermes });
    } else if (target.platform === 'android') {
        assembleAndroidPart(target, { libDir: workDir, sharedLibs, hbc: `${workDir}/host.hbc` });
    } else {
        assembleApp(target, { executable: `${workDir}/${path.basename(appLayout(target).executable)}`, hbc: `${workDir}/host.hbc`, hermes, icon });
    }
    host().logger.doneStep(target, 'app');

    fs.writeFileSync(fingerprintFile, fingerprint);
    writeAppSourceStamp(target);
    return true;
}

export function writeAppSourceStamp(target) {
    host().stamp(target.appName);
}

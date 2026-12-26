import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
import { appLinkParts, iosDocumentTypes, iosShortcutItems, mergedPlist, appConfig, host } from '../crossbind.js';
import { textPlist, xmlPlist } from '../utils/plist.js';
import { privacyManifest, writeTargets } from './xcodeTargets.js';

// The SDKs an iOS app builds for, one target each, and the slice of Hermes' release each takes.
export const IOS_SDKS = ['iphoneos', 'iphonesimulator'];
export const HERMES_SLICES = { iphoneos: 'ios-arm64', iphonesimulator: 'ios-arm64_x86_64-simulator' };
// What the host's own code needs from the system: Xcode adds it only for the sources it compiles itself.
const SYSTEM_LIBS = ['-framework', 'UIKit', '-framework', 'WebKit', '-framework', 'CoreGraphics', '-framework', 'Security', '-framework', 'UserNotifications', '-lc++'];

const MAIN = `// crossbind writes this project anew on every build: the app comes prebuilt in lib/, and its files are in app/.
int crossbind_app_main(int argc, char *argv[]);

int main(int argc, char *argv[]) { return crossbind_app_main(argc, argv); }
`;

const OBJECT_NAMES = ['project', 'mainGroup', 'products', 'target', 'product', 'main', 'info', 'app', 'hermes', 'mainBuild',
    'appBuild', 'hermesLink', 'hermesEmbed', 'sources', 'frameworks', 'resources', 'embed', 'projectDebug', 'projectRelease',
    'targetDebug', 'targetRelease', 'projectConfigs', 'targetConfigs', 'assets', 'assetsBuild', 'privacy', 'privacyBuild', 'embedTargets'];
// Xcode names its objects by 24 hex digits. Fixed ones leave the project unchanged while what it holds is.
const ID = Object.fromEntries(OBJECT_NAMES.map((name, index) => [name, `CB${(index + 1).toString(16).toUpperCase().padStart(22, '0')}`]));

const PROJECT_SETTINGS = {
    SDKROOT: 'iphoneos',
    SUPPORTED_PLATFORMS: 'iphoneos iphonesimulator',
    get IPHONEOS_DEPLOYMENT_TARGET() { return host().minimum('ios'); },
    TARGETED_DEVICE_FAMILY: '1,2',
    // crossbind's iOS archives are arm64 alone, for devices and the Simulator alike.
    ARCHS: 'arm64',
    ALWAYS_SEARCH_USER_PATHS: 'NO',
    CLANG_ENABLE_OBJC_ARC: 'YES',
    DEAD_CODE_STRIPPING: 'YES',
};

const ORIENTATIONS = ['UIInterfaceOrientationPortrait', 'UIInterfaceOrientationLandscapeLeft', 'UIInterfaceOrientationLandscapeRight'];

// The color set of app({ window: { backgroundColor } }), which the launch screen shows.
const LAUNCH_COLOR = 'LaunchBackground';

// The entitlement of the domains whose sites' links iOS hands the app, once each site's apple-app-site-association names
// it, and the one of the App Groups it shares with the targets of its extensions'.
const ASSOCIATED_DOMAINS = 'com.apple.developer.associated-domains';
const APP_GROUPS = 'com.apple.security.application-groups';

// A development build on a device loads its page from the dev server on the Mac, which iOS lets the app reach once the
// device's user allows it on the local network, with this reason, unless an extension gives the app's own.
const DEV_LOCAL_NETWORK = { NSLocalNetworkUsageDescription: 'The development build loads its page from the dev server on your Mac.' };

// The app's Info.plist, with the keys its extensions give, and the App Group its native code reads where the targets of
// its extensions' share one.
const infoPlist = (name, urlSchemes, fileTypes, activityTypes, shortcutItems, hasBackground, usage, encryption, multipleWindows, appGroup, plist, languageKeys) => mergedPlist({
    CFBundleDevelopmentRegion: 'en',
    ...languageKeys,
    CFBundleDisplayName: name,
    CFBundleExecutable: '$(EXECUTABLE_NAME)',
    CFBundleIdentifier: '$(PRODUCT_BUNDLE_IDENTIFIER)',
    CFBundleInfoDictionaryVersion: '6.0',
    CFBundleName: '$(PRODUCT_NAME)',
    CFBundlePackageType: 'APPL',
    CFBundleShortVersionString: '$(MARKETING_VERSION)',
    ...(urlSchemes.length > 0 ? { CFBundleURLTypes: [{ CFBundleURLName: '$(PRODUCT_BUNDLE_IDENTIFIER)', CFBundleURLSchemes: urlSchemes }] } : {}),
    CFBundleVersion: '$(CURRENT_PROJECT_VERSION)',
    ...(encryption === null ? {} : { ITSAppUsesNonExemptEncryption: encryption }),
    LSRequiresIPhoneOS: true,
    UIApplicationSceneManifest: { UIApplicationSupportsMultipleScenes: multipleWindows },
    UILaunchScreen: hasBackground ? { UIColorName: LAUNCH_COLOR } : {},
    UISupportedInterfaceOrientations: ORIENTATIONS,
    'UISupportedInterfaceOrientations~ipad': [...ORIENTATIONS, 'UIInterfaceOrientationPortraitUpsideDown'],
    ...iosDocumentTypes(fileTypes, '$(PRODUCT_BUNDLE_IDENTIFIER)'),
    ...(activityTypes.length > 0 ? { NSUserActivityTypes: activityTypes } : {}),
    ...(shortcutItems.length > 0 ? { UIApplicationShortcutItems: iosShortcutItems(shortcutItems) } : {}),
    // The reasons of app({ permissions }), without which iOS lets the app use none of those devices.
    ...usage,
    ...(appGroup ? { CrossbindAppGroup: appGroup } : {}),
}, plist);

// The texts iOS and macOS show of the Info.plist in each language, which each reads from its own folder of the app's resources.
const INFO_TEXTS = 'InfoPlist.strings';
export const writeInfoTexts = (resources, texts) => Object.entries(texts).forEach(([language, keys]) => {
    fs.mkdirSync(`${resources}/${language}.lproj`, { recursive: true });
    fs.writeFileSync(`${resources}/${language}.lproj/${INFO_TEXTS}`, xmlPlist(keys));
});

function infoTextObjects(languages) {
    const id = (index) => `CD${index.toString(16).toUpperCase().padStart(22, '0')}`;
    const [group, build, ...files] = [id(1), id(2), ...languages.map((_, index) => id(index + 3))];
    if (languages.length === 0) return { group: [], build: [], objects: {} };
    return {
        group: [group],
        build: [build],
        objects: {
            [group]: { isa: 'PBXVariantGroup', children: files, name: INFO_TEXTS, sourceTree: '<group>' },
            [build]: { isa: 'PBXBuildFile', fileRef: group },
            ...Object.fromEntries(languages.map((language, index) => [files[index], {
                isa: 'PBXFileReference', lastKnownFileType: 'text.plist.strings', name: language, path: `${language}.lproj/${INFO_TEXTS}`, sourceTree: '<group>',
            }])),
        },
    };
}

// The project's objects: the app's target, and the targets its extensions add, which the app depends on and embeds.
function objects(name, targetSettings, hasAssets, hasPrivacy, added, languageKeys, infoTexts) {
    const file = (path, type) => ({ isa: 'PBXFileReference', lastKnownFileType: type, path, sourceTree: '<group>' });
    const phase = (isa, files, extra = {}) => ({ isa, buildActionMask: 2147483647, files, runOnlyForDeploymentPostprocessing: 0, ...extra });
    const configuration = (configurationName, buildSettings) => ({ isa: 'XCBuildConfiguration', buildSettings, name: configurationName });
    const configurations = (debug, release) => ({
        isa: 'XCConfigurationList', buildConfigurations: [debug, release], defaultConfigurationIsVisible: 0, defaultConfigurationName: 'Release',
    });
    // The app's icon and launch screen color, in an asset catalog.
    const assets = hasAssets ? {
        [ID.assets]: file('Assets.xcassets', 'folder.assetcatalog'),
        [ID.assetsBuild]: { isa: 'PBXBuildFile', fileRef: ID.assets },
    } : {};
    const privacy = hasPrivacy ? {
        [ID.privacy]: file('PrivacyInfo.xcprivacy', 'text.xml'),
        [ID.privacyBuild]: { isa: 'PBXBuildFile', fileRef: ID.privacy },
    } : {};
    const hasTargets = added.targets.length > 0;
    const texts = infoTextObjects(Object.keys(infoTexts));
    return {
        ...assets,
        ...privacy,
        ...texts.objects,
        ...added.objects,
        [ID.main]: file('main.m', 'sourcecode.c.objc'),
        [ID.info]: file('Info.plist', 'text.plist.xml'),
        [ID.app]: file('app', 'folder'),
        [ID.hermes]: file('Frameworks/hermesvm.xcframework', 'wrapper.xcframework'),
        [ID.product]: {
            isa: 'PBXFileReference', explicitFileType: 'wrapper.application', includeInIndex: 0, path: `${name}.app`, sourceTree: 'BUILT_PRODUCTS_DIR',
        },
        [ID.mainBuild]: { isa: 'PBXBuildFile', fileRef: ID.main },
        [ID.appBuild]: { isa: 'PBXBuildFile', fileRef: ID.app },
        [ID.hermesLink]: { isa: 'PBXBuildFile', fileRef: ID.hermes },
        [ID.hermesEmbed]: { isa: 'PBXBuildFile', fileRef: ID.hermes, settings: { ATTRIBUTES: ['CodeSignOnCopy', 'RemoveHeadersOnCopy'] } },
        [ID.sources]: phase('PBXSourcesBuildPhase', [ID.mainBuild]),
        [ID.frameworks]: phase('PBXFrameworksBuildPhase', [ID.hermesLink]),
        [ID.resources]: phase('PBXResourcesBuildPhase', [ID.appBuild, ...(hasAssets ? [ID.assetsBuild] : []), ...(hasPrivacy ? [ID.privacyBuild] : []), ...texts.build]),
        [ID.embed]: phase('PBXCopyFilesBuildPhase', [ID.hermesEmbed], { dstPath: '', dstSubfolderSpec: 10, name: 'Embed Frameworks' }),
        ...(hasTargets ? { [ID.embedTargets]: phase('PBXCopyFilesBuildPhase', added.embedded, { dstPath: '', dstSubfolderSpec: 13, name: 'Embed Foundation Extensions' }) } : {}),
        [ID.mainGroup]: {
            isa: 'PBXGroup',
            children: [ID.main, ID.info, ID.app, ...(hasAssets ? [ID.assets] : []), ...(hasPrivacy ? [ID.privacy] : []), ...texts.group, ID.hermes, ...added.groups, ID.products],
            sourceTree: '<group>',
        },
        [ID.products]: { isa: 'PBXGroup', children: [ID.product, ...added.products], name: 'Products', sourceTree: '<group>' },
        [ID.target]: {
            isa: 'PBXNativeTarget',
            buildConfigurationList: ID.targetConfigs,
            buildPhases: [ID.sources, ID.frameworks, ID.resources, ID.embed, ...(hasTargets ? [ID.embedTargets] : [])],
            buildRules: [],
            dependencies: added.dependencies,
            name,
            productName: name,
            productReference: ID.product,
            productType: 'com.apple.product-type.application',
        },
        [ID.project]: {
            isa: 'PBXProject',
            buildConfigurationList: ID.projectConfigs,
            compatibilityVersion: 'Xcode 14.0',
            developmentRegion: languageKeys.CFBundleDevelopmentRegion ?? 'en',
            hasScannedForEncodings: 0,
            knownRegions: [...new Set(['en', 'Base', ...(languageKeys.CFBundleLocalizations ?? [])])],
            mainGroup: ID.mainGroup,
            productRefGroup: ID.products,
            projectDirPath: '',
            projectRoot: '',
            targets: [ID.target, ...added.targets],
        },
        [ID.projectDebug]: configuration('Debug', PROJECT_SETTINGS),
        [ID.projectRelease]: configuration('Release', PROJECT_SETTINGS),
        [ID.targetDebug]: configuration('Debug', targetSettings),
        [ID.targetRelease]: configuration('Release', targetSettings),
        [ID.projectConfigs]: configurations(ID.projectDebug, ID.projectRelease),
        [ID.targetConfigs]: configurations(ID.targetDebug, ID.targetRelease),
    };
}

// The asset catalog: the app's icon, from which Xcode makes every size, and the launch screen's color, with the one of
// the dark appearance where there is one.
function writeAssets(catalog, icon, background, darkBackground) {
    const info = { author: 'xcode', version: 1 };
    const assetSet = (set, contents) => {
        fs.mkdirSync(`${catalog}/${set}`, { recursive: true });
        fs.writeFileSync(`${catalog}/Contents.json`, JSON.stringify({ info }, null, 2));
        fs.writeFileSync(`${catalog}/${set}/Contents.json`, JSON.stringify({ ...contents, info }, null, 2));
    };
    if (icon) {
        assetSet('AppIcon.appiconset', { images: [{ filename: 'icon.png', idiom: 'universal', platform: 'ios', size: '1024x1024' }] });
        fs.writeFileSync(`${catalog}/AppIcon.appiconset/icon.png`, icon);
    }
    const colorOf = (rgb) => {
        const [red, green, blue] = [1, 3, 5].map((at) => `0x${rgb.slice(at, at + 2).toUpperCase()}`);
        return { 'color-space': 'srgb', components: { alpha: '1.000', red, green, blue } };
    };
    if (background) {
        const dark = darkBackground ? [{ appearances: [{ appearance: 'luminosity', value: 'dark' }], color: colorOf(darkBackground), idiom: 'universal' }] : [];
        assetSet(`${LAUNCH_COLOR}.colorset`, { colors: [{ color: colorOf(background), idiom: 'universal' }, ...dark] });
    }
}

// An iOS app as an Xcode project, written anew from the parts its SDK targets built: each brings its archives and
// their link line, and its slice of Hermes; the first also the app's files. Xcode signs the app and runs it, in the
// Simulator or on a device, with the entitlements given, and makes every size of its icon from the one PNG given. The
// targets of Apple's app extensions its extensions add build with it, the App Group in the app's entitlements as well
// where one of them asks for it.
export default function writeXcodeProject(to, {
    parts, identity, label, version, build = version, icon = null, urlSchemes = [], fileTypes = [], links = [], activityTypes = [], shortcutItems = [],
    background = null, darkBackground = null, usage = {}, encryption = null, multipleWindows = false, privacy = {}, entitlements = {}, plist = [], targets = [],
    appGroup = null, isDevelopment = false, swiftPackages = [], xcodeSources = [], languageKeys = {}, infoTexts = {},
}) {
    const { name } = appConfig().general;
    if (parts.length === 0) throw new Error(`crossbind: no part of the iOS app ${name} is built, so there is no Xcode project to write.`);
    // Xcode keeps what it builds of each target by the target's name, which a Mac's file system takes in either case.
    const named = targets.find((target) => target.name.toLowerCase() === name.toLowerCase());
    if (named) throw new Error(`crossbind: the extension ${named.owner} names an iOS target ${named.name}, as the app itself is named: Xcode builds no two targets of one name.`);
    // The extensions' keys merge before the project goes, which a conflict between them then leaves as it was.
    const group = appGroup && targets.some((target) => target.appGroup) ? appGroup : null;
    const info = xmlPlist({
        ...(isDevelopment ? DEV_LOCAL_NETWORK : {}),
        ...infoPlist(label, urlSchemes, fileTypes, activityTypes, shortcutItems, Boolean(background), usage, encryption, multipleWindows, group, plist, languageKeys),
    });
    const domains = links.map((link) => `applinks:${appLinkParts(link).host}`);
    const joinedTo = (given, key, values) => (values.length > 0 ? { ...given, [key]: [...new Set([...(given[key] ?? []), ...values])] } : given);
    const signed = joinedTo(joinedTo(entitlements, ASSOCIATED_DOMAINS, domains), APP_GROUPS, group ? [group] : []);
    const versions = new Map();
    for (const { url, version } of swiftPackages) {
        if (versions.has(url) && versions.get(url) !== version) throw new Error(`crossbind: conflicting Swift package versions for ${url}.`);
        versions.set(url, version);
    }
    fs.rmSync(to, { recursive: true, force: true });
    fs.mkdirSync(`${to}/${name}.xcodeproj`, { recursive: true });
    const linkFlags = {};
    parts.forEach(({ sdk, dir }) => {
        fs.cpSync(`${dir}/lib`, `${to}/lib/${sdk}`, { recursive: true });
        // The quotes keep a project path with spaces in one argument.
        const args = JSON.parse(fs.readFileSync(`${dir}/link.json`, 'utf8'))
            .map((arg) => arg.replace(/\{lib\}\/(.+)$/, `"$(PROJECT_DIR)/lib/${sdk}/$1"`));
        linkFlags[`OTHER_LDFLAGS[sdk=${sdk}*]`] = [...args, ...SYSTEM_LIBS, ...(swiftPackages.length ? ['-ObjC'] : [])];
    });
    fs.cpSync(`${parts[0].dir}/app`, `${to}/app`, { recursive: true });
    const frameworks = parts.flatMap(({ dir }) => ['-framework', `${dir}/hermesvm.framework`]);
    const result = spawnSync('xcodebuild', ['-create-xcframework', ...frameworks, '-output', `${to}/Frameworks/hermesvm.xcframework`], { encoding: 'utf8' });
    if (result.status !== 0) throw new Error(`crossbind: cannot make Hermes' xcframework for ${to}: ${result.stderr || result.error?.message}`);

    fs.writeFileSync(`${to}/main.m`, MAIN);
    fs.writeFileSync(`${to}/Info.plist`, info);
    writeInfoTexts(to, infoTexts);
    writeAssets(`${to}/Assets.xcassets`, icon, background, darkBackground);
    const hasPrivacy = Object.keys(privacy).length > 0;
    if (hasPrivacy) fs.writeFileSync(`${to}/PrivacyInfo.xcprivacy`, privacyManifest(privacy));
    const hasEntitlements = Object.keys(signed).length > 0;
    if (hasEntitlements) fs.writeFileSync(`${to}/${name}.entitlements`, xmlPlist(signed));
    const targetSettings = {
        ...(xcodeSources.length ? { SWIFT_VERSION: '5.0' } : {}),
        ...(icon ? { ASSETCATALOG_COMPILER_APPICON_NAME: 'AppIcon' } : {}),
        PRODUCT_NAME: name,
        PRODUCT_BUNDLE_IDENTIFIER: identity.id,
        DEVELOPMENT_TEAM: identity.team,
        CODE_SIGN_STYLE: 'Automatic',
        ...(hasEntitlements ? { CODE_SIGN_ENTITLEMENTS: `${name}.entitlements` } : {}),
        INFOPLIST_FILE: 'Info.plist',
        MARKETING_VERSION: version,
        CURRENT_PROJECT_VERSION: build,
        LD_RUNPATH_SEARCH_PATHS: ['$(inherited)', '@executable_path/Frameworks'],
        ...linkFlags,
    };
    const added = writeTargets(to, targets, { project: ID.project, identity, label, version, build, appGroup });
    const project = objects(name, targetSettings, Boolean(icon || background), hasPrivacy, added, languageKeys, infoTexts);
    if (swiftPackages.length || xcodeSources.length) addSwift(project, to, swiftPackages, xcodeSources);
    fs.writeFileSync(`${to}/${name}.xcodeproj/project.pbxproj`, textPlist({
        archiveVersion: 1, classes: {}, objectVersion: 56, objects: project, rootObject: ID.project,
    }));
    return to;
}

// SDK imports need the package search paths of Xcode's application target. The C++ entry
// remains in the host archive and calls the Swift adapter through its C entry point.
function addSwift(project, to, packages, sources) {
    let number = 0;
    const add = (object) => {
        const id = `CF${(++number).toString(16).padStart(22, '0')}`;
        project[id] = object;
        return id;
    };
    const repositories = new Map();
    const products = new Set();
    project[ID.target].packageProductDependencies = [];
    for (const { url, version, product } of packages) {
        if (!repositories.has(url)) repositories.set(url, add({
            isa: 'XCRemoteSwiftPackageReference', repositoryURL: url, requirement: { kind: 'exactVersion', version },
        }));
        const key = `${url}#${product}`;
        if (products.has(key)) continue;
        products.add(key);
        const productRef = add({ isa: 'XCSwiftPackageProductDependency', package: repositories.get(url), productName: product });
        project[ID.target].packageProductDependencies.push(productRef);
        project[ID.frameworks].files.push(add({ isa: 'PBXBuildFile', productRef }));
    }
    project[ID.project].packageReferences = [...repositories.values()];
    sources.forEach((file, index) => {
        const path = `Extension${index}.swift`;
        fs.copyFileSync(file, `${to}/${path}`);
        const fileRef = add({ isa: 'PBXFileReference', lastKnownFileType: 'sourcecode.swift', path, sourceTree: '<group>' });
        project[ID.mainGroup].children.push(fileRef);
        project[ID.sources].files.push(add({ isa: 'PBXBuildFile', fileRef }));
    });
}

// The app's settings, app({ … }) in crossbind.config.js: what a user sees of an app, its name and, on the desktop, its
// window, and where its page opens files.
import { carriedPath } from './appFiles.js';

// An option of the app by its path, as app({ … }) in crossbind.config.js takes it: window.width is app({ window: { width } }).
export const appOptionName = (option) => `app({ ${option.split('.').reduceRight((inner, key) => (inner ? `${key}: { ${inner} }` : key), '')} })`;

const WINDOW_DEFAULTS = { width: 1024, height: 768, minWidth: 0, minHeight: 0, maxWidth: 0, maxHeight: 0, resizable: true, fullscreen: false, backgroundColor: null, titleBar: 'visible' };
const TITLE_BARS = ['visible', 'hidden'];
// Larger than any display, and far within the int a host takes a size as.
const MAX_WINDOW_SIZE = 16384;
// Windows keeps each of a file version's four numbers in 16 bits.
const MAX_VERSION_NUMBER = 65535;
// Up to four numbers, then a semver prerelease or build part; none of its characters needs escaping in C or RC.
const WINDOWS_VERSION = /^(\d+(?:\.\d+){0,3})(?:[-+][0-9A-Za-z.+-]*)?$/;
// The platforms whose apps have a window of their own, and updates.
const DESKTOP = ['darwin', 'linux', 'win32'];
// Apple's app categories, which macOS shows an app under, each with the main categories of the freedesktop menu
// specification a Linux menu shows it under. An audio or a video app is in AudioVideo as well, as the specification asks.
const GAMES = ['', 'action-', 'adventure-', 'arcade-', 'board-', 'card-', 'casino-', 'dice-', 'educational-', 'family-', 'kids-', 'music-', 'puzzle-',
    'racing-', 'role-playing-', 'simulation-', 'sports-', 'strategy-', 'trivia-', 'word-'].map((kind) => `${kind}games`);
const APP_CATEGORIES = {
    business: 'Office', 'developer-tools': 'Development', education: 'Education', entertainment: 'AudioVideo', finance: 'Office',
    'graphics-design': 'Graphics', 'healthcare-fitness': 'Utility', lifestyle: 'Utility', medical: 'Science', music: 'Audio;AudioVideo', news: 'Network',
    photography: 'Graphics', productivity: 'Office', reference: 'Education', 'social-networking': 'Network', sports: 'Utility', travel: 'Utility',
    utilities: 'Utility', video: 'Video;AudioVideo', weather: 'Utility', ...Object.fromEntries(GAMES.map((category) => [category, 'Game'])),
};

// The options of an app crossbind reads itself: an extension takes its own in its call, and those of the app it reads
// beside them it names in reads.
const APP_KEYS = ['build', 'category', 'copyright', 'encryption', 'fileTypes', 'files', 'icon', 'id', 'installers', 'ios', 'jobs', 'links', 'macos', 'name',
    'permissions', 'privacy', 'stores', 'team', 'urlSchemes', 'window'];

// The app's settings, app({ … }) in crossbind.config.js, whose every option crossbind or an extension the config lists
// reads: one no one would read stops the build, as an option of an extension's own given to app({ … }) does.
export function checkedAppKeys(app, extensions) {
    if ('without' in app) throw new Error('crossbind: app({ without }) in crossbind.config.js is no longer read: name what to leave out in without, beside the libraries it leaves out.');
    const read = new Set([...APP_KEYS, ...extensions.flatMap(({ reads = [] }) => reads.map((option) => option.split('.')[0]))]);
    const unread = Object.keys(app).find((key) => !read.has(key));
    if (unread) {
        throw new Error(`crossbind: ${appOptionName(unread)} in crossbind.config.js is none of app's options, nor one an extension it lists reads: app takes ${APP_KEYS.join(', ')}. An extension takes its own options in its call, as extensions: [acme({ … })].`);
    }
    checkedJobs(app.jobs);
    return app;
}

// One policy for the entire host. No implicit thread pool or byte allowance for existing apps.
function checkedJobs(jobs) {
    if (jobs === undefined) return null;
    const fields = ['workers', 'maxOutstanding', 'bufferBudgetBytes'];
    if (!jobs || typeof jobs !== 'object' || Array.isArray(jobs) || Object.keys(jobs).some(key => !fields.includes(key))) {
        throw new Error(`crossbind: app({ jobs }) takes an object with ${fields.join(', ')}.`);
    }
    const { workers, maxOutstanding, bufferBudgetBytes } = jobs;
    const policy = { workers, maxOutstanding, bufferBudgetBytes };
    for (const key of fields) {
        if (!Number.isSafeInteger(policy[key]) || policy[key] <= 0) {
            throw new Error(`crossbind: ${appOptionName(`jobs.${key}`)} takes a positive safe integer.`);
        }
    }
    if (workers > maxOutstanding) throw new Error('crossbind: app({ jobs }) workers cannot exceed maxOutstanding.');
    return policy;
}

// The command crossbind app build runs for a tool no integration finds by its config file, as an esbuild or Bun script:
// app({ build }), its program and arguments, or none.
export function appBuildCommand(config) {
    const { build } = config.app;
    if (build === undefined) return null;
    if (!Array.isArray(build) || build.length === 0 || !build.every((part) => typeof part === 'string' && part !== '')) {
        throw new Error(`crossbind: app({ build }) ${JSON.stringify(build)} is no command, which is a list of its program and arguments, as ['node', 'build.mjs'] is.`);
    }
    return [...build];
}

// An app's bundle id, which also names its folders on the desktop: app({ id }), else one made from the project's name.
export function appId(config) {
    const id = config.app.id ?? `dev.crossbind.${config.general.name.replace(/[^A-Za-z0-9.-]/g, '-')}`;
    // An empty part would let "." or ".." name the folder above the app's own.
    if (typeof id !== 'string' || !/^[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*$/.test(id)) {
        throw new Error(`crossbind: app({ id }) ${JSON.stringify(id)} is no bundle id, which takes dot-separated parts of letters, digits and hyphens, as com.example.app does.`);
    }
    return id;
}

// An Android application id: dot-separated parts of letters, digits and underscores that each start with a letter.
const ANDROID_APP_ID = /^[A-Za-z][A-Za-z0-9_]*(\.[A-Za-z][A-Za-z0-9_]*)+$/;

// An Android app's id: the project's app({ id }), else one made from the project's name.
export function androidAppId(config) {
    const id = config.app.id ?? `dev.crossbind.${config.general.name.replace(/[^A-Za-z0-9.]/g, '_')}`;
    if (!ANDROID_APP_ID.test(id)) {
        throw new Error(`crossbind: ${JSON.stringify(id)} (app({ id }), else made from the project's name) is no Android application id, which takes dot-separated parts of letters, digits and underscores that each start with a letter, as com.example.app does. Set app({ id }) in crossbind.config.js.`);
    }
    return id;
}

// The name the app shows: its window's title, its macOS menus, its Windows file description and the label under its
// icon. The project's name, without app({ name }).
export function appDisplayName(config) {
    const isOwn = config.app.name !== undefined;
    const name = isOwn ? config.app.name : config.general.name;
    // The host takes it as a C string and a Windows resource string, which hold none of these as they are, and Android
    // reads a label that starts with @ or ? as a resource.
    if (typeof name !== 'string' || !name.trim() || /["\\\p{Cc}]/u.test(name) || /^[@?]/.test(name)) {
        const rule = 'which is text without a quotation mark, a backslash or a control character, starting with neither @ nor ?';
        throw new Error(isOwn
            ? `crossbind: app({ name }) ${JSON.stringify(name)} is no name an app can show, ${rule}. Change it, or drop app({ name }) to show general.name.`
            : `crossbind: general.name ${JSON.stringify(name)}, which an app shows without app({ name }), is no name it can show, ${rule}. Set app({ name }) in crossbind.config.js.`);
    }
    return name;
}

// The copyright line a macOS app's About panel and a Windows executable's details show: app({ copyright }), else none. The
// host takes it as a C string and a Windows resource string, as it takes the name.
export function appCopyright(config) {
    const copyright = config.app.copyright;
    if (copyright === undefined) return null;
    if (typeof copyright !== 'string' || !copyright.trim() || /["\\\p{Cc}]/u.test(copyright)) {
        throw new Error(`crossbind: app({ copyright }) ${JSON.stringify(copyright)} is no copyright line, which is text without a quotation mark, a backslash or a control character, as '© 2026 Example Inc.' is.`);
    }
    return copyright;
}

// The category app({ category }) names, under which macOS shows the app, and the ones a Linux menu shows it under; none
// without app({ category }).
export function appCategory(config) {
    const category = config.app.category;
    if (category === undefined) return null;
    if (!Object.hasOwn(APP_CATEGORIES, category)) {
        throw new Error(`crossbind: app({ category }) ${JSON.stringify(category)} is none of Apple's app categories, which are ${Object.keys(APP_CATEGORIES).join(', ')}.`);
    }
    return { darwin: `public.app-category.${category}`, linux: APP_CATEGORIES[category] };
}

// The desktop window: the size of its page, the least it shrinks to and the most it grows to, whether it resizes,
// whether it opens full screen and whether a macOS page lies under its title bar. Its backgroundColor, which a phone
// takes as well, is appBackgroundColor's.
export function appWindow(config) {
    const window = config.app.window ?? {};
    const keys = Object.keys(WINDOW_DEFAULTS).join(', ');
    if (typeof window !== 'object' || Array.isArray(window)) {
        throw new Error(`crossbind: app({ window }) ${JSON.stringify(window)} is no object of ${keys}, as { width: 1024, height: 768 } is.`);
    }
    const unknown = Object.keys(window).filter((key) => !(key in WINDOW_DEFAULTS));
    if (unknown.length > 0) throw new Error(`crossbind: app({ window }) takes ${keys}; ${unknown.join(', ')} is none of them.`);
    const options = { ...WINDOW_DEFAULTS, ...window };
    ['width', 'height', 'minWidth', 'minHeight', 'maxWidth', 'maxHeight'].forEach((key) => {
        const least = /^(min|max)/.test(key) ? 0 : 1;
        if (!Number.isInteger(options[key]) || options[key] < least || options[key] > MAX_WINDOW_SIZE) {
            throw new Error(`crossbind: ${appOptionName(`window.${key}`)} ${JSON.stringify(options[key])} is no size, which is a whole number of pixels from ${least} to ${MAX_WINDOW_SIZE}.`);
        }
    });
    ['resizable', 'fullscreen'].forEach((key) => {
        if (typeof options[key] !== 'boolean') throw new Error(`crossbind: ${appOptionName(`window.${key}`)} ${JSON.stringify(options[key])} is no boolean: set it to true or false.`);
    });
    if (!TITLE_BARS.includes(options.titleBar)) {
        throw new Error(`crossbind: app({ window: { titleBar } }) ${JSON.stringify(options.titleBar)} is neither 'visible' nor 'hidden': 'hidden' lays a macOS app's page under its title bar, whose buttons stay.`);
    }
    if (!options.resizable && (options.minWidth || options.minHeight || options.maxWidth || options.maxHeight)) {
        throw new Error('crossbind: app({ window: { minWidth } }), minHeight, maxWidth and maxHeight limit a window that resizes: drop them, or set app({ window: { resizable } }) to true.');
    }
    [['width', 'Width'], ['height', 'Height']].forEach(([size, side]) => {
        const [least, most] = [options[`min${side}`], options[`max${side}`]];
        if (least > options[size]) {
            throw new Error(`crossbind: ${appOptionName(`window.min${side}`)} ${least} is above the ${size} the window opens with, ${options[size]}: lower it, or raise ${appOptionName(`window.${size}`)}.`);
        }
        if (most && most < options[size]) {
            throw new Error(`crossbind: ${appOptionName(`window.max${side}`)} ${most} is below the ${size} the window opens with, ${options[size]}: raise it, or lower ${appOptionName(`window.${size}`)}.`);
        }
    });
    return options;
}

const COLOR = /^#[0-9A-Fa-f]{6}$/;

// The colors an app shows until its page paints, and behind a page without a background of its own, on iOS and Android as
// well: app({ window: { backgroundColor } }), one color, or { light, dark }, the one while the system is light and the one while
// it is dark, which a phone follows; else null, which leaves the system's.
function backgroundColors(config) {
    const color = config.app.window?.backgroundColor ?? null;
    if (color === null) return null;
    if (typeof color === 'string' && COLOR.test(color)) return { light: color, dark: null };
    const isPair = typeof color === 'object' && !Array.isArray(color) && Object.keys(color).sort().join() === 'dark,light'
        && [color.light, color.dark].every((one) => typeof one === 'string' && COLOR.test(one));
    if (!isPair) {
        throw new Error(`crossbind: app({ window: { backgroundColor } }) ${JSON.stringify(color)} is no color of the form #rrggbb, as #1e1e1e is, nor { light, dark } of two, as { light: '#f2f2f2', dark: '#1e1e1e' } is.`);
    }
    return color;
}

// The color, or the light one of the two, which a desktop shows whatever its system's appearance.
export const appBackgroundColor = (config) => backgroundColors(config)?.light ?? null;

// The color an iOS or Android app shows while its system is dark, where app({ window: { backgroundColor } }) gives one.
export const appDarkBackgroundColor = (config) => backgroundColors(config)?.dark ?? null;

const PERMISSIONS = ['camera', 'microphone', 'location'];

// The devices the page may use, each with the reason for it, which macOS and iOS read from the Info.plist:
// app({ permissions }).
export function appPermissions(config) {
    const permissions = config.app.permissions ?? {};
    const names = PERMISSIONS.join(', ');
    if (typeof permissions !== 'object' || Array.isArray(permissions)) {
        throw new Error(`crossbind: app({ permissions }) ${JSON.stringify(permissions)} is no object of ${names}, each with the reason the app uses it, as { camera: 'To scan barcodes' } is.`);
    }
    const unknown = Object.keys(permissions).filter((name) => !PERMISSIONS.includes(name));
    if (unknown.length > 0) throw new Error(`crossbind: app({ permissions }) takes ${names}; ${unknown.join(', ')} is none of them.`);
    Object.entries(permissions).forEach(([name, reason]) => {
        if (typeof reason !== 'string' || !reason.trim() || /\p{Cc}/u.test(reason)) {
            throw new Error(`crossbind: ${appOptionName(`permissions.${name}`)} ${JSON.stringify(reason)} is no reason, which is text without control characters that the app's user reads when it asks for the ${name}, as 'To scan barcodes' is.`);
        }
    });
    return permissions;
}

// The reasons of app({ permissions }) under the Info.plist keys macOS or iOS reads them from; macOS reads location's older
// key as well.
export function usageDescriptions(config, platform) {
    const keys = {
        camera: ['NSCameraUsageDescription'],
        microphone: ['NSMicrophoneUsageDescription'],
        location: ['NSLocationWhenInUseUsageDescription', ...(platform === 'darwin' ? ['NSLocationUsageDescription'] : [])],
    };
    return Object.fromEntries(Object.entries(appPermissions(config)).flatMap(([name, reason]) => keys[name].map((key) => [key, reason])));
}

// Apple's categories of required reason API, each with the type a privacy manifest names it by and the reasons Apple
// takes for it, from "Describing use of required reason API".
export const PRIVACY_CATEGORIES = {
    fileTimestamp: { type: 'NSPrivacyAccessedAPICategoryFileTimestamp', reasons: ['DDA9.1', 'C617.1', '3B52.1', '0A2A.1'] },
    systemBootTime: { type: 'NSPrivacyAccessedAPICategorySystemBootTime', reasons: ['35F9.1', '8FFB.1', '3D61.1'] },
    diskSpace: { type: 'NSPrivacyAccessedAPICategoryDiskSpace', reasons: ['85F4.1', 'E174.1', '7D9E.1', 'B728.1'] },
    activeKeyboards: { type: 'NSPrivacyAccessedAPICategoryActiveKeyboards', reasons: ['3EC4.1', '54BD.1'] },
    userDefaults: { type: 'NSPrivacyAccessedAPICategoryUserDefaults', reasons: ['CA92.1', '1C8F.1', 'C56D.1', 'AC6B.1'] },
};

// The reasons an iOS app's privacy manifest gives for the required reason API it calls: app({ privacy }), each category with
// Apple's reasons that fit, as { fileTimestamp: ['C617.1'] }.
export const appPrivacy = (config) => checkedPrivacy(config.app.privacy ?? {}, appOptionName('privacy'), (name) => appOptionName(`privacy.${name}`));

// Reasons for Apple's required reason API, as app({ privacy }) gives them and an extension's ios.privacy does.
export function checkedPrivacy(privacy, where, categoryName = (name) => `${where}.${name}`) {
    const names = Object.keys(PRIVACY_CATEGORIES).join(', ');
    if (typeof privacy !== 'object' || privacy === null || Array.isArray(privacy)) {
        throw new Error(`crossbind: ${where} ${JSON.stringify(privacy)} is no object of ${names}, each with Apple's reasons for it, as { fileTimestamp: ['C617.1'] } is.`);
    }
    const unknown = Object.keys(privacy).filter((name) => !Object.hasOwn(PRIVACY_CATEGORIES, name));
    if (unknown.length > 0) throw new Error(`crossbind: ${where} takes ${names}; ${unknown.join(', ')} is none of them.`);
    Object.entries(privacy).forEach(([name, reasons]) => {
        const allowed = PRIVACY_CATEGORIES[name].reasons;
        if (!Array.isArray(reasons) || reasons.length === 0 || reasons.some((reason) => !allowed.includes(reason))) {
            throw new Error(`crossbind: ${categoryName(name)} ${JSON.stringify(reasons)} is no list of Apple's reasons for it, which are ${allowed.join(', ')}; Apple's "Describing use of required reason API" says what each covers.`);
        }
    });
    return privacy;
}

// Whether an iOS app uses encryption that export rules do not exempt, which its Info.plist tells App Store Connect so that
// it stops asking for every build: app({ encryption }). It is a legal statement, so there is none without it.
export function appEncryption(config) {
    const encryption = config.app.encryption;
    if (encryption === undefined) return null;
    if (typeof encryption !== 'boolean') {
        throw new Error(`crossbind: app({ encryption }) ${JSON.stringify(encryption)} is no boolean: set it to false when the app uses no encryption, or only what export rules exempt as the system's HTTPS, and to true when it uses any other.`);
    }
    return encryption;
}

const IOS_OPTIONS = ['multipleWindows', 'appGroup'];
// An App Group of iOS's: group. and a bundle id's dot-separated parts.
const APP_GROUP = /^group(\.[A-Za-z0-9-]+)+$/;

function iosOptions(config) {
    const ios = config.app.ios ?? {};
    if (typeof ios !== 'object' || Array.isArray(ios)) {
        throw new Error(`crossbind: app({ ios }) ${JSON.stringify(ios)} is no object of multipleWindows and appGroup, as { multipleWindows: true } is.`);
    }
    const unknown = Object.keys(ios).filter((key) => !IOS_OPTIONS.includes(key));
    if (unknown.length > 0) throw new Error(`crossbind: app({ ios }) takes multipleWindows and appGroup; ${unknown.join(', ')} is none of them.`);
    return ios;
}

// Whether an iPad app's user, and its page, open more windows of it, as app({ ios: { multipleWindows } }) says: iOS shows an
// iPhone's one window alone.
export function iosMultipleWindows(config) {
    const { multipleWindows = false } = iosOptions(config);
    if (typeof multipleWindows !== 'boolean') {
        throw new Error(`crossbind: app({ ios: { multipleWindows } }) ${JSON.stringify(multipleWindows)} is no boolean: set it to true for an iPad app's windows, or leave it out.`);
    }
    return multipleWindows;
}

// The App Group an iOS app shares with the targets its extensions add, as app({ ios: { appGroup } }) names it, else group. and the
// app's id.
export function iosAppGroup(config) {
    const { appGroup = `group.${appId(config)}` } = iosOptions(config);
    if (typeof appGroup !== 'string' || !APP_GROUP.test(appGroup)) {
        throw new Error(`crossbind: app({ ios: { appGroup } }) ${JSON.stringify(appGroup)} is no App Group, which is group. and a bundle id's parts, as group.com.example.notes is.`);
    }
    return appGroup;
}

const MACOS_OPTIONS = ['sandbox', 'minimumVersion'];

function macosOptions(config) {
    const macos = config.app.macos ?? {};
    if (typeof macos !== 'object' || Array.isArray(macos)) {
        throw new Error(`crossbind: app({ macos }) ${JSON.stringify(macos)} is no object of sandbox and minimumVersion, as { sandbox: true } is.`);
    }
    const unknown = Object.keys(macos).filter((key) => !MACOS_OPTIONS.includes(key));
    if (unknown.length > 0) throw new Error(`crossbind: app({ macos }) takes sandbox and minimumVersion; ${unknown.join(', ')} is none of them.`);
    return macos;
}

// Whether a dot-separated version comes before another, part by part.
function isBefore(version, other) {
    const [a, b] = [version, other].map((text) => text.split('.').map(Number));
    for (let at = 0; at < Math.max(a.length, b.length); at += 1) {
        if ((a[at] ?? 0) !== (b[at] ?? 0)) return (a[at] ?? 0) < (b[at] ?? 0);
    }
    return false;
}

// The macOS release a macOS app takes at least: app({ macos: { minimumVersion } }), which raises the floor its code is built for
// alone, as the Mac App Store takes an Apple silicon app of macOS 13 or later.
export function macMinimumVersion(config, floor) {
    const { minimumVersion = floor } = macosOptions(config);
    if (typeof minimumVersion !== 'string' || !/^\d+(\.\d+){0,2}$/.test(minimumVersion) || isBefore(minimumVersion, floor)) {
        throw new Error(`crossbind: app({ macos: { minimumVersion } }) ${JSON.stringify(minimumVersion)} is no macOS release from ${floor} on, as '13.0' is.`);
    }
    return minimumVersion;
}

// Whether a macOS app runs in the App Sandbox, as app({ macos: { sandbox } }) says: the Mac App Store takes no other app.
export function macSandbox(config) {
    const { sandbox = false } = macosOptions(config);
    if (typeof sandbox !== 'boolean') {
        throw new Error(`crossbind: app({ macos: { sandbox } }) ${JSON.stringify(sandbox)} is no boolean: set it to true for the App Sandbox, which the Mac App Store takes alone, or leave it out.`);
    }
    return sandbox;
}

// The entitlement of each device of app({ permissions }) in the hardened runtime, and the App Sandbox's own where it has one.
const DEVICE_ENTITLEMENTS = {
    camera: 'com.apple.security.device.camera',
    microphone: 'com.apple.security.device.audio-input',
    location: 'com.apple.security.personal-information.location',
};
const SANDBOX_DEVICE_ENTITLEMENTS = { microphone: 'com.apple.security.device.microphone' };
// The App Sandbox, the connections the page and native code open, which WebKit is reported to need for the app's own
// page too, and the files the app's user picks, opens or saves.
const SANDBOX_ENTITLEMENTS = {
    'com.apple.security.app-sandbox': true,
    'com.apple.security.network.client': true,
    'com.apple.security.files.user-selected.read-write': true,
};

// The entitlements a macOS app claims of its own, by their owners: the devices of app({ permissions }), and with
// app({ macos: { sandbox } }) the App Sandbox.
export function macEntitlements(config) {
    const isSandboxed = macSandbox(config);
    const devices = Object.keys(appPermissions(config)).flatMap((name) => [
        DEVICE_ENTITLEMENTS[name],
        ...(isSandboxed && SANDBOX_DEVICE_ENTITLEMENTS[name] ? [SANDBOX_DEVICE_ENTITLEMENTS[name]] : []),
    ]);
    return [
        ['app({ permissions })', Object.fromEntries(devices.map((key) => [key, true]))],
        ...(isSandboxed ? [['app({ macos: { sandbox } })', SANDBOX_ENTITLEMENTS]] : []),
    ];
}

// The version a Windows app's executable carries: package.json's, whose numbers are its file version.
function windowsVersion(config) {
    const version = config.package?.version ?? '1.0.0';
    const match = typeof version === 'string' ? WINDOWS_VERSION.exec(version) : null;
    const numbers = match ? match[1].split('.').map(Number) : [];
    if (!match || numbers.some((number) => number > MAX_VERSION_NUMBER)) {
        throw new Error(`crossbind: package.json's version ${JSON.stringify(version)} is no version a Windows app can carry, which is up to four numbers from 0 to ${MAX_VERSION_NUMBER}, as 1.2.3 and 1.2.3-beta.1 are.`);
    }
    return { text: version, numbers: [...numbers, 0, 0, 0].slice(0, 4).join(',') };
}

// The files and folders of the project the app carries for its own native code, as app({ files }) lists them: inside the
// project's folder, which keep their places in the app's files/.
export function appFiles(config) {
    const files = config.app.files ?? [];
    if (!Array.isArray(files)) throw new Error(`crossbind: app({ files }) ${JSON.stringify(files)} is no list of the project's files and folders, as ['seed.sqlite'] is.`);
    const root = config.paths.project;
    return files.map((file) => carriedPath('app({ files })', root, file, "project's"));
}

// Schemes the web, the system or crossbind owns, which no app takes, and the keys of Windows' own classes, whose name a
// scheme's registry key would take.
const RESERVED_SCHEMES = [
    'about', 'blob', 'content', 'crossbind', 'data', 'file', 'ftp', 'http', 'https', 'intent', 'javascript', 'mailto', 'sms', 'tel', 'ws', 'wss',
    'appid', 'applications', 'clsid', 'directory', 'drive', 'folder', 'interface', 'mime', 'protocols', 'systemfileassociations', 'typelib', 'unknown',
    'wow6432node',
];

// The schemes of a list whose links open the app, as myapp://… does: lowercase, which is how Android matches them, and
// of two characters at least, as one would take a Windows path's drive for a scheme.
export function checkedUrlSchemes(schemes, where) {
    if (!Array.isArray(schemes)) {
        throw new Error(`crossbind: ${where} ${JSON.stringify(schemes)} is no list of schemes, as ['myapp'] is.`);
    }
    for (const scheme of schemes) {
        if (typeof scheme !== 'string' || !/^[a-z][a-z0-9+.-]+$/.test(scheme)) {
            throw new Error(`crossbind: ${where} takes schemes of a lowercase letter, then one or more lowercase letters, digits, +, - and ., as myapp is; ${JSON.stringify(scheme)} is none.`);
        }
        if (RESERVED_SCHEMES.includes(scheme)) {
            throw new Error(`crossbind: ${where} cannot take ${scheme}, which the web or the system owns: pick a scheme of the app's own.`);
        }
    }
    if (new Set(schemes).size !== schemes.length) throw new Error(`crossbind: ${where} lists a scheme twice: ${JSON.stringify(schemes)}.`);
    return schemes;
}

const ownerName = (extension) => (extension === null ? 'app({ urlSchemes })' : `the extension ${extension}`);

// The schemes whose links open the app, each with the extension that declared it, whose native code gets its links, or
// null for those of app({ urlSchemes }), whose links the host's links hands the page. Two owners of one scheme stop the build,
// naming both.
export function urlSchemeOwners(config) {
    const owned = [
        ...checkedUrlSchemes(config.app.urlSchemes ?? [], 'app({ urlSchemes })').map((scheme) => ({ scheme, extension: null })),
        ...(config.extensions ?? []).flatMap(({ name, app }) => (app.urlSchemes ?? []).map((scheme) => ({ scheme, extension: name }))),
    ];
    owned.forEach(({ scheme, extension }, index) => {
        const first = owned.findIndex((other) => other.scheme === scheme);
        if (first !== index) {
            throw new Error(`crossbind: ${ownerName(owned[first].extension)} and ${ownerName(extension)} both claim the scheme ${scheme}, whose links one alone gets.`);
        }
    });
    return owned;
}

// The schemes whose links open the app: app({ urlSchemes })'s, then its extensions'.
export const appUrlSchemes = (config) => urlSchemeOwners(config).map(({ scheme }) => scheme);

// The installers app({ installers }) names, which alone of each desktop platform's make what installs its app; null without
// it, when every one does.
export function appInstallers(config) {
    const { installers } = config.app;
    if (installers === undefined) return null;
    if (!Array.isArray(installers) || !installers.every((name) => typeof name === 'string') || new Set(installers).size !== installers.length) {
        throw new Error(`crossbind: app({ installers }) ${JSON.stringify(installers)} is no list of installers' names, each once.`);
    }
    return installers;
}

// The stores app({ stores }) names, in order, which crossbind app upload, release and store go to where they name none;
// null without it.
export function appStores(config) {
    const stores = config.app?.stores;
    if (stores === undefined) return null;
    if (!Array.isArray(stores) || stores.length === 0 || !stores.every((name) => typeof name === 'string') || new Set(stores).size !== stores.length) {
        throw new Error(`crossbind: app({ stores }) ${JSON.stringify(stores)} is no list of stores' names, each once, as ['google-play', 'app-store'].`);
    }
    return stores;
}

// A desktop host's window: its page's size and limits, whether it resizes, whether it opens full screen and whether its
// page lies under its title bar. A maximum of one side alone leaves the other as large as any display.
function windowDefines(window) {
    const most = window.maxWidth || window.maxHeight ? [
        `#define CROSSBIND_APP_WINDOW_MAX_WIDTH ${window.maxWidth || MAX_WINDOW_SIZE}`,
        `#define CROSSBIND_APP_WINDOW_MAX_HEIGHT ${window.maxHeight || MAX_WINDOW_SIZE}`,
    ] : [];
    return [
        `#define CROSSBIND_APP_WINDOW_WIDTH ${window.width}`,
        `#define CROSSBIND_APP_WINDOW_HEIGHT ${window.height}`,
        `#define CROSSBIND_APP_WINDOW_MIN_WIDTH ${window.minWidth}`,
        `#define CROSSBIND_APP_WINDOW_MIN_HEIGHT ${window.minHeight}`,
        `#define CROSSBIND_APP_WINDOW_RESIZABLE ${window.resizable ? 1 : 0}`,
        ...most,
        ...(window.fullscreen ? ['#define CROSSBIND_APP_WINDOW_FULLSCREEN 1'] : []),
        ...(window.titleBar === 'hidden' ? ['#define CROSSBIND_APP_WINDOW_TITLE_BAR_HIDDEN 1'] : []),
    ];
}

// The header an app's host compiles its id and name with, an iOS or desktop host the color it shows until its page paints
// and the devices the page may use, an iOS host the App Group of its extensions' targets, a desktop host its window, and a
// Windows host its version resource.
export function appHeader(config, platform, appGroup = null) {
    const comment = '// crossbind writes this file from crossbind.config.js and package.json.';
    const id = `#define CROSSBIND_APP_ID "${platform === 'android' ? androidAppId(config) : appId(config)}"`;
    const name = `#define CROSSBIND_APP_NAME "${appDisplayName(config)}"`;
    const color = appBackgroundColor(config);
    const dark = platform === 'ios' ? appDarkBackgroundColor(config) : null;
    const permissions = appPermissions(config);
    // An Android app's activity takes the color and the permissions from its Gradle project.
    const page = platform === 'android' ? [] : [
        ...(color ? [`#define CROSSBIND_APP_BACKGROUND_COLOR 0x${color.slice(1).toLowerCase()}`] : []),
        ...(dark ? [`#define CROSSBIND_APP_BACKGROUND_COLOR_DARK 0x${dark.slice(1).toLowerCase()}`] : []),
        ...PERMISSIONS.map((name) => `#define CROSSBIND_APP_PERMISSION_${name.toUpperCase()} ${name in permissions ? 1 : 0}`),
    ];
    const jobs = checkedJobs(config.app.jobs);
    if (jobs) page.push(
        `#define CROSSBIND_APP_JOB_WORKERS ${jobs.workers}`,
        `#define CROSSBIND_APP_JOB_LIMIT ${jobs.maxOutstanding}`,
        `#define CROSSBIND_APP_BUFFER_BUDGET ${jobs.bufferBudgetBytes}`,
    );
    const windows = platform === 'ios' && iosMultipleWindows(config) ? ['#define CROSSBIND_APP_IOS_MULTIPLE_WINDOWS 1'] : [];
    const group = platform === 'ios' && appGroup ? [`#define CROSSBIND_APP_GROUP "${appGroup}"`] : [];
    if (!DESKTOP.includes(platform)) return [comment, ...page, ...windows, ...group, id, name, ''].join('\n');
    // The category goes to the Info.plist and the desktop entry, which the build writes later; any desktop refuses a
    // wrong one here.
    const copyright = appCopyright(config);
    appCategory(config);
    const lines = [
        comment,
        ...page,
        id,
        name,
        ...windowDefines(appWindow(config)),
    ];
    if (platform === 'win32') {
        const version = windowsVersion(config);
        lines.push(`#define CROSSBIND_APP_VERSION "${version.text}"`, `#define CROSSBIND_APP_VERSION_NUMBERS ${version.numbers}`);
        if (copyright) lines.push(`#define CROSSBIND_APP_COPYRIGHT "${copyright}"`);
        // The build writes the icon beside this header.
        if (config.app.icon !== undefined) lines.push('#define CROSSBIND_APP_ICON 1');
    }
    return [...lines, ''].join('\n');
}

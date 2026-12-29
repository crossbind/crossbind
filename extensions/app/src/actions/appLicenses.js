import path from 'node:path';
import { extensionPart } from '../crossbind.js';
import {
    HERMES, HERMES_ANDROID, HERMES_SOURCE, hermesUrl,
} from '../utils/hermes.js';
import resolveAppHostRoot, { resolveAppEmbindJsiRoot } from '../utils/resolveAppHost.js';
import { DESKTOP_PLATFORMS } from './buildApp.js';
import extensionsInApp, { installersFor } from './extensionsInApp.js';
import { ANDROIDX_WEBKIT } from './gradleProject.js';

// What an app's host carries beside crossbind's runtime, pinned as the READMEs beside them in @crossbind/extension-app
// record: React Native's Hermes, JSI's jsi.cpp from the same release, webview/webview, and on Windows the WebView2 SDK's
// headers.
const WEBVIEW = { version: 'cbbdee44afff22867de9fd88a9fc8350d9bdd399', sha256: '10e972a2327b5681474f4aa4499e505eaa4ff659aa995380386f08fd6fc1b763' };
const WEBVIEW2_SDK = { version: '1.0.4258.31', sha256: '56f7f4b8bf9aee4b8efefbbdd4f67d5f74ebd1b100ed0806da71bf76af481aa9' };
const JSI_SHA256 = 'cb6274a22abc93ecc970066539815e716d3e47716e8f93a9971cf4eb5918ffc1';
// The fbjni the Hermes release for Android depends on.
const FBJNI_VERSION = '0.7.0';

const HERMES_BUILDS = {
    linux: {
        sha256: HERMES_SOURCE.sha256,
        sourceUrl: HERMES_SOURCE.url,
        licenseNotes: "Hermes built from its release's source in the linux toolchain image, statically linked into the host",
    },
    win32: {
        sha256: HERMES_SOURCE.sha256,
        sourceUrl: HERMES_SOURCE.url,
        licenseNotes: "Hermes built from its release's source in the windows toolchain image (llvm-mingw), statically linked into the host",
    },
    android: {
        sha256: HERMES_ANDROID.sha256,
        sourceUrl: HERMES_ANDROID.url,
        licenseNotes: "React Native's Hermes for Android, whose libraries the app's Gradle build takes from Maven Central",
    },
};

// What an Android app's Gradle build adds from Maven, and the C++ runtime the app carries beside its host: each a file
// of its own in the app, with its text from @crossbind/extension-app, and the libc++ with the version of the NDK's clang.
function androidAppRows(hostRoot, { clangVersion, textOf }) {
    const shared = {
        npmName: null, sha256: null, licenseSelected: null, isCopyleft: false,
    };
    const apache = { ...shared, license: 'Apache-2.0', licenseDeclared: 'Apache-2.0' };
    const llvmLicense = 'Apache-2.0 WITH LLVM-exception';
    const textIn = (dir, file) => textOf(path.join(hostRoot, 'third_party', dir, file));
    return [
        {
            ...apache,
            name: 'fbjni',
            version: FBJNI_VERSION,
            nativeVersion: FBJNI_VERSION,
            sourceUrl: 'https://github.com/facebookincubator/fbjni',
            licenseNotes: 'libfbjni.so, which Hermes loads and Gradle takes with it; license text: https://github.com/facebookincubator/fbjni/blob/main/LICENSE',
            licenseText: textIn('fbjni', 'LICENSE'),
        },
        {
            ...apache,
            name: 'androidx-webkit',
            version: ANDROIDX_WEBKIT,
            nativeVersion: ANDROIDX_WEBKIT,
            sourceUrl: 'https://developer.android.com/jetpack/androidx/releases/webkit',
            licenseNotes: "androidx.webkit, the WebView's message ports and start scripts, from Google's Maven repository; license text: https://www.apache.org/licenses/LICENSE-2.0.txt",
            licenseText: textIn('androidx-webkit', 'LICENSE'),
        },
        {
            ...shared,
            name: 'llvm-runtimes',
            version: null,
            nativeVersion: clangVersion(),
            license: llvmLicense,
            licenseDeclared: llvmLicense,
            sourceUrl: 'https://github.com/llvm/llvm-project',
            licenseNotes: "libc++ of the android image's NDK, which the app carries as libc++_shared.so; license text: https://github.com/llvm/llvm-project/blob/main/LICENSE.TXT",
            licenseText: textIn('libcxx', 'LICENSE.TXT'),
        },
    ];
}

// The WebView2 SDK headers a Windows host compiles against. webview/webview loads the WebView2 Runtime itself, without the
// SDK's loader.
function windowsAppRows(hostRoot, { textOf }) {
    const license = 'BSD-3-Clause';
    return [{
        npmName: '@crossbind/extension-app',
        name: 'webview2-sdk',
        version: WEBVIEW2_SDK.version,
        nativeVersion: WEBVIEW2_SDK.version,
        sha256: WEBVIEW2_SDK.sha256,
        license,
        licenseDeclared: license,
        licenseSelected: null,
        isCopyleft: false,
        sourceUrl: `https://api.nuget.org/v3-flatcontainer/microsoft.web.webview2/${WEBVIEW2_SDK.version}/microsoft.web.webview2.${WEBVIEW2_SDK.version}.nupkg`,
        licenseNotes: "the WebView2 SDK's headers from the windows toolchain image, whose interface IDs the host compiles in",
        licenseText: textOf(path.join(hostRoot, 'third_party', 'webview2', 'LICENSE')),
    }];
}

const APP_PLATFORMS = ['darwin', 'ios', 'android', 'linux', 'win32'];

// Parts contributing native code to this platform, or to any platform for the combined list.
function extensionsIn(platform) {
    if (!platform) return [...new Map(APP_PLATFORMS.flatMap((one) => extensionsIn(one)).map((extension) => [extension.name, extension])).values()];
    // Some parts (a window with an immersive activity, for instance) are valid only together.
    const extensions = extensionsInApp(platform);
    const { native, java } = extensionPart(extensions, platform);
    const hasCode = new Set([...native, ...java].map(({ name }) => name));
    return extensions.filter(({ name }) => hasCode.has(name));
}

// A row of the code of others an extension carries, by what its licenses list says of it.
const carriedRow = ({ isCopyleft, textOf }, entry, root, notes) => ({
    npmName: null,
    name: entry.name,
    version: null,
    nativeVersion: entry.version,
    sha256: entry.sha256 ?? null,
    license: entry.license,
    licenseDeclared: entry.license,
    licenseSelected: null,
    isCopyleft: isCopyleft(entry.license),
    sourceUrl: entry.source ?? null,
    licenseNotes: entry.notes ?? notes,
    licenseText: textOf(path.join(root, entry.file)),
});

// What the installers of a desktop app carry into what they make.
const installerRows = (platform, api) => (DESKTOP_PLATFORMS[platform] ? installersFor(platform) : [])
    .flatMap(({ name, root, packager }) => (packager.bundled ?? []).map((entry) => carriedRow(api, entry, root, `carried by what the installer ${name} makes`)));

// What an app's extensions bring into it: each extension package's own code, and the code of others each carries, as its
// app.licenses lists it. An extension in the project's own folders is the project's code, as the app is.
function extensionRows(platform, api) {
    const { isCopyleft, packageInfo } = api;
    return extensionsIn(platform).flatMap((extension) => {
        const own = packageInfo(extension.root);
        const owner = own?.manifest.name ?? null;
        const license = own?.manifest.license ?? null;
        const packageRows = own && !own.manifest.private ? [{
            npmName: owner,
            name: owner,
            version: own.manifest.version ?? null,
            nativeVersion: null,
            license,
            licenseDeclared: license,
            licenseSelected: null,
            isCopyleft: Boolean(license) && isCopyleft(license),
            sourceUrl: own.manifest.homepage ?? null,
            licenseNotes: `the app extension ${extension.name}, which the app's host compiles in`,
            licenseText: own.licenseText,
        }] : [];
        const carried = (extension.app.licenses ?? []).map((entry) => carriedRow(
            api,
            entry,
            extension.root,
            `carried by the app extension ${extension.name}${owner ? ` of ${owner}` : ''}, which the app's host compiles in`,
        ));
        return [...packageRows, ...carried];
    });
}

function appRuntimeRows(platform, api) {
    const { runtimeRows, textOf } = api;
    const hostRoot = resolveAppHostRoot();
    const hermesLicense = textOf(path.join(hostRoot, 'third_party', 'jsi', 'LICENSE'));
    const mit = {
        npmName: '@crossbind/extension-app', license: 'MIT', licenseDeclared: 'MIT', licenseSelected: null, isCopyleft: false,
    };
    const hermes = HERMES_BUILDS[platform] ?? {
        sha256: HERMES.sha256,
        sourceUrl: hermesUrl(HERMES.version),
        licenseNotes: "React Native's Hermes for Apple platforms, which the app carries as hermesvm.framework",
    };
    return [
        ...runtimeRows(resolveAppEmbindJsiRoot(), 'the embind-jsi runtime, the app host and the bindings crossbind generates'),
        {
            ...mit,
            ...hermes,
            name: 'hermes',
            version: HERMES.version,
            nativeVersion: HERMES.version,
            licenseText: hermesLicense,
        },
        {
            ...mit,
            name: 'jsi',
            version: HERMES.version,
            nativeVersion: HERMES.version,
            sha256: JSI_SHA256,
            sourceUrl: 'https://github.com/facebook/hermes',
            licenseNotes: "JSI's jsi.cpp from the same Hermes release, compiled into the host",
            licenseText: hermesLicense,
        },
        ...(platform === 'android' ? androidAppRows(hostRoot, api) : []),
        ...(platform === 'win32' ? windowsAppRows(hostRoot, api) : []),
        // A mobile app makes its window with UIKit or an Android activity, without webview/webview.
        ...(['ios', 'android'].includes(platform) ? [] : [{
            ...mit,
            name: 'webview',
            version: WEBVIEW.version,
            nativeVersion: WEBVIEW.version,
            sha256: WEBVIEW.sha256,
            sourceUrl: 'https://github.com/webview/webview',
            licenseNotes: 'webview/webview, with the local patches @crossbind/extension-app lists',
            licenseText: textOf(path.join(hostRoot, 'third_party', 'webview', 'LICENSE')),
        }]),
    ];
}

// What an app of the platform carries beyond its project's libraries, for its license report: the host's runtime, and
// the code its extensions and its installers bring.
export default function appLicenseRows(platform, api) {
    return { runtime: appRuntimeRows(platform, api), carried: [...extensionRows(platform, api), ...installerRows(platform, api)] };
}

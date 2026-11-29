import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import state from '../state/index.js';
import loadJs from '../utils/loadJs.js';
import { isCopyleft } from '../utils/licenseReport.js';
import familyManifestOf from '../utils/familyManifest.js';
import { wasiToolchainIdentity } from '../utils/provenance.js';
import { getDockerImage, imageRoleFor } from '../utils/pullDockerImage.js';
import { resolveWasiSdkPath } from '../utils/wasiToolchain.js';
import resolveEmbindNapiRoot, { resolveEmbindJsiRoot } from '../utils/resolveEmbindNapi.js';
import resolveAppHostRoot, { resolveAppEmbindJsiRoot } from '../utils/resolveAppHost.js';
import {
    HERMES, HERMES_ANDROID, HERMES_SOURCE, hermesUrl,
} from '../utils/hermes.js';
import { installersFor } from './appInstaller.js';
import { DESKTOP_PLATFORMS } from './buildApp.js';
import extensionsInApp from './extensionsInApp.js';
import { ANDROIDX_WEBKIT } from './gradleProject.js';
import { extensionPackage, extensionPart } from '../utils/appExtensions.js';
import { declaredSources, declarationOf, dependenciesOf } from '../utils/packageSources.js';
import { shippedBundledLicense } from '../utils/bundledLicenses.js';
import toolchainNoticesDir, { MINGW_NOTICE, NATIVE_NOTICES, WASM_NOTICES } from '../utils/toolchainNotices.js';
import { appRustReleaseDirs } from '../utils/appRustCrates.js';
import { cargoTripleFor } from '../utils/cargoTarget.js';
import { RUST_LICENSES, RUST_NOTICES, rustNotice } from '../utils/rustLicenses.js';
import { TARGETS, targetPathOf } from '../utils/targets.js';

const LEGACY_LICENSE_FILES = ['LICENSE', 'LICENSE.md', 'LICENSE.txt', 'COPYING'];
const WASI_LIBC_LICENSE = 'Apache-2.0 WITH LLVM-exception OR Apache-2.0 OR MIT';
const CROSSBIND_ROOT = fileURLToPath(new URL('../..', import.meta.url));
const MISSING_TEXT = '(missing: build the package once to extract the upstream source)';

function packageLicenseFile(dir) {
    return LEGACY_LICENSE_FILES.map((name) => path.join(dir, name)).find((file) => fs.existsSync(file));
}

// License texts come from any extracted upstream source tree of the family (variants share the tarball).
function findSourceDir(familyDir) {
    const parent = path.dirname(familyDir);
    for (const entry of fs.readdirSync(parent)) {
        const src = path.join(parent, entry, '.crossbind', 'build', 'source');
        if (fs.existsSync(src)) return src;
    }
    return null;
}

function readLicenseTexts(files, locate) {
    const texts = (files || []).map((file) => {
        const filePath = locate(file);
        const body = filePath && fs.existsSync(filePath)
            ? fs.readFileSync(filePath, 'utf8').trim()
            : MISSING_TEXT;
        return `=== ${file} ===\n\n${body}`;
    });
    return texts.length > 0 ? texts.join('\n\n') : null;
}

// Vendored copies compiled into the artifact (recipe `bundled` map, keyed by platform)
// become first-class notice/SBOM rows with texts from the family source tree, or from the dist
// of whichever package of the family shipped them, and the source of the package they come in.
async function bundledRowsOf(node, platform, familyProjects, sourceUrl) {
    const recipe = await loadJs(node.paths.project, 'crossbind.build');
    const entries = recipe?.bundled?.[platform];
    if (!entries || entries.length === 0) return [];
    const family = familyManifestOf(node);
    const sourceDir = family ? findSourceDir(family.dir) : null;
    return entries.map((entry) => ({
        name: entry.name,
        npmName: null,
        version: null,
        nativeVersion: entry.version || null,
        license: entry.license,
        licenseDeclared: entry.license,
        licenseSelected: null,
        licenseNotes: `${entry.notes ? `${entry.notes}; ` : ''}vendored inside ${node.general.name} ${node.package?.nativeVersion || ''}`.trim(),
        sha256: null,
        sourceUrl,
        licenseText: readLicenseTexts(entry.files, (file) => (sourceDir
            ? path.join(sourceDir, file)
            : shippedBundledLicense(familyProjects, entry.name, file))),
        isCopyleft: isCopyleft(entry.license),
    }));
}

// The wasi toolchain statically links its C/C++ runtime into every artifact; the
// notice rows pin the identities from the actual sdk (or point at the docker digest).
function wasiToolchainRows(target) {
    const sdkPath = resolveWasiSdkPath(state.config.system);
    const identity = sdkPath && fs.existsSync(`${sdkPath}/bin/clang`) ? wasiToolchainIdentity(sdkPath) : null;
    // The image by its digest: an app's package carries no crossbind.provenance that would name it.
    const sdkLabel = identity?.version
        ? `wasi-sdk ${identity.version}`
        : `the wasi-sdk of ${getDockerImage(imageRoleFor(target))}`;
    const libcRef = identity?.['wasi-libc'] || 'main';
    const llvmRef = identity?.llvm || 'main';
    const shared = {
        npmName: null, version: null, sha256: null, licenseSelected: null, licenseText: null, isCopyleft: false,
    };
    return [
        {
            ...shared,
            name: 'wasi-libc',
            nativeVersion: identity?.['wasi-libc'] || null,
            license: WASI_LIBC_LICENSE,
            licenseDeclared: WASI_LIBC_LICENSE,
            sourceUrl: `https://github.com/WebAssembly/wasi-libc/tree/${libcRef}`,
            licenseNotes: `C runtime statically linked by ${sdkLabel}; license texts: https://github.com/WebAssembly/wasi-libc/blob/${libcRef}/LICENSE-APACHE-LLVM , .../LICENSE-APACHE , .../LICENSE-MIT (musl and cloudlibc portions are documented there)`,
        },
        {
            ...shared,
            name: 'llvm-runtimes',
            nativeVersion: identity?.['llvm-version'] || null,
            license: 'Apache-2.0 WITH LLVM-exception',
            licenseDeclared: 'Apache-2.0 WITH LLVM-exception',
            sourceUrl: `https://github.com/llvm/llvm-project/tree/${llvmRef}`,
            licenseNotes: `libc++, libc++abi, compiler-rt and libunwind statically linked by ${sdkLabel}; license text: https://github.com/llvm/llvm-project/blob/${llvmRef}/LICENSE.TXT`,
        },
    ];
}

// What a build copied out of its toolchain image (actions/wasmNotices.js, actions/nativeNotices.js): a file's text, or a
// license file's under its name.
function toolchainNotice(platform, file) {
    const build = state.config?.paths?.build;
    const notice = build ? path.join(build, toolchainNoticesDir(platform), file) : null;
    return notice && fs.existsSync(notice) ? fs.readFileSync(notice, 'utf8').trim() : null;
}

function toolchainNoticeText(platform, file) {
    const text = toolchainNotice(platform, file);
    return text ? `=== ${file} ===\n\n${text}` : null;
}

const clangVersionOf = (text) => text?.match(/clang version (\S+)/)?.[1] ?? null;

// libc++ spells 19.1.7 as 190107.
function libcxxVersionOf(text) {
    const number = Number(text?.match(/_LIBCPP_VERSION\s+(\d+)/)?.[1]);
    return number ? `${Math.floor(number / 10000)}.${Math.floor(number / 100) % 100}.${number % 100}` : null;
}

function mingwVersionOf(text) {
    const part = (name) => text?.match(new RegExp(`__MINGW64_VERSION_${name}\\s+(\\d+)`))?.[1];
    return part('MAJOR') ? [part('MAJOR'), part('MINOR') ?? 0, part('BUGFIX') ?? 0].join('.') : null;
}

// A wasm module statically links Emscripten's runtime and system libraries (its musl-based libc among them) and LLVM's
// C++ runtime from the same toolchain image, whose texts and versions the build copied out of it.
function wasmToolchainRows() {
    const shared = {
        npmName: null, version: null, nativeVersion: null, sha256: null, licenseSelected: null, licenseText: null, isCopyleft: false,
    };
    return [
        {
            ...shared,
            name: 'emscripten',
            nativeVersion: toolchainNotice('wasm', WASM_NOTICES.emscriptenVersion)?.replaceAll('"', '') || null,
            license: 'MIT OR NCSA',
            licenseDeclared: 'MIT OR NCSA',
            sourceUrl: 'https://github.com/emscripten-core/emscripten',
            licenseNotes: "Emscripten's runtime and system libraries, its musl-based libc among them, statically linked into the module; license text: https://github.com/emscripten-core/emscripten/blob/main/LICENSE",
            licenseText: toolchainNoticeText('wasm', WASM_NOTICES.emscriptenText),
        },
        {
            ...shared,
            name: 'llvm-runtimes',
            license: 'Apache-2.0 WITH LLVM-exception',
            licenseDeclared: 'Apache-2.0 WITH LLVM-exception',
            nativeVersion: clangVersionOf(toolchainNotice('wasm', WASM_NOTICES.llvmVersion)),
            sourceUrl: 'https://github.com/llvm/llvm-project',
            licenseNotes: "libc++, libc++abi and compiler-rt of Emscripten's LLVM, statically linked into the module; license text: https://github.com/llvm/llvm-project/blob/main/LICENSE.TXT",
            licenseText: toolchainNoticeText('wasm', WASM_NOTICES.llvmText),
        },
    ];
}

// The notices of one runtime a build copied out of its toolchain image, each under its file's name.
function toolchainNoticeTexts(platform, pattern) {
    const build = state.config?.paths?.build;
    const dir = build ? path.join(build, toolchainNoticesDir(platform)) : null;
    if (!dir || !fs.existsSync(dir)) return null;
    const texts = fs.readdirSync(dir).filter((file) => pattern.test(file)).sort()
        .map((file) => `=== ${file} ===\n\n${fs.readFileSync(path.join(dir, file), 'utf8').trim()}`);
    return texts.length > 0 ? texts.join('\n\n') : null;
}

// A Linux or Windows addon, app or executable carries its C++ runtime; a Windows one also carries parts of the
// mingw-w64 runtime and winpthreads, whose licenses ask for their notices in binary distributions.
// A macOS binary uses the system's C++ runtime. Their texts and versions are what the link copied out of its image.
function addonToolchainRows(platform) {
    const shared = {
        npmName: null, version: null, nativeVersion: null, sha256: null, licenseSelected: null, licenseText: null, isCopyleft: false,
    };
    const llvmLicense = 'Apache-2.0 WITH LLVM-exception';
    const llvmRuntimes = {
        ...shared,
        name: 'llvm-runtimes',
        license: llvmLicense,
        licenseDeclared: llvmLicense,
        sourceUrl: 'https://github.com/llvm/llvm-project',
        licenseText: toolchainNoticeText(platform, NATIVE_NOTICES.llvmText),
    };
    const llvmText = 'license text: https://github.com/llvm/llvm-project/blob/main/LICENSE.TXT';
    if (platform === 'linux' || platform === 'linuxmusl') {
        return [{
            ...llvmRuntimes,
            nativeVersion: libcxxVersionOf(toolchainNotice(platform, NATIVE_NOTICES.libcxxVersion)),
            licenseNotes: `libc++ and libc++abi of the linux toolchain image, statically linked into the binary; ${llvmText}`,
        }];
    }
    const mingwLicense = 'LicenseRef-MinGW-w64-runtime';
    return [
        {
            ...llvmRuntimes,
            nativeVersion: clangVersionOf(toolchainNotice('win32', NATIVE_NOTICES.clangVersion)),
            licenseNotes: `libc++, libc++abi, libunwind and compiler-rt of the windows toolchain image (llvm-mingw), statically linked into the binary; ${llvmText}`,
        },
        {
            ...shared,
            name: 'mingw-w64-runtime',
            nativeVersion: mingwVersionOf(toolchainNotice('win32', NATIVE_NOTICES.mingwVersion)),
            license: mingwLicense,
            licenseDeclared: mingwLicense,
            sourceUrl: 'https://github.com/mingw-w64/mingw-w64',
            licenseNotes: 'the mingw-w64 startup code and winpthreads, statically linked into the binary; a binary distribution includes their notices: https://github.com/mingw-w64/mingw-w64/blob/master/COPYING.MinGW-w64-runtime/COPYING.MinGW-w64-runtime.txt and https://github.com/mingw-w64/mingw-w64/blob/master/mingw-w64-libraries/winpthreads/COPYING (the windows image carries both in /opt/licenses/llvm-mingw)',
            licenseText: toolchainNoticeTexts('win32', MINGW_NOTICE),
            isNoticeRequired: true,
        },
    ];
}

// A static musl executable carries musl's libc, whose MIT license asks every copy for its notice. Its text and version
// are what the link copied out of its image; an addon and a library leave the C library to what runs them.
function muslRow() {
    return {
        npmName: null,
        version: null,
        sha256: null,
        licenseSelected: null,
        isCopyleft: false,
        name: 'musl',
        license: 'MIT',
        licenseDeclared: 'MIT',
        sourceUrl: 'https://git.musl-libc.org/cgit/musl',
        nativeVersion: toolchainNotice('linuxmusl', NATIVE_NOTICES.muslVersion),
        licenseText: toolchainNoticeText('linuxmusl', NATIVE_NOTICES.muslText),
        licenseNotes: 'the musl libc of the linux toolchain image, statically linked into the executable',
        isNoticeRequired: true,
    };
}

const BINARY_KINDS = { node: 'addon', app: 'app', native: 'executable' };

// The runtimes a binary carries without the notice their licenses ask its distribution for, which its link copies out of
// the image. A list of no binary (no runtimeEnv), such as a static library's, leaves those notices to the binary's own.
export function missingNotices(rows, { platform, runtimeEnv }) {
    const kind = BINARY_KINDS[runtimeEnv];
    if (!kind) return [];
    return rows
        .filter((row) => row.isNoticeRequired && !row.licenseText)
        .map((row) => `x ${row.name}: its license asks a distribution of the ${platform} ${kind} for its notices, and the list has none; build the ${platform} ${kind}, whose link copies them out of its toolchain image`);
}

const versionOf = (dir) => JSON.parse(fs.readFileSync(path.join(dir, 'package.json'), 'utf8')).version;
const textOf = (file) => fs.readFileSync(file, 'utf8').trim();

const RUNTIME_ROW = {
    nativeVersion: null, sha256: null, licenseSelected: null, isCopyleft: false, isRuntime: true,
};

// crossbind's own code: what an addon and an app host compile in, or the JavaScript a wasm module's glue bundles.
function crossbindRow(notes) {
    return {
        ...RUNTIME_ROW,
        name: 'crossbind',
        npmName: 'crossbind',
        version: versionOf(CROSSBIND_ROOT),
        license: 'MIT',
        licenseDeclared: 'MIT',
        sourceUrl: 'https://github.com/crossbind/crossbind',
        licenseNotes: notes,
        licenseText: textOf(path.join(CROSSBIND_ROOT, 'LICENSE')),
    };
}

// crossbind's runtime, which an addon and an app host compile in: embind-jsi, which adapts Emscripten's embind.
function runtimeRows(jsiRoot, notes) {
    return [
        crossbindRow(notes),
        {
            ...RUNTIME_ROW,
            name: 'emscripten-embind',
            npmName: '@crossbind/core-embind-jsi',
            version: versionOf(jsiRoot),
            license: 'MIT OR NCSA',
            licenseDeclared: 'MIT OR NCSA',
            sourceUrl: 'https://github.com/emscripten-core/emscripten',
            licenseNotes: "Emscripten's embind, adapted by @crossbind/core-embind-jsi",
            licenseText: textOf(path.join(jsiRoot, 'LICENSE')),
        },
    ];
}

// A Node-API addon compiles in crossbind's runtime and node-api-jsi. The loader bundles the JavaScript half of the
// same runtime.
function nodeRuntimeRows({ isAddon }) {
    const rows = runtimeRows(resolveEmbindJsiRoot(), 'the embind-jsi and embind-napi runtime and the bindings crossbind generates');
    if (!isAddon) return rows;
    const napiRoot = resolveEmbindNapiRoot();
    return [...rows, {
        nativeVersion: null,
        sha256: null,
        licenseSelected: null,
        isCopyleft: false,
        name: 'node-api-jsi',
        npmName: '@crossbind/core-embind-napi',
        version: versionOf(napiRoot),
        license: 'MIT',
        licenseDeclared: 'MIT',
        sourceUrl: 'https://github.com/microsoft/node-api-jsi',
        licenseNotes: 'JSI over Node-API, with the local patches @crossbind/core-embind-napi lists',
        licenseText: textOf(path.join(napiRoot, 'third_party', 'node-api-jsi', 'LICENSE')),
    }];
}

// What an app's host carries beside crossbind's runtime, pinned as the READMEs beside them in @crossbind/core-app-host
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
// of its own in the app, with its text from @crossbind/core-app-host, and the libc++ with the version of the NDK's clang.
function androidAppRows(hostRoot) {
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
            nativeVersion: clangVersionOf(toolchainNotice('android', NATIVE_NOTICES.clangVersion)),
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
function windowsAppRows(hostRoot) {
    const license = 'BSD-3-Clause';
    return [{
        npmName: '@crossbind/core-app-host',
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

// The extensions an app of this platform has, of any platform's without one: crossbind's own that bring it code, and those
// crossbind.config.js lists.
function extensionsIn(platform) {
    if (!platform) return [...new Map(APP_PLATFORMS.flatMap((one) => extensionsIn(one)).map((extension) => [extension.name, extension])).values()];
    const listed = (state.config.extensions ?? []).map(({ name }) => name);
    const hasCode = (extension) => {
        const { native, java } = extensionPart([extension], platform);
        return native.length > 0 || java.length > 0;
    };
    return extensionsInApp(platform).filter((extension) => listed.includes(extension.name) || hasCode(extension));
}

// A row of the code of others an extension carries, by what its licenses list says of it.
const carriedRow = (entry, root, notes) => ({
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
const installerRows = (platform) => (DESKTOP_PLATFORMS[platform] ? installersFor({ platform }) : [])
    .flatMap(({ name, root, installer }) => (installer.licenses ?? []).map((entry) => carriedRow(entry, root, `carried by what the installer ${name} makes`)));

// What an app's extensions bring into it: each extension package's own code, and the code of others each carries, as its
// app.licenses lists it. An extension in the project's own folders is the project's code, as the app is.
function extensionRows(platform) {
    return extensionsIn(platform).flatMap((extension) => {
        const own = extensionPackage(extension.root, state.config.paths.base);
        const owner = own?.manifest.name ?? null;
        const license = own?.manifest.license ?? null;
        const shipped = own && packageLicenseFile(own.dir);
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
            licenseText: shipped ? textOf(shipped) : null,
        }] : [];
        const carried = (extension.app.licenses ?? []).map((entry) => carriedRow(
            entry,
            extension.root,
            `carried by the app extension ${extension.name}${owner ? ` of ${owner}` : ''}, which the app's host compiles in`,
        ));
        return [...packageRows, ...carried];
    });
}

function appRuntimeRows(platform) {
    const hostRoot = resolveAppHostRoot();
    const hermesLicense = textOf(path.join(hostRoot, 'third_party', 'jsi', 'LICENSE'));
    const mit = {
        npmName: '@crossbind/core-app-host', license: 'MIT', licenseDeclared: 'MIT', licenseSelected: null, isCopyleft: false,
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
        ...(platform === 'android' ? androidAppRows(hostRoot) : []),
        ...(platform === 'win32' ? windowsAppRows(hostRoot) : []),
        // A mobile app makes its window with UIKit or an Android activity, without webview/webview.
        ...(['ios', 'android'].includes(platform) ? [] : [{
            ...mit,
            name: 'webview',
            version: WEBVIEW.version,
            nativeVersion: WEBVIEW.version,
            sha256: WEBVIEW.sha256,
            sourceUrl: 'https://github.com/webview/webview',
            licenseNotes: 'webview/webview, with the local patches @crossbind/core-app-host lists',
            licenseText: textOf(path.join(hostRoot, 'third_party', 'webview', 'LICENSE')),
        }]),
    ];
}

async function buildRow(node) {
    const recipe = await loadJs(node.paths.project, 'crossbind.build');
    const manifest = node.package || null;
    const nativeVersion = manifest?.nativeVersion || null;
    let sourceUrl = null;
    if (recipe?.getURL && nativeVersion) {
        try {
            sourceUrl = recipe.getURL(nativeVersion);
        } catch (e) {
            sourceUrl = null;
        }
    }
    const family = familyManifestOf(node);
    // A project's own code is at its repository; its homepage is where its docs are.
    if (!sourceUrl) sourceUrl = repositoryUrl(family?.manifest) || repositoryUrl(manifest) || manifest?.homepage || null;

    // The upstream identity scanners match a component on: the project's own name, and its CPE where NVD has one.
    const identity = family?.manifest?.crossbind?.upstream ?? null;
    const upstream = identity?.license || null;
    let license;
    let licenseText;
    if (upstream) {
        license = upstream.selected || upstream.declared;
        const sourceDir = findSourceDir(family.dir);
        const fromSource = sourceDir ? readLicenseTexts(upstream.files, (file) => path.join(sourceDir, file)) : null;
        const isComplete = Boolean(fromSource) && !fromSource.includes(MISSING_TEXT);
        // An installed package has no extracted source, and some upstreams name no license file; the package
        // ships the upstream text as its LICENSE either way.
        const shipped = isComplete ? null : packageLicenseFile(node.paths.project);
        if (isComplete) licenseText = fromSource;
        else if (shipped) licenseText = `=== ${path.basename(shipped)} ===\n\n${fs.readFileSync(shipped, 'utf8').trim()}`;
        else licenseText = readLicenseTexts(upstream.files, () => null);
    } else if (family && family.dir !== node.paths.project) {
        // The package the alias names holds the code: a published binary's own license field is the expression of
        // everything it links, which this row would otherwise repeat as its own.
        license = family.manifest.license || manifest?.license || null;
        const own = packageLicenseFile(family.dir) ?? packageLicenseFile(node.paths.project);
        licenseText = own ? fs.readFileSync(own, 'utf8') : null;
    } else {
        license = manifest?.license || null;
        const legacy = packageLicenseFile(node.paths.project);
        licenseText = legacy ? fs.readFileSync(legacy, 'utf8') : null;
    }

    return {
        name: identity?.name ?? node.general.name,
        npmName: manifest?.name || null,
        version: manifest?.version || null,
        nativeVersion,
        cpe: identity?.cpe ? `cpe:2.3:a:${identity.cpe}:${nativeVersion ?? '*'}:*:*:*:*:*:*:*` : null,
        license,
        licenseDeclared: upstream?.declared || null,
        licenseSelected: upstream?.selected || null,
        licenseNotes: upstream?.notes || null,
        sha256: recipe?.sha256 || null,
        sourceUrl,
        licenseText,
        isCopyleft: isCopyleft(license),
        isPort: Boolean(upstream),
        shipsData: shipsData(node),
    };
}

export function repositoryUrl(manifest) {
    const repository = typeof manifest?.repository === 'string' ? manifest.repository : manifest?.repository?.url;
    return repository ? repository.replace(/^git\+/, '').replace(/\.git$/, '') : null;
}

// The data a dependency declares (GDAL's and PROJ's) travels with the package that ships the module or its loader.
function shipsData(node) {
    return (node.targetSpecs ?? []).some((entry) => entry?.specs?.data && Object.keys(entry.specs.data).length > 0);
}

// The facts of a package source's package come from its recipe, and its texts from the licenses/ its package ships.
function sourcePackageRow(node) {
    const { name: source, package: pkg } = node.general.packageSource;
    const licenseDir = `${node.paths.project}/licenses`;
    const files = fs.existsSync(licenseDir)
        ? fs.readdirSync(licenseDir, { recursive: true, withFileTypes: true }).filter((entry) => entry.isFile())
        : [];
    const texts = files.map((entry) => path.join(entry.parentPath, entry.name)).sort()
        .map((file) => `=== ${path.relative(licenseDir, file)} ===\n\n${fs.readFileSync(file, 'utf8').trim()}`);
    return {
        name: pkg.name,
        npmName: null,
        version: null,
        nativeVersion: pkg.version,
        license: pkg.license,
        licenseDeclared: null,
        licenseSelected: null,
        licenseNotes: `built from the ${source} package ${pkg.ref}`,
        sha256: pkg.source?.sha256 ?? null,
        sourceUrl: pkg.source?.url ?? pkg.homepage ?? null,
        licenseText: texts.length > 0 ? texts.join('\n\n') : null,
        isCopyleft: isCopyleft(pkg.license),
        purl: `pkg:${source}/${pkg.name}@${pkg.version}`,
    };
}

// The packages of package sources join the graph from the stage a build makes; without it they would be left out unseen.
function assertSourcesStaged() {
    declaredSources(state.config).forEach(({ name }) => {
        const attached = new Set(state.config.allDependencies.filter((d) => d.general.packageSource?.name === name)
            .map((d) => d.general.packageSource.package.name));
        const missing = Object.keys(dependenciesOf(state.config, name)).filter((pkg) => !attached.has(pkg));
        if (missing.length > 0) {
            throw new Error(`crossbind: the ${name} packages ${missing.join(', ')} are not installed for the current ${declarationOf(name)}, so their rows would be missing. Build the project first.`);
        }
    });
}

// The libraries whose recipes vendor copies for some platform, which only a listing for that platform includes.
export async function vendoringLibraries() {
    const names = [];
    for (const node of [state.config, ...state.config.allDependencies]) {
        if (!node?.paths?.project || node.general?.packageSource) continue;
        const recipe = await loadJs(node.paths.project, 'crossbind.build');
        const isVendoring = Object.values(recipe?.bundled ?? {}).some((entries) => entries?.length > 0);
        if (isVendoring && !names.includes(node.general.name)) names.push(node.general.name);
    }
    return names;
}

const CRATES_IO = /^(registry\+https:\/\/github\.com\/rust-lang\/crates\.io-index|sparse\+https:\/\/index\.crates\.io\/?)$/;
const RUST_STD_LICENSE = 'Apache-2.0 OR MIT';

// Where a crate's source is, from its record, which a package's prebuilt brings as a download's data: its page on
// crates.io, or the https address its source names past its `+`; any other scheme gives none.
function crateSourceUrl({ name, version, source }) {
    if (typeof source !== 'string') return null;
    if (CRATES_IO.test(source)) return `https://crates.io/crates/${encodeURIComponent(name)}/${encodeURIComponent(version)}`;
    try {
        const address = new URL(source.replace(/^[a-z]+\+/, '').replace(/[?#].*$/, ''));
        return address.protocol === 'https:' ? address.href : null;
    } catch {
        return null;
    }
}

// A license file a crate's manifest names and its build did not read: outside its source, or no regular file of it.
const unreadLicenseFile = ({ file, isOutside }) => `its manifest names ${JSON.stringify(file)} as its license file, ${isOutside ? 'outside its source' : 'which is no regular file of its source'}, and it was not read`;

const crateRow = (crate) => ({
    name: crate.name,
    npmName: null,
    version: null,
    nativeVersion: crate.version,
    license: crate.license,
    licenseDeclared: crate.license,
    licenseSelected: null,
    licenseNotes: [
        'a crate the module links, as cargo fetched it',
        ...(crate.licenseText ? [] : ['its source holds no license text']),
        ...(crate.licenseFileUnread ? [unreadLicenseFile(crate.licenseFileUnread)] : []),
    ].join('; '),
    licenseFileUnread: crate.licenseFileUnread ?? null,
    sha256: null,
    sourceUrl: crateSourceUrl(crate),
    licenseText: crate.licenseText,
    isCopyleft: isCopyleft(crate.license),
    isRust: true,
    isCrate: true,
    purl: `pkg:cargo/${crate.name}@${crate.version}`,
});

// Rust's standard library, which a module with Rust links, with the crates it carries: the notice its toolchain keeps
// names each with its license.
const rustStdRow = ({ version, licenseText }) => ({
    ...RUNTIME_ROW,
    name: 'rust-std',
    npmName: null,
    version: null,
    nativeVersion: version,
    license: RUST_STD_LICENSE,
    licenseDeclared: RUST_STD_LICENSE,
    sourceUrl: 'https://github.com/rust-lang/rust',
    licenseNotes: "Rust's standard library, statically linked into the module, with the crates it carries, each named with its license in its toolchain's COPYRIGHT-library.html",
    licenseText,
    isRust: true,
});

// The archives Rust made for a platform, each with the node that builds it: the app's own Rust (none), and each Rust
// package's prebuilt, which a package publishes with the record its build wrote beside it of the crates it links.
function rustArchivesOf(platform) {
    const targets = TARGETS.filter((target) => target.platform === platform && cargoTripleFor(target));
    const cache = state.config.paths?.cache;
    const packages = [state.config, ...state.config.allDependencies]
        .filter((node) => node?.export?.type === 'cargo' && node.paths?.output)
        .flatMap((node) => [...new Set(targets.map(targetPathOf))].map((target) => ({ dir: `${node.paths.output}/prebuilt/${target}`, node })))
        .filter(({ dir }) => fs.existsSync(`${dir}/lib`));
    const app = cache ? appRustReleaseDirs(cache, targets).map((dir) => ({ dir, node: null })) : [];
    return [...app, ...packages];
}

// What the reader does about an archive built before its build recorded what it links: build the project's own Rust
// again, or the package it is, or one of its workspace in its folder; for a package it installed, take a release of it
// that this crossbind or a later one built.
function remedyOf({ dir, node }, platform) {
    if (!node) return `this project's Rust for ${platform} (${dir}): build it again`;
    const name = node.package?.name ?? node.general?.name;
    if (node === state.config) return `this package's prebuilt for ${platform} (${dir}): build it again`;
    if (node.paths.project.split(/[\\/]/).includes('node_modules')) {
        return `${name}'s prebuilt for ${platform} (${dir}): take a release of ${name} that crossbind ${versionOf(CROSSBIND_ROOT)} or a later one built`;
    }
    return `${name}'s prebuilt for ${platform} (${dir}): build ${name} again in ${node.paths.project}`;
}

// What the Rust of a platform's build links, as each archive's build recorded it where its cargo ran: each crate once,
// and Rust's own library. An archive built before such a record was written stops the list instead of leaving its
// crates out of it, saying what to do about each.
function rustRows(platform) {
    const archives = rustArchivesOf(platform);
    if (archives.length === 0) return [];
    const unrecorded = archives.filter(({ dir }) => !fs.existsSync(`${dir}/${RUST_LICENSES}`));
    if (unrecorded.length > 0) {
        const remedies = unrecorded.map((archive) => `  ${remedyOf(archive, platform)}`).join('\n');
        throw new Error(`crossbind: Rust built before crossbind recorded the crates it links, which the list would leave out:\n${remedies}`);
    }
    const crates = new Map();
    archives.forEach(({ dir }) => JSON.parse(fs.readFileSync(`${dir}/${RUST_LICENSES}`, 'utf8')).crates
        .forEach((crate) => crates.set(`${crate.name}@${crate.version}`, crate)));
    const build = state.config.paths?.build;
    const notice = rustNotice(build ? path.join(build, toolchainNoticesDir(platform), RUST_NOTICES.dir) : null);
    return [...[...crates.values()].map(crateRow), rustStdRow(notice)];
}

// The Rust a list carries without the text of its license, which `--check` fails on as on a package's own: a crate whose
// source holds none, or whose manifest names a license file the build did not read, or Rust's own library where the
// build copied no notice of it from its toolchain.
export function missingTexts(rows) {
    return rows
        .filter((row) => row.isRust && (!row.licenseText || row.licenseFileUnread))
        .map((row) => {
            if (!row.isCrate) {
                return `x ${row.name}: no notice of Rust's standard library was copied beside the build; a build whose cargo runs, or which links in a toolchain image, copies its toolchain's`;
            }
            const why = row.licenseFileUnread ? unreadLicenseFile(row.licenseFileUnread) : 'its source, as cargo fetched it, holds no license text';
            return `x ${row.name} ${row.nativeVersion}: ${why}`;
        });
}

// platform (optional, e.g. 'wasi') additionally includes what that platform's
// artifact statically links beyond the package graph: recipe-declared vendored
// copies and the toolchain runtime, and for wasm crossbind's runtime, which the
// module's glue bundles. runtimeEnv 'node' adds the crossbind runtime an
// addon of that platform compiles in, or without a platform the one its loader bundles;
// runtimeEnv 'app' adds what an app's host carries; runtimeEnv 'native' adds the C library
// a static musl executable links.
export default async function collectLicenseRows(platform = null, { runtimeEnv = null } = {}) {
    assertSourcesStaged();
    // The root package is a component too when it is a port: leaf -wasi packages have no deps but ship
    // their own upstream. A dependency that is no port, such as a library a project publishes, is one by
    // its package name; a private package is the project's own code, like the app.
    const keyOf = ({ general, package: manifest }) => (general.packageSource
        ? `${general.packageSource.name}:${general.packageSource.package.name}`
        : general.alias?.package ?? manifest?.name);
    const nodes = [state.config, ...state.config.allDependencies]
        .filter((node, index) => node?.paths?.project
            && (node.general?.alias?.package || node.general?.packageSource || (index > 0 && node.package?.name && !node.package.private)));
    // A project can depend on a library's packages for several platforms; the report names the one its platform links.
    const target = platform ? state.targets?.find((t) => t.platform === platform) : null;
    const serves = (node) => !target || node.functions?.isEnabled?.(target) !== false;
    const rows = [];
    const seen = new Set();
    for (const listed of nodes) {
        const key = keyOf(listed);
        if (seen.has(key)) continue;
        seen.add(key);
        const node = nodes.find((other) => keyOf(other) === key && serves(other)) ?? listed;
        const row = node.general.packageSource ? sourcePackageRow(node) : await buildRow(node);
        rows.push(row);
        // A package source's package folder is written from what its recipe produced: nothing there is run.
        if (platform && !node.general.packageSource) {
            const familyProjects = nodes.filter((other) => keyOf(other) === key).map((other) => other.paths.project);
            rows.push(...await bundledRowsOf(node, platform, familyProjects, row.sourceUrl));
        }
    }
    if (platform) rows.push(...rustRows(platform));
    if (platform === 'wasi') rows.push(...wasiToolchainRows(target));
    if (platform === 'wasm') rows.push(...wasmToolchainRows(), crossbindRow("crossbind's JavaScript runtime, which the module's glue bundles"));
    if (['linux', 'linuxmusl', 'win32'].includes(platform)) rows.push(...addonToolchainRows(platform));
    if (platform === 'linuxmusl' && runtimeEnv === 'native') rows.push(muslRow());
    if (runtimeEnv === 'node') rows.push(...nodeRuntimeRows({ isAddon: platform !== null }));
    if (runtimeEnv === 'app') {
        rows.push(...appRuntimeRows(platform));
        // A library two extensions carry, or one the app has already, is listed once for each version the app ships.
        const versionOf = (row) => `${row.name}@${row.nativeVersion ?? row.version}`;
        const listed = new Set(rows.map(versionOf));
        for (const row of [...extensionRows(platform), ...installerRows(platform)]) {
            if (listed.has(versionOf(row))) continue;
            listed.add(versionOf(row));
            rows.push(row);
        }
    }
    return rows.sort((a, b) => a.name.localeCompare(b.name));
}

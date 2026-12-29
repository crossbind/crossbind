import introduction from './introduction.js';
import quickStart from './quick-start.js';
import howItWorks from './how-it-works.js';
import usingExtensions from './using-extensions.js';
import integrations from './integrations.js';
import mcp from './mcp.js';
import cpp from './cpp.js';
import rust from './rust.js';
import prebuiltLibraries from './prebuilt-libraries.js';
import cratesIo from './crates-io.js';
import conan from './conan.js';
import objectLifetime from './object-lifetime.js';
import customBindings from './custom-bindings.js';
import browser from './browser.js';
import node from './node.js';
import edge from './edge.js';
import electron from './electron.js';
import reactNative from './react-native.js';
import executables from './executables.js';
import virtualReality from './virtual-reality.js';
import vite from './vite.js';
import webpackRspack from './webpack-rspack.js';
import rollup from './rollup.js';
import rsbuild from './rsbuild.js';
import esbuildBun from './esbuild-bun.js';
import nextjs from './nextjs.js';
import metaHorizonStore from './meta-horizon-store.js';
import metro from './metro.js';
import files from './files.js';
import dataFiles from './data-files.js';
import threads from './threads.js';
import performance from './performance.js';
import customizingABuild from './customizing-a-build.js';
import remoteBuilds from './remote-builds.js';
import apps from './apps.js';
import windows from './windows.js';
import menusAndTray from './menus-and-tray.js';
import nativeFunctions from './native-functions.js';
import nativeUI from './native-ui.js';
import installers from './installers.js';
import updates from './updates.js';
import firstAppStoreRelease from './first-app-store-release.js';
import appLanguages from './app-languages.js';
import appStore from './app-store.js';
import googlePlay from './google-play.js';
import githubReleases from './github-releases.js';
import wingetMicrosoftStore from './winget-microsoft-store.js';
import snapStore from './snap-store.js';
import licenses from './licenses.js';
import writingAnExtension from './writing-an-extension.js';
import publishingALibrary from './publishing-a-library.js';
import troubleshooting from './troubleshooting.js';
import migration from './migration.js';

// The guide's sidebar groups, a table of their own.
export { default as sections } from './sections.js';

// Each guide page in Brazilian Portuguese, by its path; a page is here once all of it is.
export default {
    '/guide/': introduction,
    '/guide/quick-start/': quickStart,
    '/guide/how-it-works/': howItWorks,
    '/guide/using-extensions/': usingExtensions,
    '/guide/integrations/': integrations,
    '/guide/mcp/': mcp,
    '/guide/cpp/': cpp,
    '/guide/rust/': rust,
    '/guide/prebuilt-libraries/': prebuiltLibraries,
    '/guide/crates-io/': cratesIo,
    '/guide/conan/': conan,
    '/guide/object-lifetime/': objectLifetime,
    '/guide/custom-bindings/': customBindings,
    '/guide/browser/': browser,
    '/guide/node/': node,
    '/guide/edge/': edge,
    '/guide/electron/': electron,
    '/guide/react-native/': reactNative,
    '/guide/executables/': executables,
    '/guide/virtual-reality/': virtualReality,
    '/guide/vite/': vite,
    '/guide/webpack-rspack/': webpackRspack,
    '/guide/rollup/': rollup,
    '/guide/rsbuild/': rsbuild,
    '/guide/esbuild-bun/': esbuildBun,
    '/guide/nextjs/': nextjs,
    '/guide/metro/': metro,
    '/guide/files/': files,
    '/guide/data-files/': dataFiles,
    '/guide/threads/': threads,
    '/guide/performance/': performance,
    '/guide/customizing-a-build/': customizingABuild,
    '/guide/remote-builds/': remoteBuilds,
    '/guide/apps/': apps,
    '/guide/windows/': windows,
    '/guide/menus-and-tray/': menusAndTray,
    '/guide/native-functions/': nativeFunctions,
    '/guide/native-ui/': nativeUI,
    '/guide/installers/': installers,
    '/guide/updates/': updates,
    '/guide/first-app-store-release/': firstAppStoreRelease,
    '/guide/app-languages/': appLanguages,
    '/guide/app-store/': appStore,
    '/guide/google-play/': googlePlay,
    '/guide/github-releases/': githubReleases,
    '/guide/winget-microsoft-store/': wingetMicrosoftStore,
    '/guide/snap-store/': snapStore,
    '/guide/meta-horizon-store/': metaHorizonStore,
    '/guide/licenses/': licenses,
    '/guide/writing-an-extension/': writingAnExtension,
    '/guide/publishing-a-library/': publishingALibrary,
    '/guide/troubleshooting/': troubleshooting,
    '/guide/migration/': migration,
};

import introduction from './introduction.js';
import quickStart from './quick-start.js';
import bindings from './bindings.js';
import rust from './rust.js';
import libraries from './libraries.js';
import cratesIo from './crates-io.js';
import conan from './conan.js';
import browser from './browser.js';
import node from './node.js';
import edge from './edge.js';
import electron from './electron.js';
import reactNative from './react-native.js';
import executables from './executables.js';
import apps from './apps.js';
import extensions from './extensions.js';
import installers from './installers.js';
import updates from './updates.js';
import appStore from './app-store.js';
import googlePlay from './google-play.js';
import githubReleases from './github-releases.js';
import wingetMicrosoftStore from './winget-microsoft-store.js';
import publishing from './publishing.js';
import filesystem from './filesystem.js';
import assets from './assets.js';
import threading from './threading.js';
import architecture from './architecture.js';
import bundlerPlugins from './bundler-plugins.js';
import performance from './performance.js';
import remoteBuilds from './remote-builds.js';
import configuration from './configuration.js';
import runtimeApi from './runtime-api.js';
import cli from './cli.js';
import troubleshooting from './troubleshooting.js';
import migration from './migration.js';

// The guide's sidebar groups. A table of their own: "Get started" names a group here and a button on the home page.
export const sections = {
    'Get started': 'Başlarken',
    'Native code': 'Native kod',
    Platforms: 'Platformlar',
    Apps: 'Uygulamalar',
    Distribute: 'Dağıtım',
    Runtime: 'Çalışma zamanı',
    Build: 'Derleme',
    Reference: 'Başvuru',
};

// Each guide page in Turkish, by its path; a page is here once all of it is.
export default {
    '/guide/': introduction,
    '/guide/quick-start/': quickStart,
    '/guide/bindings/': bindings,
    '/guide/rust/': rust,
    '/guide/libraries/': libraries,
    '/guide/crates-io/': cratesIo,
    '/guide/conan/': conan,
    '/guide/browser/': browser,
    '/guide/node/': node,
    '/guide/edge/': edge,
    '/guide/electron/': electron,
    '/guide/react-native/': reactNative,
    '/guide/executables/': executables,
    '/guide/apps/': apps,
    '/guide/extensions/': extensions,
    '/guide/installers/': installers,
    '/guide/updates/': updates,
    '/guide/app-store/': appStore,
    '/guide/google-play/': googlePlay,
    '/guide/github-releases/': githubReleases,
    '/guide/winget-microsoft-store/': wingetMicrosoftStore,
    '/guide/publishing/': publishing,
    '/guide/filesystem/': filesystem,
    '/guide/assets/': assets,
    '/guide/threading/': threading,
    '/guide/architecture/': architecture,
    '/guide/bundler-plugins/': bundlerPlugins,
    '/guide/performance/': performance,
    '/guide/remote-builds/': remoteBuilds,
    '/guide/configuration/': configuration,
    '/guide/runtime-api/': runtimeApi,
    '/guide/cli/': cli,
    '/guide/troubleshooting/': troubleshooting,
    '/guide/migration/': migration,
};

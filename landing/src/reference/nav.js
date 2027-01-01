import { bookOf } from '../docs/book.js';
import cli from './pages/cli/overview.js';
import cliAccount from './pages/cli/account.js';
import cliAdd from './pages/cli/add.js';
import cliApp from './pages/cli/app.js';
import cliBuild from './pages/cli/build.js';
import cliCleanDeps from './pages/cli/clean-deps.js';
import cliConfig from './pages/cli/config.js';
import cliCreate from './pages/cli/create-crossbind.js';
import cliDocker from './pages/cli/docker.js';
import cliDoctor from './pages/cli/doctor.js';
import cliGodot from './pages/cli/godot.js';
import cliLicenses from './pages/cli/licenses.js';
import cliRunner from './pages/cli/runner.js';
import crossbindConfig from './pages/config/crossbind-config.js';
import crossbindBuild from './pages/config/crossbind-build.js';
import buildState from './pages/config/build-state.js';
import overrides from './pages/config/overrides.js';
import environment from './pages/config/environment.js';
import cpp from './pages/extension-options/cpp.js';
import rust from './pages/extension-options/rust.js';
import conan from './pages/extension-options/conan.js';
import tools from './pages/extension-options/tools.js';
import appWindow from './pages/app/window.js';
import appPage from './pages/app/page.js';
import appLinks from './pages/app/links.js';
import appInstallers from './pages/app/installers.js';
import appUpdates from './pages/app/updates.js';
import appStores from './pages/app/stores.js';
import appMobile from './pages/app/ios-and-android.js';
import appSecurity from './pages/app/security.js';
import appLimits from './pages/app/limits.js';
import initNative from './pages/js/init-native.js';
import jsModule from './pages/js/module.js';
import typescript from './pages/js/typescript.js';
import jsApp from './pages/js/app.js';
import jsNativeUI from './pages/js/native-ui.js';
import jsXR from './pages/js/xr.js';
import cppTypes from './pages/bindings/cpp.js';
import rustTypes from './pages/bindings/rust.js';
import swig from './pages/bindings/swig.js';
import descriptor from './pages/extension-api/descriptor.js';
import nativeSide from './pages/extension-api/native.js';
import messages from './pages/extension-api/messages.js';
import routes from './pages/extension-api/routes.js';
import pageSide from './pages/extension-api/page.js';
import linksAndNotifications from './pages/extension-api/links.js';
import mobile from './pages/extension-api/mobile.js';
import host from './pages/extension-api/host.js';
import publishers from './pages/extension-api/publishers.js';
import libraries from './pages/extension-api/libraries.js';
import languages from './pages/extension-api/languages.js';
import extensionApi from './pages/extension-api/api.js';
import packaging from './pages/extension-api/packaging.js';
import limits from './pages/extension-api/limits.js';

// The reference's one source of order, a book of the docs as the guide is (docs/book.js): every command, option, key
// and API by group, at /reference/<group>/<page>/; the CLI's overview is at its group's address, /reference/cli/.
// Must stay importable from Node with no JSX and no CSS: vite.config.js reads it.
export const REFERENCE = bookOf('reference', '/reference', [
    { label: 'CLI', pages: [cli, cliAccount, cliAdd, cliApp, cliBuild, cliCleanDeps, cliConfig, cliCreate, cliDocker, cliDoctor, cliGodot, cliLicenses, cliRunner] },
    { label: 'Config files', pages: [crossbindConfig, crossbindBuild, buildState, overrides, environment] },
    { label: 'Extension options', pages: [cpp, rust, conan, tools] },
    { label: 'App settings', pages: [appWindow, appPage, appLinks, appInstallers, appUpdates, appStores, appMobile, appSecurity, appLimits] },
    { label: 'JavaScript API', pages: [initNative, jsModule, typescript, jsApp, jsNativeUI, jsXR] },
    { label: 'Bindings', pages: [cppTypes, rustTypes, swig] },
    { label: 'Extension API', pages: [descriptor, nativeSide, messages, routes, pageSide, linksAndNotifications, mobile, host, publishers, libraries, languages, extensionApi, packaging, limits] },
]);

export const referenceHref = REFERENCE.href;

export const REFERENCE_SECTIONS = REFERENCE.sections;

export const REFERENCE_PAGES = REFERENCE.pages;

// Where the reference opens: its first page. /reference/ itself redirects there (moved-pages.js).
export const REFERENCE_URL = REFERENCE_PAGES[0].href;

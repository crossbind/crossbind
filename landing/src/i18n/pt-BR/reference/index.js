import cliOverview from './cli/overview.js';
import cliAccount from './cli/account.js';
import cliAdd from './cli/add.js';
import cliApp from './cli/app.js';
import cliBuild from './cli/build.js';
import cliCleanDeps from './cli/clean-deps.js';
import cliConfig from './cli/config.js';
import cliCreateCrossbind from './cli/create-crossbind.js';
import cliDocker from './cli/docker.js';
import cliDoctor from './cli/doctor.js';
import cliGodot from './cli/godot.js';
import cliLicenses from './cli/licenses.js';
import cliRunner from './cli/runner.js';
import configCrossbindConfig from './config/crossbind-config.js';
import configCrossbindBuild from './config/crossbind-build.js';
import configBuildState from './config/build-state.js';
import configOverrides from './config/overrides.js';
import configEnvironment from './config/environment.js';
import extensionOptionsCpp from './extension-options/cpp.js';
import extensionOptionsRust from './extension-options/rust.js';
import extensionOptionsConan from './extension-options/conan.js';
import extensionOptionsTools from './extension-options/tools.js';
import appWindow from './app/window.js';
import appPage from './app/page.js';
import appLinks from './app/links.js';
import appInstallers from './app/installers.js';
import appUpdates from './app/updates.js';
import appStores from './app/stores.js';
import appIosAndAndroid from './app/ios-and-android.js';
import appSecurity from './app/security.js';
import appLimits from './app/limits.js';
import jsInitNative from './js/init-native.js';
import jsModule from './js/module.js';
import jsTypescript from './js/typescript.js';
import jsApp from './js/app.js';
import jsNativeUI from './js/native-ui.js';
import jsXR from './js/xr.js';
import bindingsCpp from './bindings/cpp.js';
import bindingsRust from './bindings/rust.js';
import bindingsSwig from './bindings/swig.js';
import extensionApiDescriptor from './extension-api/descriptor.js';
import extensionApiNative from './extension-api/native.js';
import extensionApiMessages from './extension-api/messages.js';
import extensionApiRoutes from './extension-api/routes.js';
import extensionApiPage from './extension-api/page.js';
import extensionApiLinks from './extension-api/links.js';
import extensionApiMobile from './extension-api/mobile.js';
import extensionApiHost from './extension-api/host.js';
import extensionApiPublishers from './extension-api/publishers.js';
import extensionApiLibraries from './extension-api/libraries.js';
import extensionApiLanguages from './extension-api/languages.js';
import extensionApiApi from './extension-api/api.js';
import extensionApiPackaging from './extension-api/packaging.js';
import extensionApiLimits from './extension-api/limits.js';

// Each reference page in Brazilian Portuguese, by its path; a page is here once all of it is.
export default {
    '/reference/cli/': cliOverview,
    '/reference/cli/account/': cliAccount,
    '/reference/cli/add/': cliAdd,
    '/reference/cli/app/': cliApp,
    '/reference/cli/build/': cliBuild,
    '/reference/cli/clean-deps/': cliCleanDeps,
    '/reference/cli/config/': cliConfig,
    '/reference/cli/create-crossbind/': cliCreateCrossbind,
    '/reference/cli/docker/': cliDocker,
    '/reference/cli/doctor/': cliDoctor,
    '/reference/cli/godot/': cliGodot,
    '/reference/cli/licenses/': cliLicenses,
    '/reference/cli/runner/': cliRunner,
    '/reference/config/crossbind-config/': configCrossbindConfig,
    '/reference/config/crossbind-build/': configCrossbindBuild,
    '/reference/config/build-state/': configBuildState,
    '/reference/config/overrides/': configOverrides,
    '/reference/config/environment/': configEnvironment,
    '/reference/extension-options/cpp/': extensionOptionsCpp,
    '/reference/extension-options/rust/': extensionOptionsRust,
    '/reference/extension-options/conan/': extensionOptionsConan,
    '/reference/extension-options/tools/': extensionOptionsTools,
    '/reference/app/window/': appWindow,
    '/reference/app/page/': appPage,
    '/reference/app/links/': appLinks,
    '/reference/app/installers/': appInstallers,
    '/reference/app/updates/': appUpdates,
    '/reference/app/stores/': appStores,
    '/reference/app/ios-and-android/': appIosAndAndroid,
    '/reference/app/security/': appSecurity,
    '/reference/app/limits/': appLimits,
    '/reference/js/init-native/': jsInitNative,
    '/reference/js/module/': jsModule,
    '/reference/js/typescript/': jsTypescript,
    '/reference/js/app/': jsApp,
    '/reference/js/native-ui/': jsNativeUI,
    '/reference/js/xr/': jsXR,
    '/reference/bindings/cpp/': bindingsCpp,
    '/reference/bindings/rust/': bindingsRust,
    '/reference/bindings/swig/': bindingsSwig,
    '/reference/extension-api/descriptor/': extensionApiDescriptor,
    '/reference/extension-api/native/': extensionApiNative,
    '/reference/extension-api/messages/': extensionApiMessages,
    '/reference/extension-api/routes/': extensionApiRoutes,
    '/reference/extension-api/page/': extensionApiPage,
    '/reference/extension-api/links/': extensionApiLinks,
    '/reference/extension-api/mobile/': extensionApiMobile,
    '/reference/extension-api/host/': extensionApiHost,
    '/reference/extension-api/publishers/': extensionApiPublishers,
    '/reference/extension-api/libraries/': extensionApiLibraries,
    '/reference/extension-api/languages/': extensionApiLanguages,
    '/reference/extension-api/api/': extensionApiApi,
    '/reference/extension-api/packaging/': extensionApiPackaging,
    '/reference/extension-api/limits/': extensionApiLimits,
};

import { partsOf, partsFor } from '../product/parts.js';
import extensionApi from './extensionApi.js';
import { appExtensionsOf, checkedExtension, ownExtensions, state, withFromApp, withoutNamed, withRoles } from '../crossbind.js';
import resolveAppHostRoot from '../utils/resolveAppHost.js';

// The platforms as an extension's api names them.
const API_PLATFORMS = { darwin: 'macos', win32: 'windows' };

// The extensions an app of this platform has: crossbind's own but those without leaves out, then those
// crossbind.config.js lists, each with the roles it holds, which a listed one's replaces takes from the host's, and the
// options it takes from the app's config, where it does.
export default function extensionsInApp(platform, warn) {
    const { extensions = [] } = state.config;
    const current = API_PLATFORMS[platform] ?? platform;
    if (extensions.some(item => item.host && item.opens?.includes('app:part'))) {
        const { project, app } = extensionApi('app', { platform: current, isGuided: false });
        return partsFor(partsOf(extensions), { platform: current, options: state.config.app, app, project });
    }
    const own = ownExtensions(resolveAppHostRoot());
    const listed = extensions;
    const held = withRoles(appExtensionsOf(withoutNamed(own, state.config)), appExtensionsOf(listed), warn, appExtensionsOf(own));
    return withFromApp(held, (name) => extensionApi(name, { platform: current, isGuided: false }));
}

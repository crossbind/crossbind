import { partsOf, partsFor } from '../product/parts.js';
import extensionApi from './extensionApi.js';
import { state } from '../crossbind.js';

const API_PLATFORMS = { darwin: 'macos', win32: 'windows' };

export default function extensionsInApp(platform) {
    const { extensions = [], app: options = {} } = state.config;
    const current = API_PLATFORMS[platform] ?? platform;
    const { project, app } = extensionApi('app', { platform: current, isGuided: false });
    return partsFor(partsOf(extensions), { platform: current, options, app, project });
}

// The packagers that turn the app itself into an installer for this platform.
export function installersFor(platform) {
    const current = API_PLATFORMS[platform] ?? platform;
    return (state.config.extensions ?? []).filter(({ packager }) => [packager?.from?.[current]].flat().includes('app'));
}

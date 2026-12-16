import { partsOf, partsFor } from '../product/parts.js';
import appContext from './appContext.js';
import { appConfig } from '../crossbind.js';

const API_PLATFORMS = { darwin: 'macos', win32: 'windows' };

export default function extensionsInApp(platform) {
    const { extensions = [], app: options = {} } = appConfig();
    const current = API_PLATFORMS[platform] ?? platform;
    const { project, app } = appContext(current);
    return partsFor(partsOf(extensions), { platform: current, options, app, project });
}

// The packagers that turn the app itself into an installer for this platform.
export function installersFor(platform) {
    const current = API_PLATFORMS[platform] ?? platform;
    return (appConfig().extensions ?? []).filter(({ packager }) => [packager?.from?.[current]].flat().includes('app'));
}

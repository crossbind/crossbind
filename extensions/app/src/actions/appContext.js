import { withPart } from '../utils/appExtensions.js';
import {
    androidAppId, appCategory, appDisplayName, appEncryption, appId, appUrlSchemes,
    fileTypeOwners, linuxDepends, state,
} from '../crossbind.js';
import { androidVersion, appBuildNumber, appTeam, appVersion } from './buildApp.js';

const deepFrozen = (value) => {
    if (value !== null && typeof value === 'object') Object.values(value).forEach(deepFrozen);
    return Object.freeze(value);
};

export default function appContext(platform) {
    return {
        project: Object.freeze({
            get root() { return state.config.paths.project; },
            get name() { return state.config.general.name; },
            get package() { return deepFrozen(structuredClone(state.config.package)); },
        }),
        app: Object.freeze({
            get id() { return platform === 'android' ? androidAppId(state.config) : appId(state.config); },
            get name() { return appDisplayName(state.config); },
            get version() { return state.config.package?.version ?? '1.0.0'; },
            get appleVersion() { return appVersion(); },
            get versionCode() { return androidVersion().code; },
            get buildNumber() { return appBuildNumber(); },
            get team() { return appTeam(); },
            get encryption() { return appEncryption(state.config); },
            get urlSchemes() { return Object.freeze(appUrlSchemes(state.config)); },
            get fileTypes() { return Object.freeze(fileTypeOwners(state.config).map(({ extension, ...type }) => Object.freeze(type))); },
            // The Debian packages a Linux app needs beside WebKitGTK and GTK, as its extensions' Linux parts list them.
            get depends() { return Object.freeze(linuxDepends((state.config.extensions ?? []).map(withPart))); },
            get category() {
                const category = appCategory(state.config);
                return category && Object.freeze({ macos: category.darwin, linux: category.linux });
            },
        }),
    };
}

import { withPart } from '../utils/appExtensions.js';
import {
    androidAppId, appCategory, appDisplayName, appEncryption, appId, appLanguages, appUrlSchemes, fileTypeOwners, linuxDepends,
    appConfig,
} from '../crossbind.js';
import { androidVersion, appBuildNumber, appTeam, appVersion } from './buildApp.js';

const deepFrozen = (value) => {
    if (value !== null && typeof value === 'object') Object.values(value).forEach(deepFrozen);
    return Object.freeze(value);
};

export default function appContext(platform) {
    return {
        project: Object.freeze({
            get root() { return appConfig().paths.project; },
            get name() { return appConfig().general.name; },
            get package() { return deepFrozen(structuredClone(appConfig().package)); },
        }),
        app: Object.freeze({
            get id() { return platform === 'android' ? androidAppId(appConfig()) : appId(appConfig()); },
            get name() { return appDisplayName(appConfig()); },
            get version() { return appConfig().package?.version ?? '1.0.0'; },
            get appleVersion() { return appVersion(); },
            get versionCode() { return androidVersion().code; },
            get buildNumber() { return appBuildNumber(); },
            get team() { return appTeam(); },
            get encryption() { return appEncryption(appConfig()); },
            get languages() { return Object.freeze(appLanguages(appConfig())); },
            get urlSchemes() { return Object.freeze(appUrlSchemes(appConfig())); },
            get fileTypes() { return Object.freeze(fileTypeOwners(appConfig()).map(({ extension, ...type }) => Object.freeze(type))); },
            // The Debian packages a Linux app needs beside WebKitGTK and GTK, as its extensions' Linux parts list them.
            get depends() { return Object.freeze(linuxDepends((appConfig().extensions ?? []).map(withPart))); },
            get category() {
                const category = appCategory(appConfig());
                return category && Object.freeze({ macos: category.darwin, linux: category.linux });
            },
        }),
    };
}

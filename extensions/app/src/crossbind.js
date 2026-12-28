export { archiveSources, extensionCmakeArgs, extensionPart, linuxDepends, mergedEntitlements, mergedPlist, mergedPrivacy, prohibitedLines, registrationSource } from './utils/appExtensions.js';
export { carriedFilesOf, copyCarriedFiles } from './utils/appFiles.js';
export {
    activityTypeOwners, appLinkParts, fileTypeOwners, iosDocumentTypes, iosShortcutItems, linkOwners, macDocumentTypes,
    shortcutItemOwners,
} from './utils/appLaunches.js';
export { appLanguages, appleLanguageKeys } from './utils/appLanguages.js';
export { androidAppId, appBackgroundColor, appCategory, appCopyright, appDarkBackgroundColor, appDisplayName, appEncryption, appFiles, appHeader, appId, appleInfoTexts, appOptionName, appPermissions, appPrivacy, appUrlSchemes, iosAppGroup, iosMultipleWindows, macEntitlements, macMinimumVersion, PRIVACY_CATEGORIES, urlSchemeOwners, usageDescriptions } from './utils/appOptions.js';
export {
    isHeader, targetFrameworks, targetModule, targetPlist, widgetsWithoutBackground,
} from './utils/appTargets.js';
export { cacheDir, download, findFiles, withLock, writeIfChanged } from 'crossbind/kit';
export { EXEC_MAX_BUFFER, getContentHash, getFilesFingerprint, suppressNodeBuiltinWarnings } from './utils/buildInputs.js';
export { unreasonedApis, unreasonedWarning } from './utils/requiredReasonApis.js';
export { iconIco, iconPng } from 'crossbind/kit';
export { host, appConfig } from './utils/session.js';

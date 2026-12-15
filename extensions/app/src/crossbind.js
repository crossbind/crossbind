// What the app host's own code takes of crossbind's: its internals, from the crossbind the project has, which the
// companion check keeps at the host's release.
export { packageManagerOf } from 'crossbind/src/actions/addExtension.js';
export { default as buildDependencies } from 'crossbind/src/actions/buildDependencies.js';
export { suppressNodeBuiltinWarnings } from 'crossbind/src/actions/buildJs.js';
export { filesUnder, linkInputs } from 'crossbind/src/actions/buildNode.js';
export { default as buildWasm } from 'crossbind/src/actions/buildWasm.js';
export {
    dayWords, listSession, previewAccount, removeSnapshot, uploadSnapshot,
} from 'crossbind/src/actions/cloudCommands.js';
export { default as createLib } from 'crossbind/src/actions/createLib.js';
export { default as getData } from 'crossbind/src/actions/getData.js';
export { default as getEnv } from 'crossbind/src/actions/getEnv.js';
export { default as isSourceNewer, isNativeSourceNewerThan } from 'crossbind/src/actions/isSourceNewer.js';
export {
    clangVersionOf, packageLicenseFile, runtimeRows, textOf, toolchainNotice,
} from 'crossbind/src/actions/licenses.js';
export { createBridges, createNativeBridges } from 'crossbind/src/actions/nativeBridges.js';
export { default as copyNativeNotices } from 'crossbind/src/actions/nativeNotices.js';
export { default as run, EXEC_MAX_BUFFER } from 'crossbind/src/actions/run.js';
export { getBuildTargets, getFilteredBuildTargets, getTargetParams } from 'crossbind/src/actions/target.js';
export { default as integrationApi } from 'crossbind/src/integration/api.js';
export { projectIntegrations } from 'crossbind/src/integration/crossbind.js';
export { familyOf } from 'crossbind/src/integration/pageTargets.js';
export { default as state } from 'crossbind/src/state/index.js';
export { default as loadConfig, exportOf } from 'crossbind/src/state/loadConfig.js';
export { ANDROID_API_LEVEL } from 'crossbind/src/utils/androidToolchain.js';
export {
    appExtensionsOf, extensionCmakeArgs, extensionPackage, extensionPart, extensionStep, isJsonValue, linuxDepends,
    mergedEntitlements, mergedPlist, mergedPrivacy, ownExtensions, PUBLISH_PLATFORMS, registrationSource, withFromApp,
    withListed, withoutNamed, withRoles,
} from 'crossbind/src/utils/appExtensions.js';
export { carriedFilesOf, copyCarriedFiles } from 'crossbind/src/utils/appFiles.js';
export {
    activityTypeOwners, appLinkParts, fileTypeOwners, iosDocumentTypes, iosShortcutItems, linkOwners, macDocumentTypes,
    shortcutItemOwners,
} from 'crossbind/src/utils/appLaunches.js';
export {
    androidAppId, appBackgroundColor, appBuildCommand, appCategory, appCopyright, appDarkBackgroundColor,
    appDisplayName, appEncryption, appFiles, appHeader, appId, appInstallers, appOptionName, appPermissions, appPrivacy,
    appStores, appUrlSchemes, iosAppGroup, iosMultipleWindows, macEntitlements, macMinimumVersion, PRIVACY_CATEGORIES,
    urlSchemeOwners, usageDescriptions,
} from 'crossbind/src/utils/appOptions.js';
export { assertAppProject, hostOf, isAppProject } from 'crossbind/src/utils/appProject.js';
export { appSourceDirs, isAppSource } from 'crossbind/src/utils/appSources.js';
export {
    isHeader, targetFrameworks, targetModule, targetPlist, widgetsWithoutBackground,
} from 'crossbind/src/utils/appTargets.js';
export { askHidden, askLine, askYesNo, hasTerminal } from 'crossbind/src/utils/ask.js';
export { default as cacheDir } from 'crossbind/src/utils/cacheDir.js';
export { cloudUrl } from 'crossbind/src/utils/cloudAccount.js';
export { assertCompanion } from 'crossbind/src/utils/companions.js';
export { CONFIG_CHANGES, configChangesOf } from 'crossbind/src/utils/configChanges.js';
export { callOption, writeCallOption } from 'crossbind/src/utils/configWriter.js';
export { DARWIN_DEPLOYMENT_TARGET } from 'crossbind/src/utils/darwinToolchain.js';
export { default as withDirLock } from 'crossbind/src/utils/dirLock.js';
export { DOCKER_RUN_SECURITY_ARGS } from 'crossbind/src/utils/dockerSecurity.js';
export {
    default as downloadAndExtractFile, downloadFile, verifyIntegrity,
} from 'crossbind/src/utils/downloadAndExtractFile.js';
export { default as findFiles } from 'crossbind/src/utils/findFiles.js';
export { default as getOsUserAndGroupId } from 'crossbind/src/utils/getOsUserAndGroupId.js';
export { getContentHash, getFilesFingerprint } from 'crossbind/src/utils/hash.js';
export { IOS_DEPLOYMENT_TARGET } from 'crossbind/src/utils/iosToolchain.js';
export { hasKeychain, readSecret, storeSecret } from 'crossbind/src/utils/keychain.js';
export {
    languageFileEndings, languageHeaders, languageOfFile, packageStepSkip,
} from 'crossbind/src/utils/languages.js';
export { isCopyleft } from 'crossbind/src/utils/licenseReport.js';
export { default as logger } from 'crossbind/src/utils/logger.js';
export { nativeSourceDirs, writeNativeSourceStamp } from 'crossbind/src/utils/nativeSourceStamp.js';
export { default as openUrl } from 'crossbind/src/utils/openUrl.js';
export { default as pullDockerImage, getDockerImage, imageRoleFor } from 'crossbind/src/utils/pullDockerImage.js';
export {
    default as replaceBasePathForDocker, DOCKER_BASE, isUnderBase,
} from 'crossbind/src/utils/replaceBasePathForDocker.js';
export { unreasonedApis, unreasonedImports, unreasonedWarning } from 'crossbind/src/utils/requiredReasonApis.js';
export { default as resetCMakeCacheForSource } from 'crossbind/src/utils/resetCMakeCacheForSource.js';
export { chosenRunner } from 'crossbind/src/utils/selectRunner.js';
export { recordServedPage, takeServedPageDir } from 'crossbind/src/utils/servedPage.js';
export {
    default as loadSystemConfig, extensionSettingsOf, updateSystemConfig,
} from 'crossbind/src/utils/systemConfig.js';
export { default as systemKeys } from 'crossbind/src/utils/systemKeys.js';
export { NATIVE_NOTICES } from 'crossbind/src/utils/toolchainNotices.js';
export { default as writeIfChanged } from 'crossbind/src/utils/writeIfChanged.js';

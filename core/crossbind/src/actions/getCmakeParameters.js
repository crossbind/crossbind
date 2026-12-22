import { platformSpec } from '../config/platforms.js';
import { archiveOf, sourceArchiveName } from '../config/library.js';
import fs from 'node:fs';
import getData from './getData.js';
import { appCompileOptions } from '../utils/appApiHeader.js';

export default function getCmakeParameters(config, target, options = {}) {
    if (!options || typeof options !== 'object' || Array.isArray(options)) {
        throw new Error('invalid options');
    }

    const params = [];
    // if (isBuildBridge) params.push('-DBUILD_BRIDGE=TRUE');

    const dependParams = config.dependencyParameters;
    const externalNativeGlob = [
        ...(options.nativeGlob || []),
    ];
    const externalBridgeGlob = [
        `${config.paths.cli}/assets/cpp-runtime/commonBridges.cpp`,
        ...(options.bridgeGlob || []),
    ];
    const nativeGlob = [
        `${config.paths.cli}/assets/cpp-runtime/crossbindEmptySource.cpp`,
        ...(dependParams.nativeGlob || []),
    ];
    const headerGlob = [
        ...(dependParams.headerGlob || []),
        ...(options.headerGlob || []),
    ];

    // Vendors can ship just archives and headers, without a generated CMake project.
    const vendor = (dependParams.getCmakeDepends?.(target) ?? [])
        .filter(dep => dep.library && dep.paths.cmake === config.paths.cliCMakeListsTxt)
        .map(dep => archiveOf(dep, target));
    const headerDirs = [
        ...vendor.map(dep => dep.dir + '/include'),
        dependParams.headerPathWithDepends,
        ...(options.headerDirs || []),
    ];

    const library = config.library && options.buildSource && archiveOf(config, target);
    const buildType = (library?.libType ?? target.libType ?? platformSpec(config, target).spec.libTypes?.[0] ?? 'static').toUpperCase();
    const otherBuildType = buildType === 'STATIC' ? 'SHARED' : 'STATIC';

    // An app's own code can tell it is one, to reach <crossbind/app.h>.
    const cmakeCompileOptions = [...new Set([...getData(config, 'compileFlags', target), ...appCompileOptions(config, target), ...options.compileFlags ?? [], ...target.outputFlags ?? []])];

    const depends = dependParams.getCmakeDependsPathAndName(target);
    // Every configure gives every value, an empty or false one too: a rerun make starts on its own keeps the cache.
    params.push(...[
        `-DPROJECT_NAME=${options.name || (options.buildSource ? sourceArchiveName(config, target) : config.general.name)}`,
        `-DPROJECT_TARGET_PLATFORM=${target.platform}`,
        `-DPROJECT_TARGET_ARCH=${target.arch}`,
        `-DPROJECT_TARGET_RUNTIME=${target.runtime}`,
        `-DPROJECT_TARGET_HOST=${target.platform}-${target.arch}-${target.runtime}-${target.buildType}`,
        `-DPROJECT_TARGET_HOST_RELEASE=${target.platform}-${target.arch}-${target.runtime}-release`,
        `-DBASE_DIR=${config.paths.project}`,
        `-DEXTERNAL_NATIVE_GLOB=${externalNativeGlob.join(';')}`,
        `-DEXTERNAL_BRIDGE_GLOB=${externalBridgeGlob.join(';')}`,
        `-DNATIVE_GLOB=${nativeGlob.join(';')}`,
        `-DHEADER_GLOB=${headerGlob.join(';')}`,
        `-DCROSSBIND_ARCHIVES=${vendor.flatMap(dep => Object.values(dep.libs)).join(';')}`,
        `-DHEADER_DIR=${headerDirs.join(';')}`,
        `-DDEPENDS_CMAKE_PATHS=${depends.pathsOfCmakeDepends.join(';')}`,
        `-DDEPENDS_CMAKE_NAMES=${depends.nameOfCmakeDepends.join(';')}`,
        `-DDEPENDS_ARCHIVE_NAMES=${(depends.archiveNames ?? []).join(';')}`,
        `-DBRIDGE_DIR=${config.paths.build}/bridge`,
        `-DBUILD_TYPE=${buildType}`,
        `-DBUILD_${otherBuildType}_LIBS=OFF`,
        `-DCOMPILE_OPTIONS=${cmakeCompileOptions.join(';')}`,
        `-DBUILD_SOURCE=${options.buildSource !== false ? 'TRUE' : 'FALSE'}`,
    ]);

    return params;
}

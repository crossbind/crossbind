import fs from 'node:fs';
import upath from 'upath';
import { createRequire } from 'node:module';
import {
    state, getCmakeParameters, getParentPath, getAllBridges, languageLink, EMBIND_ABI_DIR,
} from './crossbind.js';
import RNEmbind from '@crossbind/core-embind-jsi/crossbind.config.mjs';
import RNCrossbindPluginReactNative from '../crossbind.config.mjs';
import resolveBuildTarget from './resolveBuildTarget.js';

const arch = process.argv[2];
const buildType = process.argv[3] || 'Release';
const outFile = process.argv[4];

if (!arch || !outFile) {
    throw new Error('Usage: node build_android.js <abi> <buildType> <paramsOutFile>');
}

const buildTarget = resolveBuildTarget(arch, buildType);

const projectPath = getParentPath(RNCrossbindPluginReactNative.paths.config);
const RNEmbindProjectPath = getParentPath(RNEmbind.paths.config);

// What the languages crossbind binds link of this target: their sources, as the flat binding ABI's adapter when one speaks
// it, and the app's own code in them, as an imported .rs file.
const languageLinked = languageLink(buildTarget, { config: state.config, depends: state.config.dependencyParameters.getCmakeDepends(buildTarget) });
const bridges = getAllBridges();
const options = {
    name: 'react-native-crossbind',
    buildSource: true,
    nativeGlob: [
        `${state.config.paths.cli}/assets/cpp-runtime/commonBridges.cpp`,
        ...bridges,
        `${projectPath}/cpp/src/JSI_module.cpp`,
        `${RNEmbindProjectPath}/cpp/src/emscripten/bind.cpp`,
        ...languageLinked.sources('native'),
    ],
    headerDirs: [
        `${projectPath}/cpp/src`,
        `${RNEmbindProjectPath}/cpp/src`,
        `${EMBIND_ABI_DIR}/include`,
    ],
};
const params = getCmakeParameters(buildTarget, options);

// Its archives for this ABI, which CMake links whole-archive (init-array survival).
const { archives } = languageLinked;
if (archives.length > 0) params.push(`-DCROSSBIND_LANGUAGE_LIBS=${archives.join(';')}`);

// The app's React Native, whose folly flags CMake takes.
const projectRequire = createRequire(`${state.config.paths.project}/package.json`);
params.push(`-DREACT_NATIVE_DIR=${upath.dirname(projectRequire.resolve('react-native/package.json'))}`);

// Written to a file (one parameter per line), not stdout: crossbind logging shares
// stdout, so CMake parsing the process output would break on any log line.
fs.writeFileSync(outFile, params.join('\n'));

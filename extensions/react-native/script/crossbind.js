import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { assertCompanion } from 'crossbind/src/utils/companions.js';

// What the native builds take of crossbind, which Xcode and Gradle run as scripts of their own: crossbind's files, by
// path, of the crossbind this package depends on, which is the app's.
export { default as state } from 'crossbind/src/state/index.js';
export { default as getParentPath } from 'crossbind/src/utils/getParentPath.js';
export { default as createLib } from 'crossbind/src/actions/createLib.js';
export { default as getDependLibs } from 'crossbind/src/actions/getDependLibs.js';
export { default as getData } from 'crossbind/src/actions/getData.js';
export { default as getCmakeParameters } from 'crossbind/src/actions/getCmakeParameters.js';
export { default as createXCFramework } from 'crossbind/src/actions/createXCFramework.js';
export { default as getAllBridges } from 'crossbind/src/actions/getAllBridges.js';
export { getTargetParams, getFilteredBuildTargets } from 'crossbind/src/actions/target.js';
export { default as buildDependencies, getDependenciesStamp } from 'crossbind/src/actions/buildDependencies.js';
export { default as preparePackageSources } from 'crossbind/src/actions/preparePackageSources.js';
export { findFiles } from 'crossbind/kit';
export { computeInputStamp } from 'crossbind/src/utils/inputStamp.js';
export { languageInputs, languageLink } from 'crossbind/src/utils/languageInputs.js';
export { EMBIND_ABI_DIR } from 'crossbind/src/utils/embindAbi.js';

// This package and the embind-jsi it compiles against are crossbind's companions: a native build stops when one of them
// and this crossbind are of releases that do not go together.
const root = path.join(import.meta.dirname, '..');
assertCompanion(root);
assertCompanion(path.dirname(fs.realpathSync(createRequire(path.join(root, 'package.json')).resolve('@crossbind/core-embind-jsi/package.json'))));

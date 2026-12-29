import fs from 'node:fs';
import { compilerKey } from '../config/platforms.js';
import { cmakeRunsLocally } from '../utils/resetCMakeCacheForSource.js';
import { fingerprint, hash } from './files.js';

const DEPENDS_PARAM = '-DDEPENDS_CMAKE_PATHS=';

// A configured tree is kept while everything its configure reads is as it was: the arguments, the environment, the
// toolchain in its pinned image and the CMake files, by contents, as files from npm keep their packed dates. make sees a
// source added or removed itself (CONFIGURE_DEPENDS). Only crossbind's own project in a container qualifies, with prebuilt
// dependencies whose CMakeLists reads no other file: a host toolchain or another project's CMake can change unseen here.
export function configureKey(config, target, args, { inputs, reads = [], image }) {
    if (!config.paths.cmake || config.paths.cmake !== config.paths.cliCMakeListsTxt || cmakeRunsLocally(config, target, image)) return null;
    const depends = args.find(arg => arg.startsWith(DEPENDS_PARAM))?.slice(DEPENDS_PARAM.length).split(';').filter(Boolean) ?? [];
    if (depends.some(dir => !dir.endsWith('/prebuilt'))) return null;
    const files = [config.paths.cmakeDir, ...reads, ...depends.map(dir => dir + '/CMakeLists.txt')];
    return hash([args, inputs, image, compilerKey(config, target), process.env.CROSSBIND_SCCACHE ?? '', files.map(file => [file, fingerprint(file)])]);
}

export function configureOnce(tree, key, configure, { isStale = false } = {}) {
    const keyFile = `${tree}/crossbind-configure.key`;
    if (!isStale && key !== null && fs.existsSync(`${tree}/CMakeCache.txt`) && fs.existsSync(keyFile) && fs.readFileSync(keyFile, 'utf8') === key) return;
    fs.rmSync(keyFile, { force: true });
    configure();
    if (key === null) return;
    fs.mkdirSync(tree, { recursive: true });
    fs.writeFileSync(keyFile, key);
}

import fs from 'node:fs';
import { containerPath, where } from '../run/step.js';

const normalize = (dir) => dir.replaceAll('\\', '/').replace(/\/+$/, '');
const isSamePath = (one, other) => normalize(one) === normalize(other);
const isSameFolder = (one, other) => fs.existsSync(one) && fs.realpathSync.native(one) === fs.realpathSync.native(other);

// Whether the cmake run() starts sees this machine's paths, as in macOS and iOS builds, with the LOCAL runner and in a
// step without an image. A container, Docker or a remote runner, has the project at DOCKER_BASE and a package outside it
// in a mount of its own.
export const cmakeRunsLocally = (config, target, image) => image === null || where(config, target) === 'LOCAL';

// A CMake build tree remembers the source directory it was configured from and its own, and refuses another of either.
// The CMake projects crossbind ships move with its version (node_modules/.pnpm/crossbind@<version>/...), and the tree
// with the project's folder, so one that no longer fits starts afresh, as `cmake --fresh` would.
export default function resetCMakeCacheForSource(config, buildPath, sourceDir, target, { image, mounts } = {}) {
    const cache = `${buildPath}/CMakeCache.txt`;
    if (!fs.existsSync(cache)) return;
    const text = fs.readFileSync(cache, 'utf8');
    const recorded = (key) => text.match(new RegExp(`^${key}:INTERNAL=(.*)$`, 'm'))?.[1] ?? '';
    const source = recorded('CMAKE_HOME_DIRECTORY');
    const tree = recorded('CMAKE_CACHEFILE_DIR');
    // On this machine CMake records its own directory with links resolved.
    const fits = cmakeRunsLocally(config, target, image)
        ? isSamePath(source, sourceDir) && isSameFolder(tree, buildPath)
        : isSamePath(source, containerPath(config, sourceDir, mounts)) && isSamePath(tree, containerPath(config, buildPath, mounts));
    if (fits) return;
    fs.rmSync(cache, { force: true });
    fs.rmSync(`${buildPath}/CMakeFiles`, { recursive: true, force: true });
}

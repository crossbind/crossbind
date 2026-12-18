import { toolchainFor } from '../config/platforms.js';

// A package source gets plain data. Some package managers choose the compiler
// themselves from the SDK, instead of running the command used by the linker.
export function targetToolchain(target, config = {}) {
    const { platform, arch, runtime } = target;
    const { packages, buildEnv, compileFlags, cmake, triple } = toolchainFor(config, target);
    if (packages === false) return null;
    const { CC: c, CXX: cpp, RC: rc } = buildEnv;
    return {
        platform, arch, runtime, cppStandard: '20',
        ...(packages ?? {
            flags: compileFlags, compilers: { c, cpp, ...(rc && { rc }) }, env: buildEnv,
            ...(cmake.CMAKE_TOOLCHAIN_FILE && { cmakeToolchainFile: cmake.CMAKE_TOOLCHAIN_FILE }),
            ...(triple && { triple }),
        }),
    };
}

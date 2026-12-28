import { hash } from 'node:crypto';

// Source builds outside CMake inherit these search paths even with explicit compiler flags.
// A deployment version passed to the compiler takes precedence over the shell's default.
export function appleCompilerEnvironment(machine) {
    const keys = ['CPATH', 'CPLUS_INCLUDE_PATH', 'LIBRARY_PATH', 'SDKROOT', 'DEVELOPER_DIR'];
    if (!machine?.version) keys.push('MACOSX_DEPLOYMENT_TARGET');
    return hash('sha256', JSON.stringify(keys.map(key => process.env[key])));
}

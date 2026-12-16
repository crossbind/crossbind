import { notices, bundled } from './notices.js';
import { execFileSync } from 'node:child_process';
import image from './image.json' with { type: 'json' };

export { image };

export default (options = {}) => ({
    name: 'wasm', contract: 13, root: import.meta.dirname, options,
    platform: {
        notices, bundled, noticesPerImage: true,
        machines: { wasm32: { cpu: 'wasm32', os: 'emscripten' }, wasm64: { cpu: 'wasm64', os: 'emscripten', optIn: true } },
        threading: ['st', 'mt'],
        image, packagesOnHost: true, sccache: false,
        // The generated bridge guards async registrations with CROSSBIND_JSPI.
        binding(flags) {
            return flags.includes('-sJSPI') ? { flags: ['-DCROSSBIND_JSPI'] } : {
                skipped: { marker: 'emscripten::async()', reason: '_JSPI bindings skipped: this target links without -sJSPI (add it to linkFlags to enable them)' },
            };
        },
        toolchain({ arch, threading, isLocal }) {
            const flags = [...(threading === 'mt' ? ['-pthread'] : []), '-msimd128', ...(arch === 'wasm64' ? ['-sMEMORY64=1'] : [])];
            const buildEnv = { CC: 'emcc', CXX: 'em++', AR: 'emar', NM: 'emnm', RANLIB: 'emranlib', STRIP: 'emstrip' };
            const compileFlags = ['-fwasm-exceptions', ...flags];
            return {
                packages: { flags: compileFlags, env: buildEnv, compilers: { c: buildEnv.CC, cpp: buildEnv.CXX } },
                triple: 'wasm32-unknown-emscripten',
                buildEnv, compileFlags, linkFlags: flags,
                cmake: {
                    // Package managers that read only the flags need no local CMake discovery.
                    get CMAKE_TOOLCHAIN_FILE() {
                        const root = isLocal ? execFileSync('em-config', ['EMSCRIPTEN_ROOT'], { encoding: 'utf8' }).trim() : '/emsdk/upstream/emscripten';
                        return root + '/cmake/Modules/Platform/Emscripten.cmake';
                    },
                },
            };
        },
    },
});

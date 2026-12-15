import { execFileSync } from 'node:child_process';
import image from './image.json' with { type: 'json' };

export { image };

export default (options = {}) => ({
    name: 'wasm', contract: 13, root: import.meta.dirname, options,
    platform: {
        machines: { wasm32: { cpu: 'wasm32', os: 'emscripten' }, wasm64: { cpu: 'wasm64', os: 'emscripten' } },
        threading: ['st', 'mt'],
        image,
        toolchain({ arch, threading, isLocal }) {
            const root = isLocal ? execFileSync('em-config', ['EMSCRIPTEN_ROOT'], { encoding: 'utf8' }).trim() : '/emsdk/upstream/emscripten';
            const flags = [...(threading === 'mt' ? ['-pthread'] : []), '-msimd128', ...(arch === 'wasm64' ? ['-sMEMORY64=1'] : [])];
            return {
                triple: 'wasm32-unknown-emscripten',
                buildEnv: { CC: 'emcc', CXX: 'em++', AR: 'emar', NM: 'emnm', RANLIB: 'emranlib', STRIP: 'emstrip' },
                compileFlags: ['-fwasm-exceptions', ...flags], linkFlags: flags,
                cmake: { CMAKE_TOOLCHAIN_FILE: root + '/cmake/Modules/Platform/Emscripten.cmake' },
            };
        },
    },
});

const WASM_NOTICES = {
    emscriptenText: 'emscripten-LICENSE',
    llvmText: 'llvm-LICENSE.TXT',
    emscriptenVersion: 'emscripten-version.txt',
    llvmVersion: 'clang-version.txt',
};

const IMAGE_LICENSES = '/opt/licenses';
const EMSDK_UPSTREAM = '/emsdk/upstream';

export function notices({ dir: notices }) {
    const copy = (from, file) => `if [ -f ${from} ]; then cp ${from} ${notices}/${file}; fi`;
    return [
        copy(`${IMAGE_LICENSES}/emscripten-LICENSE`, WASM_NOTICES.emscriptenText),
        copy(`${IMAGE_LICENSES}/llvm-LICENSE.TXT`, WASM_NOTICES.llvmText),
        copy(`${EMSDK_UPSTREAM}/emscripten/emscripten-version.txt`, WASM_NOTICES.emscriptenVersion),
        `if [ -x ${EMSDK_UPSTREAM}/bin/clang ]; then ${EMSDK_UPSTREAM}/bin/clang --version > ${notices}/${WASM_NOTICES.llvmVersion}; fi`,
    ];
}

// A wasm module statically links Emscripten's runtime and system libraries (its musl-based libc among them) and LLVM's
// C++ runtime from the same toolchain image, whose texts and versions the build copied out of it.
export function bundled({ notice, noticeText, clangVersionOf, crossbindRow }) {
    const shared = {
        npmName: null, version: null, nativeVersion: null, sha256: null, licenseSelected: null, licenseText: null, isCopyleft: false,
    };
    return [
        {
            ...shared,
            name: 'emscripten',
            nativeVersion: notice(WASM_NOTICES.emscriptenVersion)?.replaceAll('"', '') || null,
            license: 'MIT OR NCSA',
            licenseDeclared: 'MIT OR NCSA',
            sourceUrl: 'https://github.com/emscripten-core/emscripten',
            licenseNotes: "Emscripten's runtime and system libraries, its musl-based libc among them, statically linked into the module; license text: https://github.com/emscripten-core/emscripten/blob/main/LICENSE",
            licenseText: noticeText(WASM_NOTICES.emscriptenText),
        },
        {
            ...shared,
            name: 'llvm-runtimes',
            license: 'Apache-2.0 WITH LLVM-exception',
            licenseDeclared: 'Apache-2.0 WITH LLVM-exception',
            nativeVersion: clangVersionOf(notice(WASM_NOTICES.llvmVersion)),
            sourceUrl: 'https://github.com/llvm/llvm-project',
            licenseNotes: "libc++, libc++abi and compiler-rt of Emscripten's LLVM, statically linked into the module; license text: https://github.com/llvm/llvm-project/blob/main/LICENSE.TXT",
            licenseText: noticeText(WASM_NOTICES.llvmText),
        },
        crossbindRow("crossbind's JavaScript runtime, which the module's glue bundles"),
    ];
}

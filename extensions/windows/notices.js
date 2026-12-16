const NATIVE_NOTICES = {
    llvmText: 'llvm-LICENSE.TXT',
    clangVersion: 'clang-version.txt',
    mingwVersion: 'mingw-w64-version.txt',
};

const MINGW_NOTICES = '/opt/licenses/llvm-mingw';
const MINGW_CLANG = '/opt/llvm-mingw/bin/clang';
// The x64 and arm64 targets share one mingw-w64 build.
const MINGW_VERSION_HEADER = '/opt/llvm-mingw/x86_64-w64-mingw32/include/_mingw_mac.h';

const ifFile = (file, command) => `if [ -f ${file} ]; then ${command}; fi`;
const clangVersion = (clang, dir) => `if [ -x ${clang} ]; then ${clang} --version > ${dir}/${NATIVE_NOTICES.clangVersion}; fi`;

export const notices = ({ dir }) => [
    `if [ -d ${MINGW_NOTICES} ]; then cp ${MINGW_NOTICES}/COPYING* ${dir}/; fi`,
    ifFile(`${MINGW_NOTICES}/LICENSE.TXT`, `cp ${MINGW_NOTICES}/LICENSE.TXT ${dir}/${NATIVE_NOTICES.llvmText}`),
    clangVersion(MINGW_CLANG, dir),
    ifFile(MINGW_VERSION_HEADER, `grep '#define __MINGW64_VERSION_' ${MINGW_VERSION_HEADER} > ${dir}/${NATIVE_NOTICES.mingwVersion}`),
];

function mingwVersionOf(text) {
    const part = (name) => text?.match(new RegExp(`__MINGW64_VERSION_${name}\\s+(\\d+)`))?.[1];
    return part('MAJOR') ? [part('MAJOR'), part('MINOR') ?? 0, part('BUGFIX') ?? 0].join('.') : null;
}

export function bundled({ notice, noticeText, noticeTexts, clangVersionOf }) {
    const shared = {
        npmName: null, version: null, nativeVersion: null, sha256: null, licenseSelected: null, licenseText: null, isCopyleft: false,
    };
    const llvmLicense = 'Apache-2.0 WITH LLVM-exception';
    const llvmRuntimes = {
        ...shared,
        name: 'llvm-runtimes',
        license: llvmLicense,
        licenseDeclared: llvmLicense,
        sourceUrl: 'https://github.com/llvm/llvm-project',
        licenseText: noticeText(NATIVE_NOTICES.llvmText),
    };
    const llvmText = 'license text: https://github.com/llvm/llvm-project/blob/main/LICENSE.TXT';
    const mingwLicense = 'LicenseRef-MinGW-w64-runtime';
    return [
        {
            ...llvmRuntimes,
            nativeVersion: clangVersionOf(notice(NATIVE_NOTICES.clangVersion)),
            licenseNotes: `libc++, libc++abi, libunwind and compiler-rt of the windows toolchain image (llvm-mingw), statically linked into the binary; ${llvmText}`,
        },
        {
            ...shared,
            name: 'mingw-w64-runtime',
            nativeVersion: mingwVersionOf(notice(NATIVE_NOTICES.mingwVersion)),
            license: mingwLicense,
            licenseDeclared: mingwLicense,
            sourceUrl: 'https://github.com/mingw-w64/mingw-w64',
            licenseNotes: 'the mingw-w64 startup code and winpthreads, statically linked into the binary; a binary distribution includes their notices: https://github.com/mingw-w64/mingw-w64/blob/master/COPYING.MinGW-w64-runtime/COPYING.MinGW-w64-runtime.txt and https://github.com/mingw-w64/mingw-w64/blob/master/mingw-w64-libraries/winpthreads/COPYING (the windows image carries both in /opt/licenses/llvm-mingw)',
            licenseText: noticeTexts(/^COPYING/),
            isNoticeRequired: true,
        },
    ];
}

const NATIVE_NOTICES = {
    llvmText: 'llvm-LICENSE.TXT',
    libcxxVersion: 'libcxx-version.txt',
    muslText: 'musl-COPYRIGHT',
    muslVersion: 'musl-version.txt',
};

const LIBCXX_LICENSE = '/opt/licenses/linux-sysroot/libcxx-LICENSE.TXT';
const MUSL_LICENSE = '/opt/licenses/linux-sysroot/musl/musl-COPYRIGHT';

const ifFile = (file, command) => `if [ -f ${file} ]; then ${command}; fi`;

export function notices({ dir, triple }, variant) {
    const config = `/opt/crossbind/sysroots/${triple}/usr/include/c++/v1/__config`;
    const libc = `/opt/crossbind/sysroots/${triple}/usr/lib/libc.a`;
    return [
        ifFile(LIBCXX_LICENSE, `cp ${LIBCXX_LICENSE} ${dir}/${NATIVE_NOTICES.llvmText}`),
        ifFile(config, `grep '#  *define _LIBCPP_VERSION ' ${config} > ${dir}/${NATIVE_NOTICES.libcxxVersion}`),
        ...variant === 'musl' ? [
            ifFile(MUSL_LICENSE, `cp ${MUSL_LICENSE} ${dir}/${NATIVE_NOTICES.muslText}`),
            ifFile(libc, `ar p ${libc} version.lo | tr -cs '[:print:]' '\\n' | grep -x -E '[0-9]+\\.[0-9]+\\.[0-9]+' > ${dir}/${NATIVE_NOTICES.muslVersion}`),
        ] : [],
    ];
}

// libc++ spells 19.1.7 as 190107.
function libcxxVersionOf(text) {
    const number = Number(text?.match(/_LIBCPP_VERSION\s+(\d+)/)?.[1]);
    return number ? `${Math.floor(number / 10000)}.${Math.floor(number / 100) % 100}.${number % 100}` : null;
}

export function bundled({ notice, noticeText, output }, variant) {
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
    return [{
        ...llvmRuntimes,
        nativeVersion: libcxxVersionOf(notice(NATIVE_NOTICES.libcxxVersion)),
        licenseNotes: `libc++ and libc++abi of the linux toolchain image, statically linked into the binary; ${llvmText}`,
    }, ...variant === 'musl' && output === 'executable' ? [muslRow(notice, noticeText)] : []];
}

// A static musl executable carries musl's libc, whose MIT license asks every copy for its notice. Its text and version
// are what the link copied out of its image; an addon and a library leave the C library to what runs them.
function muslRow(notice, noticeText) {
    return {
        npmName: null,
        version: null,
        sha256: null,
        licenseSelected: null,
        isCopyleft: false,
        name: 'musl',
        license: 'MIT',
        licenseDeclared: 'MIT',
        sourceUrl: 'https://git.musl-libc.org/cgit/musl',
        nativeVersion: notice(NATIVE_NOTICES.muslVersion),
        licenseText: noticeText(NATIVE_NOTICES.muslText),
        licenseNotes: 'the musl libc of the linux toolchain image, statically linked into the executable',
        isNoticeRequired: true,
    };
}

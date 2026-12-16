import fs from 'node:fs';
import crypto from 'node:crypto';

const WASI_LIBC_LICENSE = 'Apache-2.0 WITH LLVM-exception OR Apache-2.0 OR MIT';

// wasi-sdk's VERSION file pins the sdk release plus its wasi-libc/llvm inputs.
// Also consumed by the license machinery to pin toolchain-runtime notice links.
export function wasiToolchainIdentity(sdkPath) {
    const toolchain = { name: 'wasi-sdk' };
    const versionFile = `${sdkPath}/VERSION`;
    if (fs.existsSync(versionFile)) {
        const [version, ...pins] = fs.readFileSync(versionFile, 'utf8').trim().split('\n');
        toolchain.version = version.trim();
        for (const line of pins) {
            const match = line.match(/^([\w-]+):\s*(.+)$/);
            if (match) toolchain[match[1]] = match[2].trim();
        }
    }
    const clang = fs.realpathSync(`${sdkPath}/bin/clang`);
    toolchain.clangSha256 = crypto.createHash('sha256').update(fs.readFileSync(clang)).digest('hex');
    return toolchain;
}

export function identity({ isLocal, settings }, optional = false) {
    const path = isLocal && settings.WASI_SDK_PATH;
    return path && (!optional || fs.existsSync(path + '/bin/clang')) ? wasiToolchainIdentity(path) : null;
}

// The wasi toolchain statically links its C/C++ runtime into every artifact; the
// notice rows pin the identities from the actual sdk (or point at the docker digest).
export function bundled(context) {
    const sdk = identity(context, true);
    // The image by its digest: an app's package carries no crossbind.provenance that would name it.
    const sdkLabel = sdk?.version
        ? `wasi-sdk ${sdk.version}`
        : `the wasi-sdk of ${context.image()}`;
    const libcRef = sdk?.['wasi-libc'] || 'main';
    const llvmRef = sdk?.llvm || 'main';
    const shared = {
        npmName: null, version: null, sha256: null, licenseSelected: null, licenseText: null, isCopyleft: false,
    };
    return [
        {
            ...shared,
            name: 'wasi-libc',
            nativeVersion: sdk?.['wasi-libc'] || null,
            license: WASI_LIBC_LICENSE,
            licenseDeclared: WASI_LIBC_LICENSE,
            sourceUrl: `https://github.com/WebAssembly/wasi-libc/tree/${libcRef}`,
            licenseNotes: `C runtime statically linked by ${sdkLabel}; license texts: https://github.com/WebAssembly/wasi-libc/blob/${libcRef}/LICENSE-APACHE-LLVM , .../LICENSE-APACHE , .../LICENSE-MIT (musl and cloudlibc portions are documented there)`,
        },
        {
            ...shared,
            name: 'llvm-runtimes',
            nativeVersion: sdk?.['llvm-version'] || null,
            license: 'Apache-2.0 WITH LLVM-exception',
            licenseDeclared: 'Apache-2.0 WITH LLVM-exception',
            sourceUrl: `https://github.com/llvm/llvm-project/tree/${llvmRef}`,
            licenseNotes: `libc++, libc++abi, compiler-rt and libunwind statically linked by ${sdkLabel}; license text: https://github.com/llvm/llvm-project/blob/${llvmRef}/LICENSE.TXT`,
        },
    ];
}

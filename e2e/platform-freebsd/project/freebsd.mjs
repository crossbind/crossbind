import { readFileSync, statSync } from 'node:fs';
import { isAbsolute, join } from 'node:path';

// An amd64 Linux ELF also has e_machine = 62. Check FreeBSD's OS ABI byte and e_type too.
export function checkElf(bytes, types) {
    if (bytes.length < 64 || bytes.toString('latin1', 0, 8) !== '\x7fELF\x02\x01\x01\x09'
        || bytes.readUInt16LE(18) !== 62 || !types.includes(bytes.readUInt16LE(16))) {
        throw new Error('Expected a FreeBSD amd64 ELF of type ' + types.join(' or '));
    }
}

// Cross builds use Clang, LLVM binutils and ld.lld on PATH with a FreeBSD amd64 base system.
export default function freebsd(sysroot = process.env.CROSSBIND_FREEBSD_SYSROOT) {
    const triple = 'x86_64-unknown-freebsd14.4';
    return {
        name: 'freebsd', contract: 13, root: import.meta.dirname,
        platform: {
            host: process.platform === 'darwin' ? 'macos' : process.platform,
            machines: { x64: { cpu: 'x86_64', os: 'freebsd' } },
            toolchain() {
                const buildEnv = { CC: 'clang', CXX: 'clang++' };
                const cmake = { CMAKE_POSITION_INDEPENDENT_CODE: 'ON' };
                const compileFlags = ['-pthread', '-fPIC'];
                const linkFlags = ['-pthread'];
                if (sysroot) {
                    if (!isAbsolute(sysroot)) throw new Error('CROSSBIND_FREEBSD_SYSROOT needs an absolute path.');
                    for (const file of ['usr/include/sys/param.h', 'usr/lib/crt1.o', 'usr/lib/libc++.so', 'lib/libc.so.7']) {
                        if (!statSync(join(sysroot, file), { throwIfNoEntry: false })?.isFile()) {
                            throw new Error('FreeBSD amd64 sysroot is missing ' + file);
                        }
                    }
                    checkElf(readFileSync(join(sysroot, 'usr/lib/crt1.o')), [1]);
                    Object.assign(cmake, {
                        CMAKE_SYSTEM_NAME: 'FreeBSD', CMAKE_SYSTEM_PROCESSOR: 'amd64', CMAKE_SYSROOT: sysroot,
                        CMAKE_C_COMPILER_TARGET: triple, CMAKE_CXX_COMPILER_TARGET: triple,
                    });
                    compileFlags.push('--target=' + triple, '--sysroot=' + sysroot);
                    linkFlags.push('-fuse-ld=lld');
                } else if (process.platform !== 'freebsd' || process.arch !== 'x64') {
                    throw new Error('Build on FreeBSD x64 or set CROSSBIND_FREEBSD_SYSROOT to an amd64 base system.');
                }
                cmake.CMAKE_EXE_LINKER_FLAGS = cmake.CMAKE_MODULE_LINKER_FLAGS = linkFlags.join(' ');
                return { triple, buildEnv, cmake, compileFlags, linkFlags };
            },
        },
    };
}

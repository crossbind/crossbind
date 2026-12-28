import { spawnSync } from 'node:child_process';
import { closeSync, openSync, readFileSync, readSync, realpathSync, statSync } from 'node:fs';
import { isAbsolute, join, relative, sep } from 'node:path';

// An amd64 Linux ELF also has e_machine = 62. Check FreeBSD's OS ABI byte and e_type too.
export function checkElf(bytes, types) {
    if (bytes.length < 64 || bytes.toString('latin1', 0, 8) !== '\x7fELF\x02\x01\x01\x09'
        || bytes.readUInt16LE(18) !== 62 || !types.includes(bytes.readUInt16LE(16))) {
        throw new Error('Expected a FreeBSD amd64 ELF of type ' + types.join(' or '));
    }
}

// libc.so and libc++.so are linker scripts. Check their target libraries and the
// interpreter separately so a mixed SDK fails before Clang can link a host library.
function checkSdk(sysroot) {
    if (typeof sysroot !== 'string' || !isAbsolute(sysroot)) throw new Error('CROSSBIND_FREEBSD_SYSROOT needs an absolute path.');
    if (!statSync(sysroot, { throwIfNoEntry: false })?.isDirectory()) throw new Error('Missing FreeBSD sysroot ' + sysroot);
    const root = realpathSync(sysroot);
    const required = file => {
        const path = join(root, file);
        if (!statSync(path, { throwIfNoEntry: false })?.isFile()) throw new Error('FreeBSD amd64 sysroot is missing ' + file);
        const resolved = relative(root, realpathSync(path));
        if (isAbsolute(resolved) || resolved.startsWith('..' + sep)) throw new Error('File outside FreeBSD sysroot ' + file);
        return path;
    };
    const header = readFileSync(required('usr/include/sys/param.h'), 'utf8');
    if (!/^#define[ \t]+__FreeBSD_version[ \t]+1404\d{3}\b/m.test(header)) {
        throw new Error('Expected FreeBSD 14.4 headers in usr/include/sys/param.h.');
    }
    for (const file of ['usr/include/c++/v1/vector', 'usr/lib/libc++.so', 'usr/lib/libc.so']) required(file);
    for (const file of ['usr/lib/crt1.o', 'libexec/ld-elf.so.1', 'lib/libc.so.7', 'lib/libc++.so.1', 'usr/lib/libcxxrt.so']) {
        const fd = openSync(required(file), 'r');
        try {
            const bytes = Buffer.alloc(64);
            checkElf(bytes.subarray(0, readSync(fd, bytes)), [file.endsWith('.o') ? 1 : 3]);
        } catch (error) {
            throw new Error(file + ' — ' + error.message, { cause: error });
        } finally {
            closeSync(fd);
        }
    }
}

const native = process.platform === 'freebsd' && process.arch === 'x64';

function validate(sysroot) {
    if (sysroot !== undefined && sysroot !== '') checkSdk(sysroot);
    else if (!native) throw new Error('Build on FreeBSD x64 or set CROSSBIND_FREEBSD_SYSROOT to an amd64 base system.');
}

// Cross builds use Clang, LLVM binutils and ld.lld on PATH with a FreeBSD amd64 base system.
export default function freebsd({ sysroot = process.env.CROSSBIND_FREEBSD_SYSROOT } = {}) {
    const triple = 'x86_64-unknown-freebsd14.4';
    return {
        name: 'freebsd', contract: 13, root: import.meta.dirname,
        doctor({ config = {}, platforms }) {
            const selected = config.platforms ?? platforms;
            if (selected && ![selected].flat().some(name => name === 'freebsd' || (native && name === 'host'))) return [];
            if (config.arch && typeof config.arch !== 'function' && ![config.arch].flat().includes('x64')) {
                return [{ fail: 'FreeBSD supports only x64.' }];
            }
            try {
                validate(sysroot);
            } catch (error) {
                return [{ fail: error.message }];
            }
            const tools = sysroot ? ['clang', 'clang++', 'ld.lld'] : ['clang', 'clang++'];
            const missing = tools.filter(tool => spawnSync(tool, ['--version'], { stdio: 'ignore', timeout: 5000 }).status !== 0);
            if (missing.length) return [{ fail: 'FreeBSD amd64 needs working tools on PATH: ' + missing.join(', ') }];
            return [{ ok: sysroot ? 'FreeBSD 14.4 amd64 sysroot, Clang and LLD are available.' : 'Clang is available on FreeBSD amd64.' }];
        },
        platform: {
            host: process.platform === 'darwin' ? 'macos' : process.platform,
            machines: { x64: { cpu: 'x86_64', os: 'freebsd' } },
            toolchain({ arch = 'x64' } = {}) {
                if (arch !== 'x64') throw new Error('FreeBSD supports only x64.');
                validate(sysroot);
                const buildEnv = { CC: 'clang', CXX: 'clang++' };
                const cmake = { CMAKE_POSITION_INDEPENDENT_CODE: 'ON' };
                const compileFlags = ['-pthread', '-fPIC'];
                const linkFlags = ['-pthread'];
                if (sysroot) {
                    Object.assign(cmake, {
                        CMAKE_SYSTEM_NAME: 'FreeBSD', CMAKE_SYSTEM_PROCESSOR: 'amd64', CMAKE_SYSROOT: sysroot,
                        CMAKE_C_COMPILER_TARGET: triple, CMAKE_CXX_COMPILER_TARGET: triple,
                    });
                    compileFlags.push('--target=' + triple, '--sysroot=' + sysroot);
                    linkFlags.push('-fuse-ld=lld');
                }
                cmake.CMAKE_EXE_LINKER_FLAGS = cmake.CMAKE_MODULE_LINKER_FLAGS = linkFlags.join(' ');
                return { triple, buildEnv, cmake, compileFlags, linkFlags };
            },
        },
    };
}

import { copyFileSync, cpSync, existsSync, mkdirSync, readFileSync, realpathSync } from 'node:fs';
import { createRequire } from 'node:module';
import { basename, join, resolve, sep } from 'node:path';
import { stripVTControlCharacters } from 'node:util';
import { download } from 'crossbind/kit';

// Stage the installed CLI's dependency graph without dev tools or host-specific optional packages.
function stageCli(root, modules) {
    const workspace = resolve(root, '../..') + sep;
    const queue = [[root, modules, 'crossbind']];
    const installed = new Map();
    for (const [source, parent, name] of queue) {
        if (installed.get(name) === source) continue;
        const manifest = join(source, 'package.json');
        const pkg = JSON.parse(readFileSync(manifest));
        if (pkg.name !== name) throw new Error('Unexpected package at ' + source);
        const target = join(installed.has(name) ? parent : modules, name);
        if (!installed.has(name)) installed.set(name, source);
        cpSync(source, target, {
            recursive: true,
            filter: path => !basename(path).startsWith('.') && !['node_modules', 'test', 'tests'].includes(basename(path)),
        });
        const require = createRequire(manifest);
        for (const dep of Object.keys(pkg.dependencies ?? {})) {
            if (!/^(?:@[\w-]+\/)?[\w-][\w.-]*$/.test(dep)) throw new Error('Unexpected dependency ' + dep);
            const folder = require.resolve.paths(dep).map(dir => join(dir, dep))
                .find(dir => dir.startsWith(workspace) && existsSync(join(dir, 'package.json')));
            if (!folder || !realpathSync(folder).startsWith(workspace)) throw new Error('Install the workspace dependency ' + dep + ' for ' + name);
            queue.push([realpathSync(folder), join(target, 'node_modules'), dep]);
        }
    }
}

export const pinnedRevision = 'd1ad8a01efb8712b16047134f5c70703ce4f0009';

export function vmOptions(args) {
    const native = args.includes('--native');
    const pinned = args.includes('--pinned-bridge');
    const direct = args.includes('--direct');
    if (args.length !== Number(native) + Number(pinned) + Number(direct) || (pinned && !native)) {
        throw new Error('Usage: node vm/run.mjs [--direct] [--native [--pinned-bridge]]');
    }
    return { native, pinned, direct };
}

// QEMU can exit normally even when the rc script failed. Require evidence from the running guest.
export function checkGuest(log, { native, pinned }) {
    const lines = stripVTControlCharacters(log).split(/\r?\n/);
    const status = lines.find(line => line.startsWith('Guest status '));
    if (status !== 'Guest status 0') throw new Error(status || 'No FreeBSD guest exit status');
    if (pinned && !lines.includes('SWIG revision ' + pinnedRevision)) {
        throw new Error('The FreeBSD guest did not run the pinned SWIG revision.');
    }
    const local = native ? ['PASS FreeBSD extension package', 'PASS SWIG embind on freebsd x64', 'PASS FreeBSD native -p host'] : [];
    for (const line of ['FreeBSD 14.4-RELEASE amd64', 'FreeBSD x64: 42', 'PASS FreeBSD Rust ABI',
        'PASS FreeBSD x64 CLI and Node-API v26.15.1', ...local, 'PASS FreeBSD guest']) {
        if (!lines.includes(line)) throw new Error('Missing guest result: ' + line);
    }
}

// Only the embind backend runs in the guest. Carry its fork revision, SBOM and upstream notices.
export async function stageBridge({ bridge, modules, run, fetchFile, pinned = false }) {
    const files = ['index.js', 'package.json', 'LICENSE', 'sbom.cdx.json', 'dist/licenses', 'dist/manifest.json', 'dist/swig'];
    const dir = join(modules, '@crossbind/bridge-tools');
    const fromWorkspace = !pinned && existsSync(join(bridge, 'dist/manifest.json'));
    if (fromWorkspace) {
        for (const file of files) cpSync(join(bridge, file), join(dir, file), { recursive: true });
    } else {
        // The npm package targets Darwin. Its SWIG is portable WebAssembly and needs no install scripts.
        const archive = await fetchFile('https://registry.npmjs.org/@crossbind/bridge-tools/-/bridge-tools-2.0.0-beta.93.tgz',
            '9c88fcced8579fe57ee353d6dd5094b78c96e475a33533fdfa5860c4195613dc');
        mkdirSync(dir, { recursive: true });
        run('bsdtar', ['--no-same-owner', '-xf', archive, '--strip-components', '1', '-C', dir,
            ...files.map(file => 'package/' + file)]);
    }
    const { swig } = JSON.parse(readFileSync(join(dir, 'dist/manifest.json')));
    if (!fromWorkspace && swig.rev !== pinnedRevision) throw new Error('Unexpected SWIG revision in pinned bridge package.');
    console.log('Staged SWIG', swig.version, swig.rev, fromWorkspace ? 'from workspace' : 'from pinned npm package');
}

export async function stageHost({ fixture, work, scratch, payload, run, fetchFile, abi, triple, rust, pinned }) {
    const { path } = await download('https://download.freebsd.org/releases/amd64/amd64/14.4-RELEASE/base.txz', {
        to: resolve(work, '../freebsd'), sha256: '769f60a6eea2938ad6b7943cfbcc17dfaf7d1f7ba59a32b869a00349302df853',
    });
    // The boot image already contains make and the system headers. Add the release compiler and runtime.
    run('bsdtar', ['--no-same-owner', '--no-same-permissions', '-xJf', path,
        ...['cc', 'clang', 'clang++', 'c++', 'ar', 'ranlib', 'ld.lld', 'ld', 'nm', 'strip'].map(name => './usr/bin/' + name),
        ...['clang', 'libprivateclang.so.19', 'libprivatellvm.so.19', 'libcompiler_rt.a', 'libgcc.a', 'libgcc_eh.a',
            'libc_nonshared.a', 'libssp_nonshared.a'].map(name => './usr/lib/' + name)]);
    // Rust 1.99.1's channel manifest pins the FreeBSD compiler independently of the host CPU.
    const compiler = await fetchFile('https://static.rust-lang.org/dist/2026-10-15/rustc-1.99.1-' + triple + '.tar.xz',
        'a68c62d2023c1d41d49faa0ad83c7c133e6e959ce98a06522d03c8a1adb6fd69');
    const prefix = 'rustc-1.99.1-' + triple + '/rustc/';
    const options = ['-C', 'usr/local', '--strip-components', '2'];
    run('bsdtar', ['--no-same-owner', '-xf', compiler, ...options, prefix + 'bin/rustc', prefix + 'lib/librustc_driver-*.so']);
    run('bsdtar', ['--no-same-owner', '-xf', rust, ...options, 'rust-std-1.99.1-' + triple + '/rust-std-' + triple + '/lib/rustlib']);
    const sources = join(scratch, 'sources');
    const modules = join(sources, 'node_modules');
    const project = join(sources, 'project');
    mkdirSync(project, { recursive: true });
    stageCli(resolve(fixture, '../../core/crossbind'), modules);
    // The optional platform must work from the files shipped to an application.
    const platform = join(modules, '@crossbind/extension-freebsd');
    const archive = join(scratch, 'freebsd.tgz');
    run('pnpm', ['--dir', resolve(fixture, '../../extensions/freebsd'), '--config.ignore-scripts=true', 'pack', '--out', archive]);
    mkdirSync(platform);
    run('bsdtar', ['--no-same-owner', '--no-same-permissions', '-xf', archive, '--strip-components', '1', '-C', platform]);
    const version = JSON.parse(readFileSync(join(modules, 'rollup/package.json'))).version;
    if (version !== '5.2.1') throw new Error('Update the FreeBSD Rollup pin for ' + version);
    const binding = await fetchFile('https://registry.npmjs.org/@rollup/rollup-freebsd-x64/-/rollup-freebsd-x64-5.2.1.tgz',
        '7336f65488094de47d34e6c02540a6311971d9d104f0425c10a6c8a6c5b9bd4a');
    const dir = join(modules, '@rollup/rollup-freebsd-x64');
    mkdirSync(dir, { recursive: true });
    run('bsdtar', ['--no-same-owner', '-xf', binding, '--strip-components', '1', '-C', dir]);
    for (const name of ['package.json', 'src']) cpSync(join(fixture, 'project', name), join(project, name), { recursive: true });
    copyFileSync(join(import.meta.dirname, 'host.config.mjs'), join(project, 'crossbind.config.mjs'));
    await stageBridge({ bridge: resolve(fixture, '../../tooling/bridge-tools'), modules, run, fetchFile, pinned });
    for (const file of ['swig.mjs', 'probe.i']) copyFileSync(join(import.meta.dirname, file), join(sources, file));
    // Both probes have a probe.h. Keep the C ABI header out of SWIG's working directory.
    mkdirSync(join(sources, 'host'));
    for (const file of ['producer.rs', 'host/main.c', 'host/probe.h']) copyFileSync(join(abi, file), join(sources, file));
    copyFileSync(join(fixture, 'verify.mjs'), join(sources, 'verify.mjs'));
    run('bsdtar', ['--no-mac-metadata', '--no-xattrs', '-cf', join(payload, 'sources.tar'), '-C', sources, '.']);
}

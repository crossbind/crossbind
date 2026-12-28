// node e2e/platform-unreal/run.mjs [--host-only]
// The ZIP contains the Win64 runtime plugin. No Unreal SDK is required to test the same bridge on the host.
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import unreal from '@crossbind/extension-unreal';
import { buildProducers } from '../platform-abi/producers.mjs';

const root = import.meta.dirname;
const abi = path.resolve(root, '../platform-abi');
const moduleRoot = 'CrossbindProbe/Source/CrossbindProbe';
const headers = moduleRoot + '/Private';
const libraries = ['Cpp', 'Rust'].map(language => 'CrossbindProbe/Binaries/Win64/CrossbindProbe' + language + '.dll');
const sources = [
    'CrossbindProbe/CrossbindProbe.uplugin', moduleRoot + '/CrossbindProbe.Build.cs',
    moduleRoot + '/Public/CrossbindProbe.h', headers + '/CrossbindProbe.cpp', headers + '/ProbeBridge.h',
];
const header = headers + '/ProbeAbi.h';
const json = file => JSON.parse(fs.readFileSync(file, 'utf8'));

function stage(from, destination) {
    if (!fs.lstatSync(from).isFile()) throw new Error('Expected a regular file at ' + from);
    fs.mkdirSync(path.dirname(destination), { recursive: true });
    fs.copyFileSync(from, destination, fs.constants.COPYFILE_EXCL);
}

// Reject a dependency on a MinGW runtime that is missing on a player's machine.
export function verifyReport(report, dll = true) {
    if (!/^\s*Machine: IMAGE_FILE_MACHINE_AMD64 /m.test(report) || report.includes('IMAGE_FILE_DLL (') !== dll) {
        throw new Error('Expected a Windows x64 ' + (dll ? 'DLL' : 'executable'));
    }
    const names = kind => [...report.matchAll(new RegExp('^' + kind + ' \\{[^}]*?\\n  Name: (\\S+)', 'gm'))]
        .map(match => match[1]).sort();
    if (dll && names('Export').join(',') !== 'probe_add,probe_copy,probe_free') throw new Error('Missing or unexpected C exports.');
    const dependencies = names('Import');
    if (!dependencies.length || dependencies.some(name => !/^(kernel32|ntdll|api-ms-win-(core|crt)-[a-z0-9-]+)\.dll$/i.test(name))) {
        throw new Error('Unexpected Win64 runtime dependencies: ' + dependencies.join(', '));
    }
}

function windows(work, run) {
    const image = json(path.resolve(root, '../../extensions/windows/image.json'));
    const { images, registry } = json(path.resolve(root, '../../extensions/rust/src/toolchain-digests.json'));
    const rust = registry + '/rust-windows@' + images['rust-windows'].index;
    for (const ref of [image, rust]) {
        if (!/^ghcr\.io\/crossbind\/(rust-)?windows@sha256:[a-f0-9]{64}$/.test(ref)) throw new Error('Expected pinned Windows images.');
        if (spawnSync('docker', ['image', 'inspect', ref], { stdio: 'ignore' }).status !== 0) {
            throw new Error('The Unreal probe needs Docker running and the local tool image ' + ref);
        }
    }
    for (const file of ['host/probe.h', 'producer.cpp', 'producer.rs']) stage(path.join(abi, file), path.join(work, file));
    for (const file of ['probe.def', 'windows.sh']) stage(path.join(root, file), path.join(work, file));
    fs.mkdirSync(path.join(work, 'CrossbindProbe/Binaries/Win64'), { recursive: true });
    // On Linux the bind mount keeps the runner's UID. The private mkdtemp directory is
    // inaccessible to the image's default user. Keep it private and run as its owner.
    const owner = process.platform === 'linux' ? ['--user', `${process.getuid()}:${process.getgid()}`] : [];
    run('docker', ['run', '--rm', '--network=none', '--pull=never', ...owner,
        '--mount', `type=image,source=${rust},target=/rust,readonly`,
        '--mount', `type=bind,source=${work},target=/probe`, '-w', '/probe', image, 'sh', 'windows.sh']);
    for (const file of [...libraries, 'host.exe']) {
        if (!fs.lstatSync(path.join(work, file), { throwIfNoEntry: false })?.isFile()) throw new Error('Missing binary ' + file);
        verifyReport(fs.readFileSync(path.join(work, path.basename(file) + '.txt'), 'utf8'), file.endsWith('.dll'));
        console.log('PASS Win64 x64 imports and exports', file);
    }
}

export function buildUnreal(dist, { hostOnly = false, checkHost = true } = {}) {
    fs.mkdirSync(dist, { recursive: true });
    if (!fs.lstatSync(dist).isDirectory()) throw new Error('Expected a directory at ' + dist);
    const work = fs.mkdtempSync(path.join(dist, 'unreal-'));
    const run = (tool, args, options = {}) => execFileSync(tool, args, { stdio: 'inherit', cwd: work, timeout: 180000, ...options });
    for (const file of sources) stage(path.join(root, file), path.join(work, file));
    stage(path.join(abi, 'host/probe.h'), path.join(work, header));
    stage(path.join(root, 'host.cpp'), path.join(work, 'host.cpp'));
    if (checkHost) {
        const { cpp, rust } = buildProducers(path.join(work, 'native'));
        run('c++', ['-std=c++20', '-Wall', '-Wextra', '-Werror', '-I' + headers, 'host.cpp', '-ldl', '-o', 'check']);
        run('./check', [cpp, rust]);
    }
    if (hostOnly) return;
    windows(work, run);
    const files = [...sources, header, ...libraries];
    const plugin = unreal({ root: work, name: 'CrossbindProbe', files });
    const [archive] = Object.keys(plugin.outputs.unreal.build({ work, arch: 'x64' }));
    if (archive !== 'CrossbindProbe-Win64.zip') throw new Error('Unexpected Unreal plugin archive name.');
    const entries = run('unzip', ['-Z1', archive], { stdio: 'pipe', encoding: 'utf8' }).trim().split(/\r?\n/);
    if (entries.join('\n') !== files.join('\n')) throw new Error('Unexpected Unreal plugin archive contents.');
    run('unzip', ['-q', archive, '-d', 'extracted']);
    for (const file of files) {
        const copy = fs.readFileSync(path.join(work, 'extracted', file));
        if (!copy.equals(fs.readFileSync(path.join(work, file)))) throw new Error('Archive mismatch at ' + file);
    }
    return { archive: path.join(work, archive), host: path.join(work, 'host.exe') };
}

if (import.meta.main) {
    const result = buildUnreal(path.join(root, 'dist'), { hostOnly: process.argv.includes('--host-only') });
    if (result) console.log(result.archive);
}

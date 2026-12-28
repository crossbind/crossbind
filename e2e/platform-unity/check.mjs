import { execFileSync } from 'node:child_process';
import { accessSync, constants, lstatSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';

export const defaultApp = '/Applications/Unity/Hub/Editor/6000.3.11f1/Unity.app';
export const name = 'dev.crossbind.abi-probe';
export const version = '0.1.0';
export const archive = name + '-' + version + '.tgz';
export const plugins = 'Runtime/Plugins/macOS';
export const folders = ['Runtime', 'Runtime/Plugins', plugins, 'Tests', 'Tests/Runtime'];

// Keep the validated tarball in memory, and only write the known Mono inputs to fixed paths.
export function readPackage(file, cpu) {
    const stat = lstatSync(file, { throwIfNoEntry: false });
    if (!stat?.isFile() || stat.size > 8 * 1024 * 1024) throw new Error('Expected a probe UPM file up to 8 MiB.');
    const data = readFileSync(file);
    const tar = (flag, ...args) => execFileSync('tar', [flag, '-', ...args], {
        input: data, timeout: 10000, maxBuffer: 8 * 1024 * 1024, env: { ...process.env, TAR_OPTIONS: '' },
    });
    const read = entry => tar('-xOzf', 'package/' + entry);
    const sources = ['Runtime/Probe.cs', 'Tests/Runtime/ProbeTests.cs'];
    const libraries = ['cpp', 'rust'].map(lang => plugins + '/libcrossbind_probe_' + lang + '.dylib');
    const files = ['package.json', ...sources, ...libraries, 'Runtime/Crossbind.Probe.asmdef', 'Tests/Runtime/Crossbind.Probe.Tests.asmdef'];
    const expected = new Set(['', ...folders.map(dir => dir + '/'), ...files, ...[...folders, ...files].map(f => f + '.meta')]);
    const entries = tar('-tzf').toString().replace(/\n$/, '').split('\n');
    const listing = tar('-tvzf').toString().replace(/\n$/, '').split('\n');
    if (entries.length !== expected.size || listing.length !== entries.length || entries.some((entry, index) =>
        !entry.startsWith('package/') || !expected.delete(entry.slice(8)) || listing[index][0] !== (entry.endsWith('/') ? 'd' : '-'))) {
        throw new Error('Incorrect UPM package contents');
    }
    const meta = JSON.parse(read('package.json'));
    if (meta.name !== name || meta.version !== version || meta.unity !== '6000.3') throw new Error('Incorrect UPM manifest');
    const inputs = new Map(sources.map(source => [source, read(source)]));
    for (const lib of libraries) {
        const bin = read(lib);
        const machine = { ARM64: 0x0100000c, x86_64: 0x01000007 }[cpu];
        if (bin.length < 32 || bin.readUInt32LE() !== 0xfeedfacf || bin.readUInt32LE(4) !== machine || bin.readUInt32LE(12) !== 6) {
            throw new Error('Expected a ' + cpu + ' Mach-O dylib in ' + lib);
        }
        const cpus = [...read(lib + '.meta').toString().matchAll(/^ +CPU: (\S+)$/gm)];
        if (cpus.length !== 2 || cpus.some(match => match[1] !== cpu)) throw new Error('Wrong Unity importer CPU for ' + lib);
        inputs.set(lib, bin);
    }
    return {
        data,
        stage(cwd) {
            for (const [entry, bytes] of inputs) {
                const target = join(cwd, 'package', entry);
                mkdirSync(dirname(target), { recursive: true });
                writeFileSync(target, bytes, { flag: 'wx' });
            }
        },
    };
}

export function sdk(app) {
    const cpu = { arm64: 'ARM64', x64: 'x86_64' }[process.arch];
    if (process.platform !== 'darwin' || !cpu) throw new Error('This Unity probe requires macOS arm64 or x64.');
    const contents = resolve(app, 'Contents');
    const unity = join(contents, 'Resources');
    const mono = join(unity, 'Scripting/MonoBleedingEdge/bin');
    const nunit = join(unity, 'PackageManager/BuiltInPackages/com.unity.ext.nunit/net40/unity-custom/nunit.framework.dll');
    const editor = join(unity, 'Scripting/Managed/UnityEngine');
    const variations = join(contents, 'PlaybackEngines/MacStandaloneSupport/Variations');
    const player = join(variations, 'mono/Managed');
    const facade = join(unity, 'Scripting/UnityReferenceAssemblies/unity-4.8-api/Facades/netstandard.dll');
    const info = join(contents, 'Info.plist');
    const executable = join(contents, 'MacOS/Unity');
    const standalone = join(variations, 'macos_' + process.arch + '_player_nondevelopment_mono/UnityPlayer.app/Contents/MacOS/UnityPlayer');
    const tools = [executable, standalone, join(mono, 'mcs'), join(mono, 'mono')];
    for (const file of [info, ...tools, facade, nunit, join(editor, 'UnityEngine.CoreModule.dll'),
        join(editor, 'UnityEditor.CoreModule.dll'), join(player, 'UnityEngine.CoreModule.dll')]) {
        if (!statSync(file, { throwIfNoEntry: false })?.isFile()) {
            throw new Error(`Missing ${file}. Set CROSSBIND_UNITY_APP to Unity 6.3 with macOS Mono Player support.`);
        }
    }
    for (const tool of tools) accessSync(tool, constants.X_OK);
    const read = (tool, args) => execFileSync(tool, args, { encoding: 'utf8', timeout: 10000 }).trim();
    const release = read('plutil', ['-extract', 'CFBundleVersion', 'raw', '-o', '-', info]);
    if (!/^6000\.3\.\d+f\d+$/.test(release)) throw new Error('Expected Unity 6.3, found ' + release);
    for (const file of [executable, standalone]) {
        if (!read('lipo', ['-archs', file]).split(/\s+/).includes(cpu.toLowerCase())) {
            throw new Error('Expected ' + cpu + ' in ' + file);
        }
    }
    return { cpu, executable, release, mono, nunit, editor, player, facade };
}

// Compile both entry points against their own Unity assemblies. Only the shared checks run under Mono.
export function checkMono({ mono, nunit, editor, player, facade }, cwd, assets = join(import.meta.dirname, 'player')) {
    const run = (tool, args, options = {}) => execFileSync(join(mono, tool), args, { cwd, timeout: 60000, stdio: 'inherit', ...options });
    const compile = (...args) => run('mcs', ['-warnaserror', ...args]);
    const entry = join(assets, 'ProbePlayer.cs');
    compile('-target:library', '-out:Crossbind.Probe.dll', 'package/Runtime/Probe.cs');
    compile('-define:CROSSBIND_MONO_PROBE', '-r:Crossbind.Probe.dll', '-r:' + nunit, '-out:ProbeTests.exe', 'package/Tests/Runtime/ProbeTests.cs');
    compile('-target:library', '-define:UNITY_EDITOR', '-out:Batch.dll', '-r:Crossbind.Probe.dll', '-r:' + facade,
        '-r:' + join(editor, 'UnityEngine.CoreModule.dll'), '-r:' + join(editor, 'UnityEditor.CoreModule.dll'),
        entry, join(assets, 'Editor/BuildProbe.cs'));
    compile('-define:CROSSBIND_MONO_PROBE', '-out:PlayerCheck.exe', '-r:Crossbind.Probe.dll', '-r:' + facade,
        '-r:' + join(player, 'UnityEngine.CoreModule.dll'), entry);
    for (const exe of ['ProbeTests.exe', 'PlayerCheck.exe']) {
        run('mono', [exe], {
            env: { ...process.env, MONO_PATH: dirname(nunit) + ':' + player, DYLD_LIBRARY_PATH: join(cwd, 'package', plugins) },
        });
    }
}

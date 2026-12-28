import { execFileSync, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import { basename, isAbsolute, join } from 'node:path';
import { appleCompilerEnvironment, checkFiles, copyPage } from 'crossbind/kit';

const cpus = { arm64: 'ARM64', x64: 'x86_64' };
const plugins = 'Runtime/Plugins/macOS';
const includePlatforms = ['Editor', 'macOSStandalone'];

function filesOf({ root, name, version, assembly, displayName, scripts, tests, libraries, headers }) {
    if (typeof root !== 'string' || !isAbsolute(root)) throw new Error('Supply an absolute Unity source root.');
    if (typeof name !== 'string' || name.length > 214 || !/^[a-z][a-z0-9-]*(?:\.[a-z][a-z0-9-]*)+$/.test(name)) {
        throw new Error('Supply a Unity package name in reverse domain notation.');
    }
    if (typeof version !== 'string' || !/^(?:0|[1-9]\d*)(?:\.(?:0|[1-9]\d*)){2}$/.test(version)) {
        throw new Error('Expected a Unity package version in x.y.z format.');
    }
    if (typeof assembly !== 'string' || !/^[A-Za-z_]\w*(?:\.[A-Za-z_]\w*)*$/.test(assembly)) {
        throw new Error('Invalid Unity assembly name.');
    }
    if (typeof displayName !== 'string' || !displayName.trim()) throw new Error('Expected a Unity display name.');
    if (!Array.isArray(scripts) || !scripts.length || !Array.isArray(tests)) {
        throw new Error('Supply Unity scripts and optional tests as arrays of C# source paths.');
    }
    for (const sources of [scripts, tests]) {
        const names = new Set();
        for (const file of sources) {
            if (typeof file !== 'string' || !file.endsWith('.cs')) throw new Error('Expected a Unity C# .cs file.');
            const key = basename(file).toLowerCase();
            if (names.has(key)) throw new Error('Duplicate Unity script name: ' + file);
            names.add(key);
        }
    }
    if (!Array.isArray(headers) || !headers.every(file => typeof file === 'string' && /\.(?:h|hpp|hh|hxx|inl)$/.test(file))) {
        throw new Error('Supply Unity headers as an array of C++ header paths.');
    }
    if (!libraries || typeof libraries !== 'object' || Array.isArray(libraries) || !Object.keys(libraries).length) {
        throw new Error('Supply a map of Unity library names to files.');
    }
    const keys = new Set();
    for (const [key, file] of Object.entries(libraries)) {
        if (!/^[A-Za-z_][\w-]*$/.test(key) || keys.has(key.toLowerCase())) throw new Error('Invalid or duplicate Unity library name: ' + key);
        keys.add(key.toLowerCase());
        if (typeof file !== 'string' || !/\.(?:cpp|cc|cxx|rs|dylib)$/.test(file)) {
            throw new Error('Expected C++, Rust or a macOS .dylib for Unity library ' + key);
        }
    }
    return [...scripts, ...tests, ...headers, ...Object.values(libraries)];
}

function run(tool, args, options) {
    return execFileSync(tool, args, { timeout: 120000, encoding: 'utf8', ...options });
}

function toolchains(libraries) {
    const files = Object.values(libraries);
    return {
        cpp: files.some(file => /\.(?:cpp|cc|cxx)$/.test(file)),
        rust: files.some(file => file.endsWith('.rs')),
    };
}

// These source builds run outside the native project compiler. Keep prebuilt-only projects independent of both compilers.
function compilerInputs({ work, machine }, libraries) {
    const { cpp, rust } = toolchains(libraries);
    if (!cpp && !rust) return [];
    const versions = {
        machine,
        environment: appleCompilerEnvironment(machine),
        sdk: run('xcrun', ['--sdk', 'macosx', '--show-sdk-version']).trim(),
        cpp: cpp ? run('c++', ['--version']).trim() : undefined,
        rust: rust ? run('rustc', ['--version', '--verbose']).trim() : undefined,
    };
    const stamp = join(work, 'compilers.json');
    fs.mkdirSync(work, { recursive: true });
    fs.rmSync(stamp, { force: true });
    fs.writeFileSync(stamp, JSON.stringify(versions), { flag: 'wx' });
    return [stamp];
}

function makeLibrary(source, key, file, directory, cpu, machine) {
    const input = join(source, file);
    const name = 'lib' + key + '.dylib';
    const output = join(directory, name);
    const id = '@rpath/' + name;
    if (file.endsWith('.dylib')) {
        fs.copyFileSync(input, output);
        fs.chmodSync(output, 0o755);
    } else {
        // Link with the final ID so the temporary directory cannot affect the Mach-O UUID.
        const installName = '-Wl,-install_name,' + id;
        const env = { ...process.env, ...(machine?.version && { MACOSX_DEPLOYMENT_TARGET: machine.version }) };
        if (file.endsWith('.rs')) {
            const target = cpu === 'ARM64' ? 'aarch64-apple-darwin' : 'x86_64-apple-darwin';
            run('rustc', ['--target', target, '--edition=2024', '--crate-type=cdylib', '--crate-name', key.replaceAll('-', '_'),
                '--remap-path-prefix', source + '=.', '-C', 'strip=debuginfo', '-C', 'link-arg=' + installName,
                '-O', input, '-o', output], { env });
        } else {
            run('c++', ['-arch', cpu.toLowerCase(), '-std=c++20', '-O2', '-fPIC', '-dynamiclib', installName,
                '-ffile-prefix-map=' + source + '=.', '-I', source, input, '-o', output], { env });
        }
    }
    if (run('lipo', ['-archs', output]).trim() !== cpu.toLowerCase()
        || !/^MH_MAGIC_64\s+.*\sDYLIB\s/m.test(run('otool', ['-hv', output]))
        || !/^\s*(?:platform MACOS|cmd LC_VERSION_MIN_MACOSX)$/m.test(run('vtool', ['-show-build', output]))) {
        throw new Error('Expected a single ' + cpu + ' macOS dylib for Unity library ' + key);
    }
    // Rewrite only the staged copy. Editing the Mach-O load commands invalidates its original signature.
    if (file.endsWith('.dylib')) run('install_name_tool', ['-id', id, output]);
    run('codesign', ['--force', '--sign', '-', output], { stdio: 'pipe' });
    run('codesign', ['--verify', output]);
    return name;
}

function pluginImporter(cpu) {
    return `PluginImporter:
  serializedVersion: 2
  platformData:
  - first:
      Any:
    second:
      enabled: 0
      settings: {}
  - first:
      Editor: Editor
    second:
      enabled: 1
      settings:
        CPU: ${cpu}
        OS: OSX
        DefaultValueInitialized: true
  - first:
      Standalone: OSXUniversal
    second:
      enabled: 1
      settings:
        CPU: ${cpu}`;
}

function packageUnity(options, { work, arch, machine }) {
    const { root, name, version, displayName, assembly, scripts, tests, libraries } = options;
    const files = filesOf(options);
    if (process.platform !== 'darwin' || arch !== process.arch || !cpus[arch]) {
        throw new Error('Unity needs a macOS arm64 or x64 host matching the selected architecture.');
    }
    using scratch = fs.mkdtempDisposableSync(join(work, 'upm-'));
    const source = join(scratch.path, 'source');
    copyPage(root, source, files);
    const pkg = join(scratch.path, 'package');
    const json = (path, data) => fs.writeFileSync(join(pkg, path), JSON.stringify(data, null, 2) + '\n');
    function meta(path, importer) {
        // References survive a rebuild or a version change. Each package owns a separate GUID namespace.
        const guid = createHash('sha256').update(name + '/' + path).digest('hex').slice(0, 32);
        fs.writeFileSync(join(pkg, path + '.meta'), `fileFormatVersion: 2\nguid: ${guid}\n${importer}\n`);
    }
    function scriptsIn(folder, sources, definition) {
        for (const file of sources) {
            const path = folder + '/' + basename(file);
            fs.copyFileSync(join(source, file), join(pkg, path));
            meta(path, 'MonoImporter:\n  serializedVersion: 2\n  defaultReferences: []');
        }
        const path = folder + '/' + definition.name + '.asmdef';
        json(path, definition);
        meta(path, 'AssemblyDefinitionImporter:\n  externalObjects: {}');
    }
    const folders = ['Runtime', 'Runtime/Plugins', plugins];
    if (tests.length) folders.push('Tests', 'Tests/Runtime');
    for (const folder of folders) {
        fs.mkdirSync(join(pkg, folder), { recursive: true });
        meta(folder, 'folderAsset: yes\nDefaultImporter:\n  externalObjects: {}');
    }
    json('package.json', { name, version, displayName, unity: '6000.3' });
    meta('package.json', 'PackageManifestImporter:\n  externalObjects: {}');
    scriptsIn('Runtime', scripts, { name: assembly, includePlatforms });
    if (tests.length) {
        scriptsIn('Tests/Runtime', tests, {
            name: assembly + '.Tests', references: [assembly, 'UnityEngine.TestRunner'], includePlatforms,
            overrideReferences: true, precompiledReferences: ['nunit.framework.dll'],
            autoReferenced: false, defineConstraints: ['UNITY_INCLUDE_TESTS'],
        });
    }
    for (const [key, file] of Object.entries(libraries)) {
        const output = makeLibrary(source, key, file, join(pkg, plugins), cpus[arch], machine);
        meta(plugins + '/' + output, pluginImporter(cpus[arch]));
    }
    const archive = name + '-' + version + '.tgz';
    // Keep the Mac user's account, file timestamps and extended attributes out of the distributable.
    for (const entry of ['', ...fs.readdirSync(pkg, { recursive: true })]) {
        const file = join(pkg, entry);
        fs.chmodSync(file, fs.statSync(file).isDirectory() || entry.endsWith('.dylib') ? 0o755 : 0o644);
        fs.utimesSync(file, 0, 0);
    }
    run('/usr/bin/tar', ['-czf', archive, '--uid', '0', '--gid', '0', '--uname', 'root', '--gname', 'wheel',
        '--no-acls', '--no-xattrs', '--no-fflags', '--options', 'gzip:!timestamp', 'package'], {
        cwd: scratch.path, env: { ...process.env, TAR_OPTIONS: '', COPYFILE_DISABLE: '1' },
    });
    fs.renameSync(join(scratch.path, archive), join(work, archive));
    return { [archive]: { name: archive, arch, form: 'upm' } };
}

export default function unity({
    root = process.cwd(), name, version, assembly, displayName = assembly, scripts, libraries, headers = [], tests = [],
} = {}) {
    // Discovery loads the output descriptor before a project supplies any files.
    const options = { root, name, version, assembly, displayName, scripts, libraries, headers, tests };
    function inputs() {
        const files = filesOf(options);
        checkFiles(root, files);
        return files.map(file => join(root, file));
    }
    return {
        name: 'unity', contract: 13, root: import.meta.dirname,
        ...(name !== undefined && { options }),
        doctor({ config }) {
            if (config.output && ![config.output].flat().includes('unity')) return [];
            try {
                inputs();
                if (process.platform !== 'darwin' || !cpus[process.arch]) throw new Error('Use a macOS arm64 or x64 host.');
                const tools = ['lipo', 'otool', 'vtool', 'codesign', '/usr/bin/tar'];
                if (Object.values(libraries).some(file => file.endsWith('.dylib'))) tools.push('install_name_tool');
                const { cpp, rust } = toolchains(libraries);
                if (cpp || rust) tools.push('xcrun');
                if (rust) tools.push('rustc');
                if (cpp) tools.push('c++');
                const missing = tools.filter(tool => spawnSync('which', [tool], { stdio: 'ignore', timeout: 5000 }).status !== 0);
                if (missing.length) throw new Error('Missing Unity packaging tools: ' + missing.join(', '));
                return [{ ok: 'Unity package files and macOS tools found.' }];
            } catch (error) {
                return [{ fail: error.message }];
            }
        },
        outputs: {
            unity: {
                native: false,
                runsOn: ({ platform, arch, buildType }) => platform === 'macos' && arch === process.arch && !!cpus[arch] && buildType === 'release',
                product: { facts: () => ({}) },
                forms: { macos: ['upm'] },
                inputs(context) {
                    const files = inputs();
                    if (context?.work) files.push(...compilerInputs(context, libraries));
                    return files;
                },
                build: context => packageUnity(options, context),
            },
        },
    };
}

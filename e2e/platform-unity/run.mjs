// node e2e/platform-unity/run.mjs [path/to/Unity.app]
// Test the UPM tarball with Unity's Mono and NUnit, without launching an editor.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { copyFileSync, mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { buildProducers } from '../platform-abi/producers.mjs';
import { archive, checkMono, defaultApp, folders, name, plugins, readPackage, sdk, version } from './check.mjs';

export function buildUnity(dist, app = defaultApp) {
    const installed = sdk(app);
    const { cpu } = installed;
    mkdirSync(dist, { recursive: true });
    const work = mkdtempSync(join(dist, 'upm-'));
    const run = (tool, args, options = {}) => execFileSync(tool, args, { cwd: work, timeout: 60000, stdio: 'inherit', ...options });
    const root = join(work, 'package');
    const json = (path, data) => writeFileSync(join(root, path), JSON.stringify(data, null, 2) + '\n');
    function meta(path, importer) {
        const guid = createHash('sha256').update(name + '/' + path).digest('hex').slice(0, 32);
        writeFileSync(join(root, path + '.meta'), `fileFormatVersion: 2\nguid: ${guid}\n${importer}\n`);
    }

    for (const folder of folders) {
        mkdirSync(join(root, folder), { recursive: true });
        meta(folder, 'folderAsset: yes\nDefaultImporter:\n  externalObjects: {}');
    }
    json('package.json', { name, version, displayName: 'Crossbind ABI Probe', unity: '6000.3' });
    meta('package.json', 'PackageManifestImporter:\n  externalObjects: {}');
    const includePlatforms = ['Editor', 'macOSStandalone'];
    for (const [folder, file, assembly] of [
        ['Runtime', 'Probe.cs', { name: 'Crossbind.Probe', includePlatforms }],
        ['Tests/Runtime', 'ProbeTests.cs', {
            name: 'Crossbind.Probe.Tests', references: ['Crossbind.Probe', 'UnityEngine.TestRunner'], includePlatforms,
            overrideReferences: true, precompiledReferences: ['nunit.framework.dll'],
            autoReferenced: false, defineConstraints: ['UNITY_INCLUDE_TESTS'],
        }],
    ]) {
        const source = folder + '/' + file;
        const definition = folder + '/' + assembly.name + '.asmdef';
        copyFileSync(join(import.meta.dirname, file), join(root, source));
        meta(source, 'MonoImporter:\n  serializedVersion: 2\n  defaultReferences: []');
        json(definition, assembly);
        meta(definition, 'AssemblyDefinitionImporter:\n  externalObjects: {}');
    }

    for (const [lang, library] of Object.entries(buildProducers(work))) {
        const arch = run('lipo', ['-archs', library], { stdio: 'pipe', encoding: 'utf8' }).trim();
        if (arch !== cpu.toLowerCase()) throw new Error(`Unexpected ${lang} architecture ${arch}, expected ${cpu}.`);
        const file = 'libcrossbind_probe_' + lang + '.dylib';
        const path = plugins + '/' + file;
        const output = join(root, path);
        copyFileSync(library, output);
        // Avoid embedding the build directory as the install name. Restore the local ad hoc signature afterwards.
        run('install_name_tool', ['-id', '@rpath/' + file, output]);
        run('codesign', ['--force', '--sign', '-', output]);
        meta(path, `PluginImporter:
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
        CPU: ${cpu}`);
    }

    run('tar', ['-czf', archive, 'package'], { env: { ...process.env, COPYFILE_DISABLE: '1' } });
    const test = join(work, 'unpacked');
    readPackage(join(work, archive), cpu).stage(test);
    const libraries = join(test, 'package', plugins);
    for (const lang of ['cpp', 'rust']) {
        run('codesign', ['--verify', join(libraries, 'libcrossbind_probe_' + lang + '.dylib')]);
    }
    checkMono(installed, test);
    return join(work, archive);
}

if (import.meta.main) {
    const dist = join(import.meta.dirname, 'dist');
    const built = buildUnity(dist, process.argv[2]);
    const output = join(dist, basename(built));
    copyFileSync(built, output);
    console.log(output);
}

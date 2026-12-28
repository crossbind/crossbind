// node e2e/platform-unity/run.mjs [path/to/Unity.app]
// Exercise the public package with Unity's Mono and NUnit, without launching an editor.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { join, resolve } from 'node:path';
import unity from '@crossbind/extension-unity';
import { archive, checkMono, defaultApp, name, plugins, readPackage, sdk, version } from './check.mjs';

const extension = unity({
    root: resolve(import.meta.dirname, '..'),
    name, version, displayName: 'Crossbind ABI Probe', assembly: 'Crossbind.Probe',
    scripts: ['platform-unity/Probe.cs'], tests: ['platform-unity/ProbeTests.cs'],
    headers: ['platform-abi/host/probe.h'],
    libraries: {
        crossbind_probe_cpp: 'platform-abi/producer.cpp',
        crossbind_probe_rust: 'platform-abi/producer.rs',
    },
});
const output = extension.outputs.unity;

// The installed SDK and the consumer checks are requirements of this fixture alone.
function build(context) {
    const installed = sdk(context.settings.UNITY_APP);
    using scratch = fs.mkdtempDisposableSync(join(context.work, 'probe-'));
    const artifacts = output.build({ ...context, work: scratch.path });
    const file = join(scratch.path, archive);
    const test = join(scratch.path, 'unpacked');
    readPackage(file, installed.cpu).stage(test);
    for (const lang of ['cpp', 'rust']) {
        const library = join(test, 'package', plugins, 'libcrossbind_probe_' + lang + '.dylib');
        execFileSync('codesign', ['--verify', library], { timeout: 10000 });
    }
    checkMono(installed, test);
    fs.renameSync(file, join(context.work, archive));
    return artifacts;
}

export const probe = {
    ...extension,
    settings: { UNITY_APP: { help: 'Path to Unity 6.3 Unity.app', default: defaultApp } },
    outputs: {
        unity: {
            ...output,
            inputs(context) {
                return [
                    ...output.inputs(context), import.meta.filename, join(import.meta.dirname, 'check.mjs'), join(import.meta.dirname, 'player'),
                    resolve(context.settings.UNITY_APP, 'Contents/Info.plist'),
                ];
            },
            build,
        },
    },
};

if (import.meta.main) {
    const work = join(import.meta.dirname, 'dist');
    fs.mkdirSync(work, { recursive: true });
    build({ work, arch: process.arch, settings: { UNITY_APP: process.argv[2] ?? process.env.CROSSBIND_UNITY_APP ?? defaultApp } });
    console.log(join(work, archive));
}

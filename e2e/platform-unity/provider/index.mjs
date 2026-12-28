import { basename, resolve } from 'node:path';
import { buildUnity } from '../run.mjs';
import { defaultApp } from '../check.mjs';

export default function unity() {
    return {
        name: 'unity', contract: 13, root: import.meta.dirname,
        settings: { UNITY_APP: { help: 'Path to Unity 6.3 Unity.app', default: defaultApp } },
        outputs: {
            unity: {
                runsOn: ({ platform, arch, buildType }) => platform === 'macos' && arch === process.arch && buildType === 'release',
                product: { facts: () => ({}) },
                forms: { macos: ['upm'] },
                inputs: ({ project, settings }) => [
                    'run.mjs', 'check.mjs', 'Probe.cs', 'ProbeTests.cs', 'player', '../platform-abi/producers.mjs', '../platform-abi/host/probe.h',
                    '../platform-abi/producer.cpp', '../platform-abi/producer.rs', resolve(settings.UNITY_APP, 'Contents/Info.plist'),
                ].map(file => resolve(project.root, file)),
                build({ work, arch, settings }) {
                    const archive = buildUnity(work, settings.UNITY_APP);
                    return { [archive]: { name: basename(archive), arch, form: 'upm' } };
                },
            },
        },
    };
}

import { basename, resolve } from 'node:path';
import { buildUnreal } from '../run.mjs';

export default function unreal() {
    return {
        name: 'unreal', contract: 13, root: import.meta.dirname,
        outputs: {
            unreal: {
                runsOn: ({ platform, arch, buildType }) => platform === 'windows' && arch === 'x64' && buildType === 'release',
                product: { facts: () => ({}) },
                forms: { windows: ['unreal-plugin', 'unreal-test'] },
                inputs: ({ project }) => [
                    'CrossbindProbe', 'run.mjs', 'windows.sh', 'host.cpp', 'probe.def',
                    '../platform-abi/host/probe.h', '../platform-abi/producer.cpp', '../platform-abi/producer.rs',
                    '../../extensions/windows/image.json', '../../extensions/rust/src/toolchain-digests.json',
                ].map(file => resolve(project.root, file)),
                build({ work, arch }) {
                    const { archive, host } = buildUnreal(work, { checkHost: false });
                    return {
                        [archive]: { name: basename(archive), arch, form: 'unreal-plugin' },
                        [host]: { name: 'CrossbindProbeHost.exe', arch, form: 'unreal-test' },
                    };
                },
            },
        },
    };
}

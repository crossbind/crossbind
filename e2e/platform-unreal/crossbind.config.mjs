import { basename, resolve } from 'node:path';
import unreal from '@crossbind/extension-unreal';
import { buildUnreal } from './run.mjs';

// The fixture compiles its own DLLs before packaging and publishes a separate test host.
const probe = unreal();
const output = probe.outputs.unreal;
output.forms.windows.push('unreal-test');
output.inputs = ({ project }) => [
    'CrossbindProbe', 'crossbind.config.mjs', 'run.mjs', 'windows.sh', 'host.cpp', 'probe.def',
    '../platform-abi/host/probe.h', '../platform-abi/producer.cpp', '../platform-abi/producer.rs',
    '../../extensions/windows/image.json', '../../extensions/rust/src/toolchain-digests.json',
].map(file => resolve(project.root, file));
output.build = ({ work, arch }) => {
    const { archive, host } = buildUnreal(work, { checkHost: false });
    return {
        [archive]: { name: basename(archive), arch, form: 'unreal-plugin' },
        [host]: { name: 'CrossbindProbeHost.exe', arch, form: 'unreal-test' },
    };
};

export default {
    name: 'unreal-probe',
    platforms: ['windows'],
    arch: 'x64',
    output: 'unreal',
    extensions: [probe],
};

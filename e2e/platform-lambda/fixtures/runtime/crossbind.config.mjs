import fs from 'node:fs';
import { join } from 'node:path';
import cpp from '../../../../extensions/cpp/index.js';
import rust from '../../../../extensions/rust/index.js';
import { lambda, vercel } from '../../../../extensions/node-addon/functions/index.js';

const files = ['index.cjs', 'data/info.json', 'build/{arch}/probe.node'];
if (process.env.FUNCTION_PROBE_EXTRA === '1') files.push('data/extra.json');
const runtimePackages = { 'my-lib': files };
const functions = [lambda({ runtimePackages }), vercel({ runtimePackages })];

// Exercise the same assembly and packager cache without a Linux compiler on this host.
function fromProject(provider) {
    const output = provider.outputs[provider.name];
    const { runsOn, forms, product } = output;
    provider.outputs[provider.name] = {
        runsOn, forms, product,
        assemble(context) {
            const targets = context.targets.map(target => {
                const { arch, work } = target;
                const binary = context.project.name + '.linux-' + arch + '.node';
                const dir = join(import.meta.dirname, '../../project/dist', arch, '.vercel/output/functions/api/native.func');
                fs.mkdirSync(work, { recursive: true });
                fs.copyFileSync(join(dir, binary), join(work, binary));
                const data = { [join(context.project.root, 'prefix.txt')]: 'prefix.txt' };
                return { ...target, files: { [binary]: {} }, data, env: {} };
            });
            return output.assemble({ ...context, targets });
        },
    };
    return provider;
}

export default {
    name: 'function-probe',
    platforms: ['linux'],
    arch: ['arm64', 'x64'],
    output: ['lambda', 'vercel'],
    data: { 'prefix.txt': 'prefix.txt' },
    extensions: process.env.FUNCTION_PROBE_PREBUILT === '1' ? functions.map(fromProject) : [cpp(), rust(), ...functions],
};

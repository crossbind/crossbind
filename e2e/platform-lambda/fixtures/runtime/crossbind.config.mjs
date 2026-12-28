import cpp from '../../../../extensions/cpp/index.js';
import rust from '../../../../extensions/rust/index.js';
import lambda from '@crossbind/extension-lambda';
import vercel from '@crossbind/extension-vercel';

const files = ['index.cjs', 'data/info.json', 'build/{arch}/probe.node'];
if (process.env.FUNCTION_PROBE_EXTRA === '1') files.push('data/extra.json');
const prebuilt = process.env.FUNCTION_PROBE_PREBUILT === '1';
const options = { runtimePackages: { 'my-lib': files }, ...(prebuilt && { prebuilt: 'prebuilt/{arch}' }) };

export default {
    name: 'function-probe',
    platforms: ['linux'],
    arch: ['arm64', 'x64'],
    output: ['lambda', 'vercel'],
    ...(prebuilt ? {} : { data: { 'prefix.txt': 'prefix.txt' } }),
    extensions: [...(prebuilt ? [] : [cpp(), rust()]), lambda(options), vercel(options)],
};

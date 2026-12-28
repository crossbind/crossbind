import cpp from '../../../extensions/cpp/index.js';
import rust from '../../../extensions/rust/index.js';
import lambda from '@crossbind/extension-lambda';
import vercel from '@crossbind/extension-vercel';

export default {
    name: 'function-probe',
    platforms: ['linux'],
    arch: ['arm64', 'x64'],
    output: ['lambda', 'vercel'],
    data: { 'prefix.txt': 'prefix.txt' },
    extensions: [cpp(), rust(), lambda(), vercel()],
};

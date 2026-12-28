import { resolve } from 'node:path';
import defold from '@crossbind/extension-defold';

export default {
    platforms: ['macos'],
    arch: 'arm64',
    output: 'defold',
    extensions: [defold({
        root: resolve(import.meta.dirname, '../..'),
        name: 'crossbind',
        manifest: 'platform-defold/extension/ext.manifest',
        sources: ['platform-defold/extension/src/crossbind.cpp'],
        headers: ['platform-abi/host/probe.h'],
        library: 'probe',
        cpp: 'platform-abi/producer.cpp',
        rust: 'platform-abi/producer.rs',
    })],
};

import { resolve } from 'node:path';
import uxp from '@crossbind/extension-uxp';

export default {
    name: 'uxp-probe',
    platforms: ['macos'],
    arch: process.arch,
    output: 'uxp-node',
    extensions: [uxp({
        root: resolve(import.meta.dirname, '..'),
        manifest: 'platform-uxp/plugin/manifest.json',
        files: {
            'main.js': 'platform-uxp/plugin/main.js',
            'check.js': 'platform-uxp/plugin/check.js',
        },
        cpp: ['platform-uxp/addon.cpp', 'platform-uxp/cpp.cpp'],
        headers: [
            'platform-uxp/boundary.hpp', 'platform-uxp/cleanup.hpp',
            'platform-abi/host/probe.h', 'platform-abi/producer.cpp',
        ],
        rust: 'platform-abi/producer.rs',
    })],
};

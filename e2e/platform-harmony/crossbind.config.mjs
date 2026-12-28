import { dirname } from 'node:path';
import harmonyos from '@crossbind/extension-harmonyos';

const api = { bridge: 'platform-harmony/bridge.cpp', types: 'platform-harmony/probe.d.ts' };

export default {
    name: 'harmony-probe',
    platforms: ['harmonyos'],
    arch: 'arm64',
    output: 'harmonyos',
    extensions: [harmonyos({
        root: dirname(import.meta.dirname),
        name: 'entry',
        modules: {
            cppprobe: { ...api, cpp: ['platform-abi/producer.cpp'] },
            rustprobe: { ...api, rust: 'platform-abi/producer.rs' },
        },
        headers: ['platform-abi/host/probe.h'],
        ets: ['platform-harmony/Probe.ets'],
    })],
};

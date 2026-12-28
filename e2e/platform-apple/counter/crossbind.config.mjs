import watchos, { swiftui } from '@crossbind/extension-watchos';
import tvos from '@crossbind/extension-tvos';
import visionos from '@crossbind/extension-visionos';

export default {
    platforms: ['watchos', 'tvos', 'visionos'],
    arch: ['device', 'simulator'],
    output: 'swiftui',
    extensions: [
        watchos(), tvos(), visionos(),
        swiftui({
            root: import.meta.dirname,
            id: 'dev.crossbind.Counter',
            name: 'Counter',
            swift: ['Counter.swift'],
            cpp: 'counter.cpp',
            header: 'counter.h',
            headers: ['types/count.h'],
            rust: 'rust',
            resources: ['assets/title.txt'],
        }),
    ],
};

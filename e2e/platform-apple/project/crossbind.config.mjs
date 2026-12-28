import swiftUI from '../provider.mjs';

export default {
    platforms: ['watchos', 'tvos', 'visionos'],
    arch: ['device', 'simulator'],
    output: 'swiftui',
    extensions: swiftUI(import.meta.dirname, { cpp: '../probe.cpp', rust: '../rust' }),
};

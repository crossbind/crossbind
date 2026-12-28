import { dirname } from 'node:path';
import swiftUI from '../provider.mjs';

export default {
    platforms: ['watchos', 'tvos', 'visionos'],
    arch: ['device', 'simulator'],
    output: 'swiftui',
    extensions: swiftUI(dirname(import.meta.dirname), { cpp: 'probe.cpp', rust: 'rust' }),
};

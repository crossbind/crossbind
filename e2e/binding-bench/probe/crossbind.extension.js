export default function benchProbe() {
    const target = { sources: ['probe.cpp'] };
    const apple = { sources: ['probe.cpp', 'input.mm'], frameworks: ['QuartzCore'] };
    return {
        name: 'benchprobe', contract: 11, root: import.meta.dirname,
        fromApp: ({ platform }) => (['macos', 'ios', 'android', 'linux', 'windows'].includes(platform) ? {} : null),
        app: {
            macos: apple, linux: target, windows: { ...target, libraries: ['psapi'] },
            ios: {
                ...apple,
                ...(process.env.VITE_BENCH_CALLBACKS === 'draw-input' && process.env.VITE_BENCH_PROMOTION === '1'
                    ? { plist: { CADisableMinimumFrameDurationOnPhone: true } } : {}),
            },
            android: { ...target, java: 'android', class: 'dev.crossbind.benchprobe.BenchInput' },
        },
    };
}

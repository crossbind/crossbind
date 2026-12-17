export default function jobProbe() {
    const target = { sources: ['probe.cpp'] };
    return {
        name: 'jobprobe',
        root: import.meta.dirname,
        contract: 11,
        fromApp: ({ platform }) => (['macos', 'ios', 'android', 'linux', 'windows'].includes(platform) ? {} : null),
        app: {
            macos: target,
            windows: { ...target, libraries: ['psapi'] },
            linux: target,
            ios: {
                sources: ['probe.cpp', 'frames.mm'],
                frameworks: ['QuartzCore'],
                ...(['motion', 'lists'].includes(process.env.VITE_PROFILE_JOBS) && process.env.VITE_PROFILE_PROMOTION === '1'
                    ? { plist: { CADisableMinimumFrameDurationOnPhone: true } } : {}),
            },
            android: { ...target, java: 'android', class: 'dev.crossbind.extension.nativeui.ListProbe' },
        },
    };
}

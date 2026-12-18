// Test-only access to the installed native action on the fixture's own map button.
export default function accessibilityProbe() {
    return {
        name: 'a11yprobe',
        root: import.meta.dirname,
        contract: 11,
        fromApp: ({ platform }) => (['ios', 'android', 'macos', 'linux', 'windows'].includes(platform) ? {} : null),
        app: {
            windows: { sources: ['windows.cpp'], libraries: ['imm32'] },
            linux: { sources: ['linux.cpp'] },
            macos: { sources: ['desktop.mm'] },
            ios: { sources: ['probe.mm'] },
            android: {
                sources: ['probe.cpp'], java: 'android', class: 'dev.crossbind.a11yprobe.Probe',
            },
        },
    };
}

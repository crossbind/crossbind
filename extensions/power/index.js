export default function power() {
    return {
        name: 'power',
        contract: 13,
        root: import.meta.dirname,
        gives: {
            'app:part': {
                macos: { sources: ['native/power.cpp', 'native/darwin.mm'] },
                linux: { sources: ['native/power.cpp', 'native/linux.cpp'] },
                windows: { sources: ['native/power.cpp', 'native/windows.cpp'], libraries: ['comctl32'] },
            },
        },
    };
}

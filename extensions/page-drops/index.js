export default function pageDrops() {
    return {
        name: 'page-drops',
        contract: 13,
        root: import.meta.dirname,
        gives: {
            'app:part': {
                macos: { sources: ['native/drops.cpp'] },
                linux: { sources: ['native/drops.cpp'] },
                windows: { sources: ['native/drops.cpp'] },
            },
        },
    };
}

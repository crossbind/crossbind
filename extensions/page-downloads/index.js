export default function pageDownloads() {
    return {
        name: 'page-downloads',
        contract: 13,
        root: import.meta.dirname,
        gives: {
            'app:part': {
                macos: { sources: ['native/downloads.cpp'] },
                ios: { sources: ['native/downloads.cpp'] },
                linux: { sources: ['native/downloads.cpp'] },
                windows: { sources: ['native/downloads.cpp'] },
                android: { sources: ['native/downloads.cpp'] },
            },
        },
    };
}

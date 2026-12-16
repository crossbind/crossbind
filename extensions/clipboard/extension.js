// Keep the page's named exports at the root until the app and examples use /page.
export * from './index.js';

// The clipboard extension as an app's crossbind.config.js lists it: extensions: [clipboard()].
export default function clipboard() {
    return {
        name: 'clipboard',
        contract: 13,
        root: import.meta.dirname,
        gives: {
            'app:part': {
                sources: ['native/clipboard.cpp'],
                macos: { sources: ['native/darwin.mm'] },
                ios: { sources: ['native/ios.mm'] },
                linux: { sources: ['native/linux.cpp'] },
                windows: { sources: ['native/windows.cpp'] },
                android: { sources: ['native/android.cpp'], java: 'native/android', class: 'dev.crossbind.extension.clipboard.ClipboardExtension' },
            },
        },
    };
}

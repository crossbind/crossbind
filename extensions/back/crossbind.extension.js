export default function back() {
    return {
        name: 'back',
        contract: 11,
        root: import.meta.dirname,
        app: {
            android: { sources: ['native/android.cpp'], java: 'native/android', class: 'dev.crossbind.extension.back.BackExtension' },
        },
    };
}

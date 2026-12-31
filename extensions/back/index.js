export default function back() {
    return {
        name: 'back',
        contract: 15,
        root: import.meta.dirname,
        gives: {
            'app:part': {
                android: { sources: ['native/android.cpp'], java: 'native/android', class: 'dev.crossbind.extension.back.BackExtension' },
            },
        },
    };
}

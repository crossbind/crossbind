// The extension as an app's crossbind.config.js lists it: extensions: [starter()].
export default function starter() {
    return {
        name: 'starter',
        contract: 13,
        root: import.meta.dirname,
        gives: {
            'app:part': {
                sources: ['native/starter.cpp'],
            },
        },
    };
}

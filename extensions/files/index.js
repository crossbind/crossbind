export default function files() {
    return {
        name: 'files',
        contract: 13,
        root: import.meta.dirname,
        gives: {
            'app:part': {
                sources: ['native/files.cpp'],
            },
        },
    };
}

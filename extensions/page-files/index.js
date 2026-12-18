export default function pageFiles() {
    return {
        name: 'page-files',
        contract: 13,
        root: import.meta.dirname,
        gives: {
            'app:part': {
                macos: { sources: ['native/darwin.mm'] },
                android: { java: 'native/android', class: 'dev.crossbind.extension.pagefiles.PageFilesExtension' },
            },
        },
    };
}

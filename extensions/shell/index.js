// What shell({ openPath }) can let the page's shell.openPath open: the app's folders as app.paths() names them, and what
// a dialog picked during this run.
const OPEN_PATH_PLACES = ['data', 'cache', 'logs', 'picked'];

// Where the page's shell.openPath opens a file: nowhere unless openPath lists it, as opening a program runs it.
function checkedOpenPath(options) {
    if (options === null || typeof options !== 'object' || Array.isArray(options)) {
        throw new Error(`crossbind: shell() takes an object, as shell({ openPath: ['logs', 'picked'] }) does, not ${JSON.stringify(options)}.`);
    }
    const unknown = Object.keys(options).filter((key) => key !== 'openPath');
    if (unknown.length > 0) throw new Error(`crossbind: shell() takes openPath; ${unknown.join(', ')} is none of it.`);
    const places = options.openPath ?? [];
    if (!Array.isArray(places)) {
        throw new Error(`crossbind: shell's openPath ${JSON.stringify(places)} is no list of ${OPEN_PATH_PLACES.join(', ')}, as ['logs', 'picked'] is.`);
    }
    const outside = places.filter((place) => !OPEN_PATH_PLACES.includes(place));
    if (outside.length > 0) {
        throw new Error(`crossbind: shell's openPath takes ${OPEN_PATH_PLACES.join(', ')}; ${outside.map((place) => JSON.stringify(place)).join(', ')} is none of them.`);
    }
    return [...places];
}

// The shell, as the host has it, or as an app's crossbind.config.js lists it to let the page's shell.openPath open
// files: extensions: [shell({ openPath: ['logs', 'picked'] })].
export default function shell(options = {}) {
    return {
        name: 'shell',
        contract: 13,
        root: import.meta.dirname,
        gives: {
            'app:part': {
                options: { openPath: checkedOpenPath(options) },
                sources: ['native/shell.cpp'],
                macos: { sources: ['native/darwin.mm'] },
                ios: { sources: ['native/ios.mm'] },
                linux: { sources: ['native/linux.cpp'] },
                windows: { sources: ['native/windows.cpp'], libraries: ['shell32', 'ole32'] },
                android: { sources: ['native/android.cpp'] },
            },
        },
    };
}

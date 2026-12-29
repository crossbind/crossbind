import prohibitedPermissions from './permissions.js';

// The size Meta recommends for an app's window, and the sizes its user can give it, in dp.
const DEFAULT_WINDOW = { width: 1024, height: 640 };
const SIZES = {
    width: [320, 1600, 'wide'], height: [500, 960, 'high'], minWidth: [320, 1600, 'wide'], minHeight: [500, 960, 'high'],
};

const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);

function checkedWindow(window) {
    const takes = 'crossbind: quest({ window }) takes width, height, minWidth and minHeight';
    if (!isObject(window)) throw new Error(`${takes}.`);
    for (const [key, size] of Object.entries(window)) {
        if (!Object.hasOwn(SIZES, key)) throw new Error(`${takes}; ${key} is none of them.`);
        const [least, most, side] = SIZES[key];
        if (!Number.isInteger(size) || size < least || size > most) {
            throw new Error(`crossbind: quest({ window: { ${key} } }) ${JSON.stringify(size)} is no size a headset gives a window, which is ${least} to ${most} ${side}.`);
        }
    }
    return { ...DEFAULT_WINDOW, ...window };
}

// An Android app in a window on Meta's headsets: extensions: [app(), quest()].
export default function quest(options = {}) {
    if (!isObject(options)) throw new Error('crossbind: quest() takes { window, hybrid }.');
    const unknown = Object.keys(options).find((key) => key !== 'window' && key !== 'hybrid');
    if (unknown) throw new Error(`crossbind: quest() takes { window, hybrid }; ${unknown} is none of its options.`);
    if (Object.hasOwn(options, 'hybrid') && typeof options.hybrid !== 'boolean') throw new Error('crossbind: quest() expects a boolean for hybrid.');
    const window = checkedWindow(options.window ?? {});
    if (Object.hasOwn(options, 'hybrid') && options.hybrid === true) window.hybrid = true;
    return {
        name: 'quest',
        contract: window.hybrid ? 14 : 13,
        root: import.meta.dirname,
        gives: {
            'app:part': {
                android: { manifest: 'AndroidManifest.xml', window, prohibitedPermissions },
            },
        },
    };
}

// The origins whose pages load in the app beside its own, as pageNavigation({ load }) lists them: http and https ones
// alone, each as a URL's origin is, as 'https://login.example.com'.
function checkedNavigation(navigation) {
    if (navigation === null || typeof navigation !== 'object' || Array.isArray(navigation)) {
        throw new Error(`crossbind: pageNavigation() takes an object, as pageNavigation({ load: ['https://login.example.com'] }) does, not ${JSON.stringify(navigation)}.`);
    }
    const unknown = Object.keys(navigation).filter((key) => key !== 'load');
    if (unknown.length > 0) throw new Error(`crossbind: pageNavigation() takes load alone; ${unknown.join(', ')} is none of it.`);
    const load = navigation.load ?? [];
    if (!Array.isArray(load)) throw new Error(`crossbind: pageNavigation's load ${JSON.stringify(load)} is no list of origins, as ['https://login.example.com'] is.`);
    for (const origin of load) {
        const url = typeof origin === 'string' && URL.canParse(origin) ? new URL(origin) : null;
        if (!url || !['http:', 'https:'].includes(url.protocol) || url.origin !== origin) {
            throw new Error(`crossbind: pageNavigation's load holds ${JSON.stringify(origin)}, which is no http or https origin, as 'https://login.example.com' is, with no path, no default port and its host in lower case.`);
        }
    }
    return { load: [...load] };
}

// The page's navigation, as the host has it, or as an app's crossbind.config.js lists it to load other origins' pages in
// the app: extensions: [pageNavigation({ load: ['https://login.example.com'] })].
export default function pageNavigation(options = {}) {
    return {
        name: 'page-navigation',
        contract: 11,
        root: import.meta.dirname,
        holds: ['page-authentication', 'page-navigation'],
        fromApp: () => checkedNavigation(options),
        app: {
            macos: { sources: ['native/navigation.cpp'] },
            ios: { sources: ['native/navigation.cpp'] },
            linux: { sources: ['native/navigation.cpp'] },
            windows: { sources: ['native/navigation.cpp'] },
            android: { sources: ['native/navigation.cpp'] },
        },
    };
}

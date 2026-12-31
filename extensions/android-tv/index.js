import { device, prepareDevice } from '@crossbind/extension-app/src/devices/index.js';

export function prepare() {
    prepareDevice('tv');
}

// Beside app(), the app's own package for TVs. With id and cpp instead, a TV app of the project's own Android sources.
export default function androidTV(options) {
    if (!Object.hasOwn(options ?? {}, 'banner')) return device('tv', options, import.meta.dirname);
    const { banner } = options;
    if (typeof banner !== 'string' || !banner || Object.keys(options).length > 1) {
        throw new Error("crossbind: beside app(), androidTV() takes the banner a TV shows the app by, a PNG of 320 × 180, as androidTV({ banner: 'banner.png' }).");
    }
    return { name: 'android-tv', contract: 15, root: import.meta.dirname, options, gives: { 'app:part': { android: { tv: { banner } } } } };
}

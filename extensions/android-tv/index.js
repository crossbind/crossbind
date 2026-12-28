import { device, prepareDevice } from '@crossbind/extension-app/src/devices/index.js';

export function prepare() {
    prepareDevice('tv');
}

export default function androidTV(options) {
    return device('tv', options, import.meta.dirname);
}

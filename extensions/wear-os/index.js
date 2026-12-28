import { device, prepareDevice } from '@crossbind/extension-app/src/devices/index.js';

export function prepare() {
    prepareDevice('wear');
}

export default function wearOS(options) {
    return device('wear', options, import.meta.dirname);
}

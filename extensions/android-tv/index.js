import { device } from '@crossbind/extension-app/src/devices/index.js';

export default function androidTV(options = {}) {
    return device('tv', options, import.meta.dirname);
}

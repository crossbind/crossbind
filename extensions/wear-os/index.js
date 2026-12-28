import { device } from '@crossbind/extension-app/src/devices/index.js';

export default function wearOS(options = {}) {
    return device('wear', options, import.meta.dirname);
}

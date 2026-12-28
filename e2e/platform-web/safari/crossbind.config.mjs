import { safariExtension } from './extension.mjs';

export const name = 'CrossbindProbe';
export const id = 'dev.crossbind.safariprobe';
const safari = safariExtension({
    root: import.meta.dirname, name, id, icon: '../../desktop-app/icon.png',
});

export default { extensions: [safari], output: 'safari', platforms: ['wasm'] };

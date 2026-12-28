import { safari } from '@crossbind/extension-web-extension';
import { demoOptions } from '../chrome/extension.mjs';

export const name = 'CrossbindProbe';
export const id = 'dev.crossbind.safariprobe';
const extension = safari({
    ...demoOptions({ root: import.meta.dirname, bindings: false }),
    name, id, icon: '../../desktop-app/icon.png',
});

export default { extensions: [extension], output: 'safari', platforms: ['wasm'] };

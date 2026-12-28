import { resolve } from 'node:path';
import { quickjsSource as unpack } from '../../extensions/quickjs/src/source.mjs';
export { sources, version } from '../../extensions/quickjs/src/source.mjs';

// Apple and QuickJS share this checkout's verified archive.
const cache = resolve(import.meta.dirname, '../../.chatgpt/validation/quickjs');

export function quickjsSource(extractTo) {
    return unpack(extractTo, cache);
}

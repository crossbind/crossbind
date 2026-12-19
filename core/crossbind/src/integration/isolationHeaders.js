import { glue } from './page.js';

// A multithreaded wasm needs SharedArrayBuffer, which only a cross-origin isolated page has.
export const ISOLATION_HEADERS = Object.freeze(glue ? {} : {
    'Cross-Origin-Opener-Policy': 'same-origin',
    'Cross-Origin-Embedder-Policy': 'require-corp',
});

import preact from '@preact/preset-vite';
import { defineConfig } from 'vite';

// The panel's client, which the Worker serves (worker/panel.js). The landing's parts import React's names, which
// preset-vite resolves to preact/compat, one copy of it: this package's. Nothing is inlined, as the page's policy
// allows files of this origin alone.
export default defineConfig({
    root: import.meta.dirname,
    plugins: [preact()],
    resolve: { dedupe: ['preact'] },
    build: { manifest: 'manifest.json', outDir: '../.build/panel', emptyOutDir: true, assetsInlineLimit: 0, modulePreload: { polyfill: false } },
});

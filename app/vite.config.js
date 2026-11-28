import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import preact from '@preact/preset-vite';
import crossbind from 'crossbind';
import { defineConfig } from 'vite';
import { sandboxPage } from '../tooling/learn/vite.js';
import { samplesProblem } from './scripts/samples.mjs';

const versionOf = (file) => JSON.parse(readFileSync(file, 'utf8')).version;

// The samples the page runs must be in it, built from their sources as they are now (scripts/samples.mjs).
function samples() {
    return {
        name: 'crossbind-app-samples',
        configResolved() {
            const problem = samplesProblem();
            if (problem) throw new Error(`crossbind app: ${problem}`);
        },
    };
}

// Preact through preset-vite, as the site has it: the page and @crossbind/learn import React's names, which resolve to
// preact/compat. A build for the app's own run (CROSSBIND_APP_E2E=1) carries the scripted flow of e2e/flow.js.
export default defineConfig({
    plugins: [preact(), crossbind(), sandboxPage(), samples()],
    resolve: { dedupe: ['preact'] },
    define: {
        __APP_VERSION__: JSON.stringify(versionOf(new URL('./package.json', import.meta.url))),
        __CROSSBIND_VERSION__: JSON.stringify(versionOf(createRequire(import.meta.url).resolve('crossbind/package.json'))),
        __APP_E2E__: JSON.stringify(process.env.CROSSBIND_APP_E2E === '1'),
    },
});

import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import preact from '@preact/preset-vite';
import crossbind from 'crossbind';
import { defineConfig } from 'vite';
import { sandboxPage } from '../tooling/learn/vite.js';
import { HAS_GODOT, HAS_PROJECTS } from './projects-switch.mjs';
import { sampleLicenses, samplesProblem, withSampleLicenses } from './scripts/samples.mjs';

const versionOf = (file) => JSON.parse(readFileSync(file, 'utf8')).version;
// What crossbind/licenses reads beside the page.
const LICENSE_LIST = 'crossbind-licenses.json';
const android = process.env.CROSSBIND_PLATFORM === 'android';
const testing = process.env.CROSSBIND_APP_E2E === '1';

// The samples the page runs must be in it, built from their sources as they are now (scripts/samples.mjs), and Settings'
// Licenses lists what their modules carry with the page's and the host's, which crossbind's plugin writes before this.
function samples() {
    return {
        name: 'crossbind-app-samples',
        configResolved() {
            const problem = samplesProblem();
            if (problem) throw new Error(`crossbind app: ${problem}`);
        },
        generateBundle(options, bundle) {
            const list = bundle[LICENSE_LIST];
            if (!list) throw new Error(`crossbind app: the build wrote no ${LICENSE_LIST}, which the samples' licenses join`);
            list.source = JSON.stringify(withSampleLicenses(JSON.parse(Buffer.from(list.source).toString('utf8')), sampleLicenses()));
        },
    };
}

// Preact through preset-vite, as the site has it: the page and @crossbind/learn import React's names, which resolve to
// preact/compat. A build for the app's own run (CROSSBIND_APP_E2E=1) carries the scripted flow of e2e/flow.js, and a
// page without Projects knows it at its first paint.
export default defineConfig({
    plugins: [preact(), crossbind(), sandboxPage(), samples()],
    resolve: { dedupe: ['preact'] },
    define: {
        __APP_VERSION__: JSON.stringify(versionOf(new URL('./package.json', import.meta.url))),
        __CROSSBIND_VERSION__: JSON.stringify(versionOf(createRequire(import.meta.url).resolve('crossbind/package.json'))),
        __APP_E2E__: JSON.stringify(testing),
        __APP_XR__: JSON.stringify(android),
        __APP_HYBRID_E2E__: JSON.stringify(android && testing && process.env.CROSSBIND_APP_HYBRID_E2E === '1'),
        __APP_PROJECTS__: JSON.stringify(HAS_PROJECTS),
        __APP_GODOT__: JSON.stringify(android && HAS_GODOT),
    },
});

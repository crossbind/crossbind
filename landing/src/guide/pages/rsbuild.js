import { installCommand } from '../../data.js';

export default {
    slug: 'rsbuild',
    title: 'Rsbuild',
    description: 'Add crossbind to an Rsbuild project: crossbind() in Rsbuild\'s plugins, built on its Rspack, with the dev and preview servers\' headers.',
    lede: '`crossbind()` in Rsbuild\'s plugins builds the page on Rsbuild\'s Rspack, in each web environment, and gives Rsbuild\'s dev and preview servers what the page needs. It takes Rsbuild 2, with any of its framework plugins.',
    blocks: [
        { type: 'h2', id: 'setup', text: 'Set up' },
        { type: 'code', file: 'shell', code: installCommand('crossbind') },
        {
            type: 'code',
            file: 'rsbuild.config.mjs',
            code: `import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import crossbind from 'crossbind';

export default defineConfig({
    plugins: [pluginReact(), crossbind()],
});`,
        },
        {
            type: 'p',
            text: 'It goes in Rsbuild\'s own `plugins`, not in `tools.rspack`. Rspack without Rsbuild takes it as Webpack does: see [Webpack and Rspack](/guide/webpack-rspack/). The rest of the project is the same for every bundler: [Browser](/guide/browser/#setup).',
        },
        {
            type: 'code',
            file: 'shell',
            code: `npx rsbuild dev
npx rsbuild build
npx rsbuild preview`,
        },

        { type: 'h2', id: 'adds', text: 'What crossbind() adds' },
        {
            type: 'ul',
            items: [
                'Header and `.rs` imports become modules in every web environment.',
                '`rsbuild build` puts `crossbind.js` and `crossbind.wasm` beside the build.',
                '`rsbuild dev` serves the glue, links it again and reloads the page after a C++ change, and sends the isolation headers; `rsbuild preview` sends them too. In production the host sends them: [Threads and workers](/guide/threads/#coop-coep).',
            ],
        },

        { type: 'h2', id: 'check', text: 'Check it' },
        {
            type: 'ul',
            items: [
                '`npx rsbuild dev`: the page\'s C++ call returns, with no 404 for `/crossbind.js` or `/crossbind.wasm`.',
                '`npx rsbuild build`: `dist/` holds `crossbind.js` and `crossbind.wasm`.',
                '`npx rsbuild preview`: the same page works from the build.',
            ],
        },

        { type: 'h2', id: 'pitfalls', text: 'Pitfalls' },
        {
            type: 'ul',
            items: [
                '**The plugin among Rspack\'s tools.** In `tools.rspack.plugins` it builds, as Webpack\'s integration, but Rsbuild\'s servers get neither the glue\'s middleware nor the headers: put it in `plugins`.',
                '**A server environment.** crossbind adds its part to web environments only: the C++ runs in the browser.',
            ],
        },
    ],
};

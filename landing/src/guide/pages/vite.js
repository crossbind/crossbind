import { installCommand } from '../../data.js';

export default {
    slug: 'vite',
    title: 'Vite',
    description: 'Add crossbind to a Vite project: crossbind() beside your framework\'s plugin, a dev server that rebuilds the wasm, and a build that ships it.',
    lede: '`crossbind()` in Vite\'s plugins turns each header and `.rs` file you import into a module. `vite` rebuilds the wasm when a native file changes and reloads the page, and `vite build` puts it beside your bundle. React, Vue, Svelte, Solid and Preact need nothing beyond their own plugin.',
    blocks: [
        { type: 'h2', id: 'setup', text: 'Set up' },
        { type: 'code', file: 'shell', code: installCommand('crossbind') },
        { type: 'p', text: 'Add `crossbind()` to the plugins, beside your framework\'s:' },
        {
            type: 'code',
            file: 'vite.config.js',
            code: `import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import crossbind from 'crossbind';

export default defineConfig({
    plugins: [vue(), crossbind()],
});`,
        },
        {
            type: 'p',
            text: 'The rest of the project, its `crossbind.config.js`, the C++ in `src/native` and the header a page imports, is the same for every bundler: see [Browser](/guide/browser/#setup).',
        },

        { type: 'h2', id: 'develop', text: 'Develop and build' },
        {
            type: 'code',
            file: 'shell',
            code: `npx vite              # the dev server
npx vite build        # the production build, into dist/
npx vite preview      # serves the build`,
        },
        { type: 'p', text: 'The plugin:' },
        {
            type: 'ul',
            items: [
                'sends `Cross-Origin-Opener-Policy` and `Cross-Origin-Embedder-Policy` from the dev server and from `vite preview`, so a multithreaded build runs with no server config of yours;',
                'watches the native sources, `paths.native` (`src/native` unless set): saving a `.cpp`, `.h` or `.rs` file there rebuilds the wasm and reloads the page;',
                'serves `/crossbind.js`, `/crossbind.wasm` and `/crossbind.data.txt` from the newest build;',
                'loads them from Vite\'s `base`, so a build with `--base /app/` runs from `/app/`.',
            ],
        },
        {
            type: 'p',
            text: '`crossbind app dev` and `crossbind app build` run Vite as well, to make an app of the page: see [Apps](/guide/apps/).',
        },

        { type: 'h2', id: 'production', text: 'Threads in production' },
        {
            type: 'p',
            text: 'The plugin sends the isolation headers from the dev server and `vite preview` alone. A multithreaded build (`target.runtime: \'mt\'`) runs in `vite preview` and fails on a host that does not send them, with nothing in the build\'s output to warn you: set them on the host, as [Threads and workers](/guide/threads/#coop-coep) shows for each. A single-threaded build needs none.',
        },

        { type: 'h2', id: 'check', text: 'Check it' },
        {
            type: 'ul',
            items: [
                '`npx vite` starts, and the Network tab shows no 404 for `/crossbind.js`, `/crossbind.wasm` or `/crossbind.data.txt`.',
                'A call into the C++ returns, after `await initNative()`.',
                '`npx vite build` writes `dist/` with the bundle, `crossbind.js` and `crossbind.wasm`.',
                '`npx vite preview` serves the build, and a multithreaded page has `crossOriginIsolated === true` in the console.',
            ],
        },

        { type: 'h2', id: 'pitfalls', text: 'Pitfalls' },
        {
            type: 'ul',
            items: [
                '**Isolation headers of your own.** The plugin already sends them in development and preview: another layer only confuses the next reader of the config.',
                '**crossbind\'s paths in the Vite config.** The plugin reads them from `crossbind.config.js`: change them there.',
                '**Another runtime than you meant.** Threads do not run unless `crossbind.config.js` sets `target.runtime: \'mt\'`.',
                '**A build error while the page still loads.** The dev server shows the failure in its overlay, and the page runs the last build that worked: `npx vite build` once shows the error in full.',
                '**No rebuild after a C++ edit.** The dev server watches `paths.native`: if the sources moved out of `src/native`, point it at them.',
            ],
        },
        {
            type: 'p',
            text: 'Complete projects: [web-vue-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-vue-vite), [web-react-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-react-vite) and [web-svelte-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-svelte-vite).',
        },
    ],
};

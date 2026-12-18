import { installCommand } from '../../data.js';

export default {
    slug: 'webpack-rspack',
    title: 'Webpack and Rspack',
    description: 'Add crossbind to a Webpack or Rspack project: crossbind() in the plugins, with the loader\'s rule and the dev server\'s headers and middleware.',
    lede: 'Webpack and Rspack take the same `crossbind()` in their plugins: each calls a plugin\'s `apply(compiler)` first, and crossbind\'s webpack integration answers either. It makes headers and `.rs` files modules, serves the compiled module from the dev server with the isolation headers, and writes it beside the build.',
    blocks: [
        { type: 'p', text: 'If both webpack and Rspack have configs, set `page` to the desired tool. Include the Rspack config when selecting `rspack`.' },
        { type: 'h2', id: 'setup', text: 'Set up' },
        { type: 'code', file: 'shell', code: installCommand('crossbind') },
        { type: 'p', text: 'Add `crossbind()` to the plugins. In Rspack:' },
        {
            type: 'code',
            file: 'rspack.config.mjs',
            code: `import { defineConfig } from '@rspack/cli';
import crossbind from 'crossbind';

export default defineConfig({
    entry: { main: './src/main.jsx' },
    module: {
        rules: [
            // your own rules
        ],
    },
    plugins: [crossbind()],
});`,
        },
        { type: 'p', text: 'In Webpack, the same:' },
        {
            type: 'code',
            file: 'webpack.config.js',
            code: `const crossbind = require('crossbind');

module.exports = {
    // the rest of your config
    plugins: [crossbind()],
};`,
        },
        {
            type: 'p',
            text: 'The rest of the project, its `crossbind.config.js`, the C++ in `src/native` and the header a page imports, is the same for every bundler: see [Browser](/guide/browser/#setup).',
        },
        {
            type: 'code',
            file: 'shell',
            code: `npx rspack serve      # or: npx webpack serve
npx rspack build      # or: npx webpack build`,
        },

        { type: 'h2', id: 'adds', text: 'What crossbind() adds' },
        { type: 'p', text: 'As the compiler applies it, `crossbind()` adds:' },
        {
            type: 'ul',
            items: [
                'the rule whose loader makes headers and `.rs` files modules, and resolves `cargo:` crate imports, `conan:` header imports and bare Rust package imports;',
                'the dev server\'s isolation headers and, in front of your own middleware, the one that links and serves `/crossbind.js`, `/crossbind.wasm` and `/crossbind.data.txt`, reloading the page after a change under `nativeDir`.',
            ],
        },
        {
            type: 'p',
            text: 'The runtime loads from `output.publicPath` as webpack resolves it, `auto` included, so an app served from `/app/` finds it there. A production build writes `crossbind.js`, `crossbind.wasm` and, with [data files](/guide/data-files/), `crossbind.data.txt` beside webpack\'s output.',
        },

        { type: 'h2', id: 'dev-server', text: 'Your own devServer' },
        {
            type: 'p',
            text: 'A `devServer` block of your own stays as it is: crossbind adds its headers to yours, and puts its middleware in front of those your `setupMiddlewares` gives.',
        },
        {
            type: 'code',
            file: 'rspack.config.mjs',
            code: `export default defineConfig({
    plugins: [crossbind()],
    devServer: {
        port: 4000,
        headers: { 'X-Custom': 'value' },
    },
});`,
        },
        {
            type: 'p',
            text: 'A header of yours named `Cross-Origin-Opener-Policy` or `Cross-Origin-Embedder-Policy` takes the place of crossbind\'s, and a multithreaded build needs them to be `same-origin` and `require-corp`. In production the host sends them: [Threads and workers](/guide/threads/#coop-coep).',
        },

        { type: 'h2', id: 'check', text: 'Check it' },
        {
            type: 'ul',
            items: [
                'The dev server starts, and the page loads with no 404 for `/crossbind.js` or `/crossbind.wasm`.',
                'Saving a `.cpp` or `.h` file under `src/native` rebuilds and reloads the page.',
                'The production build writes `dist/` with `crossbind.js` and `crossbind.wasm`, and `crossbind.data.txt` when data files are preloaded.',
                'A call into the C++ returns after `await initNative()`, and a multithreaded page has `crossOriginIsolated === true`.',
            ],
        },

        { type: 'h2', id: 'pitfalls', text: 'Pitfalls' },
        {
            type: 'ul',
            items: [
                '**A rule of your own for headers.** `crossbind()` adds the rule for `.h` files; another would hand them to Babel or SWC, which cannot parse C.',
                '**Other isolation headers.** Values other than `same-origin` and `require-corp` in `devServer.headers` stop a multithreaded build.',
                '**Next.js.** Its config takes `crossbind(nextConfig)` around it, not a plugin: see [Next.js](/guide/nextjs/).',
            ],
        },
        {
            type: 'p',
            text: 'A complete project: [web-react-rspack](https://github.com/crossbind/crossbind/tree/main/examples/web-react-rspack).',
        },
    ],
};

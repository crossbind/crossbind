import { installCommand } from '../../data.js';

export default {
    slug: 'esbuild-bun',
    title: 'esbuild and Bun',
    description: 'Add crossbind to a build script of esbuild\'s JS API or of Bun.build: crossbind() in the plugins, and the glue written beside the output.',
    lede: 'esbuild\'s JS API and `Bun.build` take `crossbind()` in their plugins. Header and `.rs` imports become modules, a `cargo:` import or a dependency\'s header resolves to its file, and each build writes `crossbind.js` and `crossbind.wasm` beside its output.',
    blocks: [
        { type: 'h2', id: 'setup', text: 'Set up' },
        { type: 'code', file: 'shell', code: installCommand('crossbind') },
        {
            type: 'p',
            text: 'esbuild 0.17 or later takes it through its JS API (`esbuild.build`, `esbuild.context`), with `bundle: true`; its command line alone takes no plugins:',
        },
        {
            type: 'code',
            file: 'build.mjs',
            code: `import * as esbuild from 'esbuild';
import crossbind from 'crossbind';

await esbuild.build({
    entryPoints: ['src/main.js'],
    bundle: true,
    format: 'esm',
    outdir: 'dist',
    plugins: [crossbind()],
});`,
        },
        { type: 'p', text: 'Bun 1.2.22 or later, through `Bun.build`:' },
        {
            type: 'code',
            file: 'build.mjs',
            code: `import crossbind from 'crossbind';

const result = await Bun.build({ entrypoints: ['./src/main.js'], outdir: './dist', plugins: [crossbind()] });
if (!result.success) process.exit(1);`,
        },
        {
            type: 'p',
            text: 'The page loads the glue from the build\'s `publicPath`, or from the site root: set `publicPath` when `outdir` is served from a subfolder. The rest of the project is the same for every bundler: [Browser](/guide/browser/#setup).',
        },

        { type: 'h2', id: 'app', text: 'As an app\'s page' },
        {
            type: 'p',
            text: 'No config file shows crossbind which script builds the page, so `crossbind.config.js` names it, as `app({ build: [\'node\', \'build.mjs\'] })` or `[\'bun\', \'build.bun.mjs\']` ([Apps](/guide/apps/)). The script runs with the app\'s platform in `CROSSBIND_APP_PLATFORM`, and `crossbind()` builds the app\'s host and puts the page into the app once the build has written it, beside the build\'s `outdir`. `crossbind app dev` runs the script anew at each edit and serves the page itself: [The tool](/reference/cli/app/#tool).',
        },

        { type: 'h2', id: 'threads', text: 'Threads' },
        {
            type: 'p',
            text: 'esbuild\'s `serve` sends no headers of yours, so a multithreaded page needs another server in development, any static server that sends the two, as `serve` with a `serve.json`, and the host\'s headers in production: [Threads and workers](/guide/threads/#coop-coep).',
        },

        { type: 'h2', id: 'check', text: 'Check it' },
        {
            type: 'ul',
            items: [
                'The build exits 0, and `dist/` holds the bundle, `crossbind.js` and `crossbind.wasm`.',
                'Served with the page\'s `index.html`, the C++ call returns.',
            ],
        },

        { type: 'h2', id: 'pitfalls', text: 'Pitfalls' },
        {
            type: 'ul',
            items: [
                '**No bundling.** With `bundle: false`, esbuild leaves the header import as it is, and the browser cannot load a header.',
                '**Bun before 1.2.22.** The plugin links in `onEnd`, which Bun added in 1.2.22: an older Bun stops the build.',
                '**Watch mode.** `context.watch()` builds again and relinks after a C++ edit; reload the page for the new wasm.',
            ],
        },
    ],
};

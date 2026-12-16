import { installCommand } from '../../data.js';

export default {
    slug: 'rollup',
    title: 'Rollup',
    description: 'Build a library or a tool with Rollup or Rolldown and crossbind(): headers as modules, a watch of the native sources, and the glue beside the bundle.',
    lede: 'For a library or a tool you bundle with Rollup or Rolldown directly. An app wants [Vite](/guide/vite/) instead, which runs Rollup\'s plugin hooks, crossbind\'s among them, with a dev server and the isolation headers.',
    blocks: [
        { type: 'h2', id: 'setup', text: 'Set up' },
        { type: 'code', file: 'shell', code: installCommand('crossbind') },
        {
            type: 'code',
            file: 'rollup.config.mjs',
            code: `import crossbind from 'crossbind';

export default {
    input: 'src/index.js',
    output: { file: 'dist/index.js', format: 'esm' },
    plugins: [crossbind()],
};`,
        },
        {
            type: 'p',
            text: 'Rolldown takes the same `crossbind()` in `rolldown.config.js`. It resolves packages itself, so it needs no node-resolve plugin.',
        },
        {
            type: 'code',
            file: 'shell',
            code: `npx rollup -c         # build
npx rollup -c -w      # build again as the sources change
npx rolldown -c       # the same with Rolldown`,
        },

        { type: 'h2', id: 'hooks', text: 'What the plugin does' },
        {
            type: 'entries',
            items: [
                {
                    name: '`resolveId`',
                    text: 'Leaves `/crossbind.js`, the glue, out of the bundle, which loads it as it runs, and resolves `cargo:` imports and dependencies\' headers to their files.',
                },
                {
                    name: '`transform`',
                    text: 'Turns each header and `.rs` file into the JavaScript of its bindings.',
                },
                {
                    name: '`buildStart`',
                    text: 'Builds the dependencies, and adds the native sources, `nativeDir`, to Rollup\'s watch.',
                },
                {
                    name: '`generateBundle`',
                    text: 'Links the wasm, and emits `crossbind.js`, `crossbind.wasm` and `crossbind.data.txt` as assets of the bundle.',
                },
            ],
        },
        {
            type: 'p',
            text: 'Plain Rollup has no base path, so the bundle loads them from the site root. It has no dev server either: `rollup -c -w` builds the wasm again when a native file changes, and nothing reloads a page.',
        },

        { type: 'h2', id: 'app', text: 'As an app\'s page' },
        {
            type: 'p',
            text: 'For an [app](/guide/apps/), `crossbind build` runs `rollup -c` or `rolldown -c`. Include a Rolldown config file to select Rolldown. If both configs exist, set `page: \'rolldown\'` or `page: \'rollup\'`. See [Page tool](/reference/cli/app/#tool) for the commands each tool runs.',
        },
        {
            type: 'p',
            text: '`crossbind app dev` serves the page and runs the build command again when a file changes. If the build fails, the app keeps showing the last working page.',
        },
        {
            type: 'p',
            text: 'The app receives the entire `output.dir` folder or the folder containing `output.file`. Files left over from earlier builds go into the app too. Use a clean folder for the page and keep the app outside it with `outDir: \'release\'`.',
        },

        { type: 'h2', id: 'threads', text: 'Threads' },
        {
            type: 'p',
            text: 'A library built with `threading: \'mt\'` needs the isolation headers wherever it runs, and Rollup only writes the bundle: the app that uses it sends them ([Threads and workers](/guide/threads/#coop-coep)).',
        },

        { type: 'h2', id: 'check', text: 'Check it' },
        {
            type: 'ul',
            items: [
                '`npx rollup -c` runs without errors, and `dist/` holds your bundle, `crossbind.js` and `crossbind.wasm`.',
                'With `-w`, editing a `.cpp` file builds again.',
                'A project that uses the library calls it: `await initNative()`, then the function.',
            ],
        },

        { type: 'h2', id: 'pitfalls', text: 'Pitfalls' },
        {
            type: 'ul',
            items: [
                '**Native sources elsewhere.** The watch takes `nativeDir`, `src/native` unless set: sources moved elsewhere need it set, or their edits build nothing.',
                '**An IIFE or UMD library for Node.** The loader expects standard modules: use `esm` or `cjs`.',
                '**The glue bundled into the library.** The plugin leaves `/crossbind.js` out, so the project that uses the library loads the built one: do not bundle it.',
            ],
        },
    ],
};

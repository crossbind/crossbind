import { installCommand } from '../../../data.js';

export default {
    slug: 'extension-options/tools',
    title: 'Bundler plugins',
    description: "One plugin for every tool, crossbind(): in the plugin lists of Vite, Webpack, Rspack, Rsbuild, Rollup, esbuild and Bun, around Metro's and Next.js's configs, and how another tool joins.",
    lede: "One plugin serves every tool: `crossbind()`. It turns each header and `.rs` file you import into a JavaScript module. For the web it also compiles the wasm while you develop and emits it with your bundle; in a React Native app, the app's Xcode and Gradle builds compile the native code.",
    blocks: [
        { type: 'h2', id: 'which', text: 'What each tool takes' },
        { type: 'code', file: 'shell', code: installCommand('crossbind') },
        {
            type: 'table',
            head: ['Tool', 'Where `crossbind()` goes', 'Builds for'],
            rows: [
                ['[Vite](/guide/vite/)', '`plugins: [crossbind()]`', 'Browser, apps'],
                ['[Webpack](/guide/webpack-rspack/)', '`plugins: [crossbind()]`', 'Browser, apps'],
                ['[Rspack](/guide/webpack-rspack/)', '`plugins: [crossbind()]`', 'Browser, apps'],
                ['[Rsbuild](/guide/rsbuild/)', '`plugins: [crossbind()]`', 'Browser, apps'],
                ['[Rollup and Rolldown](/guide/rollup/)', '`plugins: [crossbind()]`', 'Browser, apps'],
                ['[esbuild and Bun](/guide/esbuild-bun/)', '`plugins: [crossbind()]`', 'Browser, apps through `app({ build })`'],
                ['[Metro](/guide/metro/)', 'around the config: `crossbind(getDefaultConfig(__dirname))`', "[React Native](/guide/react-native/), and Expo's web build"],
                ['[Next.js](/guide/nextjs/)', 'around the config: `crossbind(nextConfig)`', 'Browser under Turbopack or webpack, apps from its static export'],
            ],
        },
        {
            type: 'p',
            text: "The tool's first use of `crossbind()` decides which integration answers it: crossbind brings those of Vite, Rollup, Webpack, Rsbuild, esbuild, Metro and Next.js, and [another tool](#own-plugin) joins through an extension. Each reads the project's `crossbind.config.js`, or `crossbind.config.mjs`, from the folder the tool runs in, and each tool's page in the guide sets it up. A page is built for the [browser](/guide/browser/), and for an [app](/guide/apps/) as `crossbind app` runs the tool ([The tool](/reference/cli/app/#tool)). A page with no bundler builds with the CLI instead: see [No bundler](/guide/browser/#no-bundler).",
        },

        { type: 'h2', id: 'own-plugin', text: 'Another bundler' },
        {
            type: 'p',
            text: `A tool crossbind does not know joins through an extension that gives an \`integration\`: its \`claims\` says which first use of \`crossbind()\` is its tool's, and its \`plugin(api)\` makes the tool's plugin from the api crossbind hands it. A tool with no plugin list takes \`crossbind(config)\` around its config instead, through \`wraps\` and \`wrap\`. [Integrations](/reference/extension-api/languages/#integrations) in the extensions reference has the contract, and \`extensions/rollup\` in the repository is the smallest one to copy; list yours in \`crossbind.config.js\`'s \`extensions\`.`,
        },
    ],
};

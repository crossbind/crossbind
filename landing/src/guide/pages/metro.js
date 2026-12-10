export default {
    slug: 'metro',
    title: 'Metro',
    description: 'crossbind() around Metro\'s config, for React Native and Expo apps and Expo\'s web build: your own config, other wrappers, workspaces and the web.',
    lede: 'Metro bundles a React Native app\'s JavaScript, and an Expo app\'s web build. It has no plugin list, so `crossbind()` wraps its config: as Metro bundles, header, `.i` and `.rs` imports become modules, and the C++ bridge of each header is written.',
    blocks: [
        { type: 'h2', id: 'setup', text: 'Set up' },
        {
            type: 'code',
            file: 'metro.config.js',
            code: `const { getDefaultConfig } = require('@react-native/metro-config');
const crossbind = require('crossbind');

module.exports = crossbind(getDefaultConfig(__dirname));`,
        },
        {
            type: 'p',
            text: 'An Expo app starts from `expo/metro-config` instead, never from `@react-native/metro-config`. The rest of the app\'s setup, its packages, `crossbind.config.mjs` and native builds, is in [React Native](/guide/react-native/#setup).',
        },

        { type: 'h2', id: 'wrappers', text: 'Your own config and other wrappers' },
        {
            type: 'p',
            text: '`crossbind(config)` gives Metro a Promise of the config, which Metro and Expo wait for but another wrapper cannot read as a config. So it wraps the rest: a config of your own merges inside it, and a wrapper that adds to the config, as one for styles does, goes inside it too, as `crossbind(withOther(getDefaultConfig(__dirname)))`.',
        },
        {
            type: 'p',
            text: 'In a workspace, Metro needs the repository\'s root in `watchFolders`, or it cannot resolve the workspace packages the app depends on:',
        },
        {
            type: 'code',
            file: 'metro.config.js',
            code: `const path = require('node:path');
const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');
const crossbind = require('crossbind');

const config = {
    watchFolders: [path.resolve(__dirname, '../..')],
};

module.exports = crossbind(mergeConfig(getDefaultConfig(__dirname), config));`,
        },
        {
            type: 'p',
            text: 'Set `server.enhanceMiddleware` on the config `crossbind()` wraps, which chains it: one set after `crossbind()` replaces the middleware that serves the wasm, and the web build\'s requests for it answer 404 though the app runs.',
        },

        { type: 'h2', id: 'web', text: 'Expo\'s web build' },
        {
            type: 'p',
            text: 'The web bundle loads the browser build a Vite or webpack build makes: wasm32, single-threaded unless `crossbind.config.js` or one of its dependencies sets `target.runtime: \'mt\'`. Expo\'s own commands build it, in an app with `react-native-web`, which Expo\'s web needs; crossbind adds no step. A multithreaded build needs the isolation headers, which `expo start --web` sends itself, on every response, and the production host must send too. They reach the whole app, which is why the web build stays single-threaded unless asked: [Threads and workers](/guide/threads/#coop-coep).',
        },
        {
            type: 'ul',
            items: [
                'Before it hands Metro the config, `crossbind(config)` stages the Conan packages and builds the cargo dependencies the web build needs: Metro resolves a `conan:` import against the files it found as it started, so the staging cannot wait for the first page.',
                '`npx expo start --web` builds the wasm, a debug build, when the page first asks for `crossbind.js`, and serves `crossbind.js`, `crossbind.wasm` and `crossbind.data.txt`. The build runs inside the dev server, so a cold one holds up every client of that server until it ends. Metro does not watch the C++ sources: after an edit, reload the page, and its request for `crossbind.js` builds again what changed.',
                '`npx expo export -p web` writes the files Metro\'s serializer hands it; once every module has transformed, crossbind links the release wasm there and adds `crossbind.js`, `crossbind.wasm` and `crossbind.data.txt`. With `web.output: \'server\'` they land among the client\'s files, in `dist/client`.',
                '`experiments.baseUrl` holds: the bundle asks for the files under it.',
            ],
        },

        { type: 'h2', id: 'pitfalls', text: 'Pitfalls' },
        {
            type: 'ul',
            items: [
                '**An export from a warm cache.** Give `expo export` the `--clear` flag: it runs again the `.h` transforms that write the bridges, which a warm Metro cache skips.',
                '**A binding missing on the web.** A web binding that is `undefined` after `.crossbind` was deleted comes from a warm Metro cache, which skipped the transforms that write the bridges, so the wasm linked without them: start again with `expo start --web --clear`. The bridges are shared with the native builds, so a header whose declarations differ on Android needs the same restart after an Android build.',
                '**A Conan package missing on the web.** `\'conan:<pkg>/<header>\' - <pkg> is declared in conan({ … }) but not installed` means the app lacks `react-native-web`: the config stages the web build\'s packages only in an app that has it. Install it, then start Metro again.',
            ],
        },
    ],
};

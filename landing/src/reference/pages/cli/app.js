export default {
    slug: 'cli/app',
    title: 'crossbind app',
    label: 'app',
    description: 'Builds an app, opens it on the dev server, and signs, uploads and releases it.',
    lede: '`crossbind app` builds the project as an app, opens it on the dev server, and signs, uploads and releases it. Its commands come with `app()` in `crossbind.config.js`.',
    blocks: [
        {
            type: 'code',
            file: 'shell',
            code: `crossbind app dev
crossbind app build -p android
crossbind app upload google-play`,
        },

        { type: 'h2', id: 'commands', text: 'Commands' },
        {
            type: 'entries',
            items: [
                {
                    name: '`app dev`',
                    text: 'Builds the host and opens the app on the tool\'s dev server. An edit to the page reloads it; an edit to native code, or to what the page imports from it, rebuilds the host and opens the app again. The page\'s console shows in the terminal, and ending the app ends the session.',
                },
                {
                    name: '`app build`',
                    text: 'Builds the page and the host and writes the app, with what installs it, into the tool\'s output folder, as `dist/`. What each platform\'s build writes is listed in [Apps](/guide/apps/#develop).',
                },
                {
                    name: '`app key [key]`',
                    text: 'Says which keys sign the app and where each is kept: this machine\'s upload key, and each key an extension adds, as the updater\'s pair. With a key\'s name it makes that key: `app key updater` prints a new key pair for a desktop app\'s updates, the public key for `updater({ publicKey })` and the private one for `CROSSBIND_UPDATER_PRIVATE_KEY` where the app is built.',
                },
                {
                    name: '`app key upload`',
                    text: 'Makes this machine\'s upload key, which signs an Android app\'s bundle for Google Play, and keeps its password in the system keychain.',
                },
                {
                    name: '`app upload [store]`',
                    text: 'Builds the app and uploads it to a store\'s testers, as `google-play`, `app-store`, `microsoft-store` or `github`, or a store an extension adds. Without a store, it uploads to each one `app({ stores })` names, in its order, for the platforms each one takes. A store takes options of its own after its name, which `crossbind app upload --help` lists ([Stores](/reference/app/stores/)).',
                },
                {
                    name: '`app release [store]`',
                    text: 'Puts out to everyone what a store\'s testers have, with no build, and the page `store/<store>` holds with it: Google Play\'s newest testing release on production, the newest TestFlight build to App Review, the Microsoft Store\'s submission to certification, the GitHub release out of its draft. Without a store, it goes to each one `app({ stores })` names ([Releasing to everyone](/reference/app/stores/#releasing-to-everyone)).',
                },
                {
                    name: '`app store [store]`',
                    text: 'Says of each store, or the one it names, what an upload sends, what a release puts out, what `--send` sends from `store/`, what the store would refuse of it, the steps only the store\'s own site takes, with the values and files to enter there, and what the store has now where the credentials an upload takes are at hand. It builds nothing, and exits with 1 at a problem ([What each store takes](/reference/app/stores/#what-each-store-takes)).',
                },
            ],
        },
        {
            type: 'p',
            text: '`app build -p android` signs with this machine\'s debug key, or with the upload key `CROSSBIND_ANDROID_KEYSTORE`, `CROSSBIND_ANDROID_KEY_ALIAS` and `CROSSBIND_ANDROID_KEYSTORE_PASSWORD` name, and then also writes `dist/<name>-android.aab`, the bundle Google Play takes.',
        },
        {
            type: 'p',
            text: '`crossbind build -e app` builds the host alone, with no page in it and nothing that installs it: `-p host` writes `<paths.output>/<name>.darwin-<arch>.app` on macOS and `<paths.output>/<name>.linux-<arch>` on Linux, and `-p linux` or `-p win32` a Linux or a Windows app from a Mac as well. `-p ios` writes the Xcode project `<paths.output>/<name>-ios`, and `-p android` the Gradle project `<paths.output>/<name>-android`, each with `.debug` after it for a debug build; a release build of `-p android` packages it as `app build -p android` does.',
        },
        {
            type: 'p',
            text: '**What it touches:** Linux, Windows and Android apps build in the pinned Docker images, so they need `RUNNER=DOCKER_RUN` or `DOCKER_EXEC`. Android\'s Gradle caches stay in `~/.crossbind/cache/android/` and its debug key in `~/.crossbind/android/`. An Android app opens through this machine\'s `adb`, which crossbind does not install. With `--device`, Xcode signs the app for its team with an account Xcode is signed in to, and registers the device with that team.',
        },

        { type: 'h2', id: 'options', text: 'Options' },
        {
            type: 'entries',
            items: [
                {
                    name: '`-p, --platform <platform>`',
                    text: 'The app\'s platform: `macos`, `linux`, `windows`, `ios` or `android`. `dev` and `build` build it; `upload` without a store uploads to the store that goes first for it; `release` and `store` send its release or its page alone, as `app-store`\'s `ios` or `macos`.',
                    default: '`CROSSBIND_APP_PLATFORM`, else this machine\'s for `dev`, `build` and a store of desktop apps, else every platform the store takes',
                },
                {
                    name: '`--device [name]`',
                    text: '`dev -p ios`: opens the app on the iPhone or iPad connected, or on the one named by its name or UDID, instead of the Simulator.',
                },
                {
                    name: '`--use <keystore>`',
                    text: '`key upload`: makes a key you have the upload key instead, once it opens with its password.',
                },
                {
                    name: '`--alias <alias>`',
                    text: '`key upload`: the alias of the key in the keystore `--use` names.',
                    default: '`upload`',
                },
                {
                    name: '`--no-keychain`',
                    text: '`key upload`: keeps the password in no keychain, so builds ask for it.',
                },
                {
                    name: '`--show-password`',
                    text: '`key upload`: prints the password the keychain keeps, for another machine or CI.',
                },
                {
                    name: '`--rollout <percent>`',
                    text: '`release`: starts with this share of the users, as `10` or `10%`, which Google Play and the Microsoft Store raise. App Store Connect releases in its own phases over 7 days, and a store that reaches every user at once, as `github`, takes none.',
                },
                {
                    name: '`--send`',
                    text: '`store`: sends the app\'s page in `store/` to each store, with no build: its listing, screenshots and settings.',
                },
            ],
        },
        {
            type: 'p',
            text: '`dev`, `build` and `upload` pass the tool\'s own options, as `--port` or `--mode`, on to it.',
        },

        { type: 'h2', id: 'tool', text: 'The tool' },
        {
            type: 'p',
            text: '`crossbind app` runs the project\'s tool, which the tool\'s integration finds by its config file. A tool no integration finds, as an esbuild or Bun script, runs as `app({ build })` in `crossbind.config.js` names it, a program and its arguments, with the command line\'s other options after them; `app({ build })` comes before any tool\'s config.',
        },
        {
            type: 'table',
            head: ['Tool', '`app dev` runs', '`app build` runs'],
            rows: [
                ['Vite, by `vite.config.js`', '`vite`', '`vite build`'],
                ['Rsbuild, by `rsbuild.config.js`', '`rsbuild dev`', '`rsbuild build`'],
                ['Rspack, by `rspack.config.js`', '`rspack serve`', '`rspack build`'],
                ['webpack, by `webpack.config.js`', '`webpack serve`', '`webpack build`'],
                ['Next.js, by `next.config.js`', '`next dev`', '`next build`'],
                ['Rolldown, by `rolldown.config.js`', 'Rolldown\'s watch', '`rolldown -c`'],
                ['Rollup, by `rollup.config.js`', 'Rollup\'s watch', '`rollup -c`'],
                ['esbuild or Bun', '`app({ build })`, anew at each edit', '`app({ build })`'],
            ],
        },
        {
            type: 'p',
            text: 'Each tool runs from its own packages beside `crossbind` and `@crossbind/extension-app`: `vite`; `@rsbuild/core`; `@rspack/cli`, `@rspack/core` and `@rspack/dev-server`; `webpack`, `webpack-cli` and `webpack-dev-server`; `next`, `react` and `react-dom`; `rolldown`; `rollup`; `esbuild`. Bun is a program of its own. Vite\'s integration runs the `vite` command of the package `vite` resolves to; where that package has none, as `@voidzero-dev/vite-plus-core`, which vite-plus maps `vite` to, it runs the `cli.js` beside the package\'s entry.',
        },
        {
            type: 'p',
            text: 'With Vite, `app dev` opens the app from Vite\'s own dev server. With Rsbuild, Rspack, webpack and Next, crossbind holds the session: it starts the dev server in development mode, unless `--mode` names another, on the port `--port` names or the first free one from 5173, opens the app at its root once it listens, and opens it anew as the native code or the page\'s sources change. Closing the app ends the dev server, and ending the dev server closes the app.',
        },
        {
            type: 'p',
            text: 'Rollup, Rolldown and the command of `app({ build })` have no dev server, so `app dev` serves the page itself, on the same port, and builds it anew as you edit: Rollup and Rolldown through their own watch, of the files the config and its plugins know, and `app({ build })` by running the whole command again at each edit of the native code or of the project\'s own folders but the page\'s. A script that writes into those folders sets itself off again, which crossbind notes. The watch takes its options from the config alone, which may export them, a list of them or a function that gives either, and `app dev` stops at a tool option on the command line, or at a config whose outputs go to more than one folder.',
        },
        {
            type: 'p',
            text: 'Each of these builds runs with `CROSSBIND_APP_DEV=1`, in which `crossbind()` builds the page alone and crossbind the debug host. A page whose host must change waits for it while the app goes on working, and then the app opens anew with both; any other page reloads in the same window. A page or a host that fails to build leaves the app as it is, and the next edit builds again.',
        },
        {
            type: 'p',
            text: 'With Next, the app\'s page is its static export: `app build` sets `output: \'export\'`, and stops where the Next config sets another `output`, or a `distDir`, which would move the export. `next build` exports into `out/` and empties it at every build, so crossbind puts the page into the apps once the build has ended, and the apps go in `dist/`. What `next build` cannot export, as a page rendered at each request, an app\'s page cannot have.',
        },
        {
            type: 'p',
            text: '`crossbind app` sets `CROSSBIND_APP_PLATFORM` to the platform `-p` names; without `-p` it keeps the variable the environment sets, and without that builds this machine\'s desktop app. `--device` sets `CROSSBIND_APP_DEVICE` to the device it names, or to the UDID of the only one connected. The tool takes the variables as well.',
        },
        {
            type: 'p',
            text: 'A build keeps what the app\'s other platforms wrote in the tool\'s output folder, as `dist/`, so `app build`, `-p linux`, `-p windows`, `-p ios` and `-p android` leave their apps and what installs them side by side. With Vite and Rsbuild it empties the rest, as they would, and writes its own platform\'s anew; with webpack, Rspack, Rollup, Rolldown, esbuild, Bun and Next it empties nothing there, as for any build. The tool empties the whole folder, as for any build, with `build.emptyOutDir` in Vite\'s config or its `--emptyOutDir`, `output.cleanDistPath` in Rsbuild\'s, `output.clean` in webpack\'s or Rspack\'s, or `output.cleanDir` in Rolldown\'s.',
        },
    ],
};

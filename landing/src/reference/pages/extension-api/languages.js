export default {
    slug: 'extension-api/languages',
    title: 'Languages and integrations',
    description: 'How a language extension builds the files of its endings, and how an integration teaches crossbind() a tool.',
    lede: 'How a language extension builds the files of its endings, and how an integration teaches `crossbind()` a tool.',
    blocks: [
        { type: 'h2', id: 'languages', text: 'Languages' },
        {
            type: 'p',
            text: 'An extension\'s `language` lets a project import files of a language as JavaScript. crossbind asks the language what a file gives JavaScript, links what the language builds into the module with the project\'s own native code, and adds the adapter of its flat binding ABI, through which the language\'s code registers what it binds, once to every link of a language that speaks it. crossbind\'s own `cpp`, C and C++ headers through SWIG ([extensions/cpp](https://github.com/crossbind/crossbind/blob/main/extensions/cpp/README.md)), and `rust` ([Rust](/guide/rust/)) are two, which a project that uses them adds; a library that ships headers brings cpp. [`e2e/language-toy`](https://github.com/crossbind/crossbind/tree/main/e2e/language-toy/) holds a made-up one, `toy`, a language of functions of ints, which its project lists from a folder of its own: a start for another. A language needs no app, so every kind of project takes one. It names `contract: 11`, as [Versions](/reference/extension-api/descriptor/#versions) says.',
        },
        {
            type: 'code',
            file: 'JavaScript',
            code: `// crossbind.extension.js
import language from './language.js';

export default function toy() {
    return { name: 'toy', contract: 11, root: import.meta.dirname, language };
}`,
        },
        {
            type: 'p',
            text: 'A language gives `name`, `files`, `schemes`, `surface` and `link`; what else it leaves out does nothing.',
        },
        {
            type: 'ul',
            items: [
                '`name`: its extension\'s.',
                '`files`: the endings of its files, as `[\'toy\']`, each a word of lowercase letters and digits. An import of such a file is the language\'s, and two languages of one ending stop the config, which `without` settles, cpp\'s headers as any other\'s. A language may take an ending crossbind compiles as a C or C++ source otherwise, as `cpp`: every import of such a file is then the language\'s, and a build says so in a line.',
                '`schemes`: the schemes of its imports, as Rust\'s `cargo:`, or none; one that is a package source\'s name stops the config. `resolve(specifier, { config })` gives the file an import of one names.',
                '`abi`: the version of crossbind\'s flat binding ABI its code speaks, as `1`. crossbind takes any up to its own and stops on a newer one, saying to update crossbind.',
                '`connect(api)`: the [language api](/reference/extension-api/languages/#the-language-api), once a project\'s state loads.',
                '`scan(config)`: runs as the state loads, before a bundler starts, for what a resolver has to find made, as Rust\'s crate markers.',
                '`surface(file, { config })`: the names a file gives JavaScript, which its module exports. The language may write here what its link takes, as toy writes the C of a `.toy` file.',
                '`link(target, { config, depends })`: what the final link of a target takes of the language: `{ isPresent: false }`, or `{ isPresent: true, archives, whole, keep, wasmFlags, stack, sources, systemLibs }`, the archives it built, the libraries of them to load whole and the symbols to keep of the rest, flags of a wasm link, the stack its code needs, as `\'1MB\'`, or null, `sources(kind)`, files the link compiles with the target\'s own compiler, `kind` `\'wasm\'` or `\'native\'`, and the system libraries it links.',
                '`prepare(targets)`: runs before a build\'s dependencies build, as Rust readies its sysroot.',
                '`inputs({ roots, cache, runtime })`: the files a cached result of the language is made from, for a build outside crossbind\'s own steps, as React Native\'s Xcode build: its files under `roots`, what it wrote in the `cache` folder, and with `runtime` its runtime\'s.',
                '`tool(role)`: the tool its steps run in a container of a platform image\'s role, as `{ name, pin, root, bins, isNeededBy(config) }`: `pin` is `api.toolPin(name, table)` of the extension\'s own digest table, which a step\'s container mounts read-only at `root`, its `bins` first on `PATH`. The table names in `builtFor` the toolchains of the platform images it was built for, as `{ "emscripten": "6.0.13" }`, or `{}` for none: a build stops before it mounts the tool where crossbind\'s images hold others, or where crossbind names its own and the table none.',
                '`containerMounts()`: what a container a developer keeps (`RUNNER=DOCKER_EXEC`) mounts for the language, each `{ source, target }`.',
                '`licenses(platform, api)`, `missingTexts(rows)` and `notices`, `{ dir, script(dir) }`: the license rows of what the language links, the rows whose texts it adds, and the notices it copies beside a build.',
            ],
        },
        {
            type: 'p',
            text: 'A language that builds packages of its own, as Rust a crate published as a prebuilt, gives `isPackage(options)`, true for the options of its call that make a project such a package, as `rust({ crate: \'.\' })`\'s, and the package\'s steps: `buildPackage(target, libdir)`, `packageSkip(target)`, the line a build says for a target it builds none for, or null, `stampPrebuilt(libdir, target)` and `isPrebuiltStale(dir, target)`, what a prebuilt was built against and whether a project builds it again, `linkMode(pkg)` and `keepSymbol(lib)`, how a link takes its archive, `runtime`, the name of what its prebuilts are built against, `entry(pkg)`, the file a bare import of the package is, and `serverOnly`, what of its build stays on a remote runner.',
        },
        {
            type: 'p',
            text: 'A language whose files bind through a bridge, a C++ source the module\'s Bridge lib compiles, as cpp binds a header through SWIG, gives `bind(file, target)`, which writes a file\'s bridge and gives its path, and what a build asks of its files (version 12):',
        },
        {
            type: 'ul',
            items: [
                '`kindOf(file)`: what the integrations call the file, as cpp\'s `header` or `module`; its name otherwise.',
                '`projectFiles()`: the project\'s own files, which every native build binds; `boundFiles(targets)`: the dependencies\' files the project binds whole, each `{ specifier, file, target }`.',
                '`bindImports(code, file, target)`: the bridges of the files a module of the app imports, which a tool that keeps a module as it first transformed it binds again; `importedNames(projectDir)`: which names the app imports from which file, as those decide what a file binds.',
                '`classes(file)` and `aliases(file, names)`: the classes a file declares and the other names its functions go by, for the module\'s types; `packageTypes()`: a package\'s types, as `cpp({ types: true })` writes them.',
                '`prebuiltDir(file)`: the folder of a package\'s prebuilt a file ships in; `shippedFiles()`: the project\'s files a library it builds ships there beside its headers, as cpp\'s SWIG modules.',
                '`headers(config, project)`: `{ dirs, endings }`, the folders of a config\'s headers, the project\'s or a dependency\'s, and their endings, which crossbind\'s C and C++ compile includes and a library installs.',
            ],
        },
        {
            type: 'p',
            text: 'The flat binding ABI is `crossbind_embind.h`, which reads as C and as C++: the functions that register with the module\'s runtime a function, a class and its members, a value object, a constant, an enum, an optional and a smart pointer, one that raises an error, and the ids of the primitive types. A language\'s code includes it from `api.embindAbi.include`, the folder of the header crossbind holds, or from a copy beside the files it generates, which a container reaches where it reaches the project: a container sees `paths.base` alone. It calls `crossbind_embind_abi_v1()`, the marker of the version it speaks, which a link with no adapter of that version fails at, then registers what it binds from `crossbind_embind_register_bindings(init)`. The versions add to each other: a function, once in the header, never changes.',
        },
        {
            type: 'p',
            text: 'The repository\'s conformance kit (`e2e/conformance`, not published) has the section a language runs, `language`: four functions of ints, `add`, `mul`, `square` and `answer`, called on each runtime, and a call short of an argument refused. `e2e/language-toy` runs it on wasm and in the Node-API addons of Linux, Windows and macOS.',
        },
        { type: 'h3', id: 'the-language-api', text: 'The language api' },
        {
            type: 'p',
            text: '`connect(api)` gives the language `config`, the project\'s as it stands, and crossbind\'s services: `logger`, `writeIfChanged`, `findFiles`, `appSourceFiles`, `getContentHash`, `getFileHash`, `EXCLUDED_DIRS`, `cacheDir`, `withDirLock`, `fetchOciLayer`, `HOST_BUILT_PLATFORMS`, `TARGETS`, `targetPathOf`, `isCopyleft`, `toolchainNoticesDir`; for tool images `toolPin`, `toolImage`, `toolsRunArgs`, `copyToolFolder`, `imageRoleFor` and `imageOf`; where a step runs, `runnerOf(target)`, `hostPathOf(containerPath, mounts)` and `runTool(target, options)`; and `embindAbi`, `{ version, include }`, the ABI\'s version and the folder of its header.',
        },

        { type: 'h2', id: 'integrations', text: 'Integrations' },
        {
            type: 'p',
            text: 'crossbind gives every tool one thing: `crossbind()` in its plugin list, or `crossbind(config)` around the config of a tool that has none.',
        },
        {
            type: 'code',
            file: 'JavaScript',
            code: `// vite.config.js, and the same line in Rollup's, webpack's, Rspack's, Rsbuild's, esbuild's and Bun's plugin lists
import crossbind from 'crossbind';

export default { plugins: [crossbind()] };`,
        },
        {
            type: 'code',
            file: 'JavaScript',
            code: `// metro.config.js, and "plugins": ["crossbind"] in an Expo app's app.json, which makes Expo call crossbind(config)
const crossbind = require('crossbind');

module.exports = crossbind(getDefaultConfig(__dirname));`,
        },
        {
            type: 'code',
            file: 'JavaScript',
            code: `// next.config.mjs, under Turbopack or webpack
import crossbind from 'crossbind';

export default crossbind(nextConfig);`,
        },
        {
            type: 'p',
            text: 'At the first use the tool makes of what `crossbind()` gave it, crossbind asks the project\'s integrations in turn whether that use is their tool\'s, and the one that says yes makes the plugin the tool gets. crossbind names no tool itself: what tells Vite from webpack is each integration\'s. The integrations `crossbind.config.js` lists are asked first, then crossbind\'s own: `vite`, `rollup` (Rollup and Rolldown), `webpack` (webpack and Rspack), `rsbuild`, `esbuild` (esbuild and Bun), `metro` and `next`, which `crossbind` has as its dependencies; one listed under the name of one of crossbind\'s own takes its place. A tool loads its config without waiting, so crossbind reads `crossbind.config.js` and the integrations\' packages with `require`: none of them waits at its top level.',
        },
        {
            type: 'code',
            file: 'JavaScript',
            code: `// crossbind.extension.js of the extension for a tool whose plugins have a register(host) method, which it calls first
import packPlugin from './src/plugin.js';

export default function pack() {
    return {
        name: 'pack',
        contract: 11,
        root: import.meta.dirname,
        integration: {
            calls: ['register'],
            claims: ({ key, args }) => key === 'register' && typeof args?.[0]?.addLoader === 'function',
            plugin: (api) => packPlugin(api),
        },
    };
}`,
        },
        { type: 'p', text: 'An integration gives one of two pairs:' },
        {
            type: 'ul',
            items: [
                '`claims({ key, args })` and `plugin(api)`, for a tool with a plugin list. `key` is what the tool read first of the object `crossbind()` gave it, and `args` what it called that with, or nothing for a read. `calls` names the methods a tool calls first, which the object has before an integration takes it, as `apply` is Vite\'s, webpack\'s and Rsbuild\'s, and `setup` esbuild\'s, Bun\'s and Rsbuild\'s; Rollup reads its `options` hook, which needs none. Until then the object lists its `name` alone, as a tool may refuse a plugin with a key it does not know, as esbuild does. `plugin` gives one object, the tool\'s plugin, which answers the use that chose it and every one after: the tool gets its hooks as they are, filters included.',
                '`wraps(config)` and `wrap(api, config)`, for a tool that takes its config wrapped. `wrap` gives the config the tool takes, or a Promise of it where the tool waits for one, as Metro and Expo do, or a function of its phase, as Next takes.',
            ],
        },
        {
            type: 'p',
            text: 'A use no integration says yes to stops the tool, naming the project\'s integrations.',
        },
        {
            type: 'p',
            text: 'An integration may also give `tool`, what `crossbind app` runs: `owns({ project })`, whether the project has the tool, as its config file shows; `command(action, args, { project, binOf })`, `{ script, args }`, the script crossbind runs with Node for `dev` or `build`, with the arguments the command line gave, where `binOf(package, command)` is the script of a package\'s command as the project resolves the package, or null; `options`, the names of the options the tool\'s build takes, which no store\'s publisher may take, as an upload hands the build the options no publisher takes; `previews`, whether `crossbind app preview` runs on the tool: `true`, or `previews({ project, binOf })`, which checks the project\'s tool before the preview prints anything, throwing the words that stop it, as Vite\'s does for a Vite older than 8.1, and gives `{ name, buildArgs }`, either left out: the tool as the preview names it, as `\'Vite 8.3.8\'`, and `buildArgs(dir)`, the arguments that make the tool\'s build write the page into `dir`, emptied first, which `--cloud` uploads, as Vite\'s `[\'--outDir\', dir, \'--emptyOutDir\']`; without `buildArgs`, `--cloud` uploads the folder the build\'s plugin names with `api.preview.served(dir)`, else the tool\'s `page` folder. A tool with `devArgs` or `watch`, and `app({ build })`\'s command, runs in a preview behind crossbind\'s own proxy: the tool\'s dev server, or crossbind\'s own page server for a tool with none, listens on a port of the loopback, and the proxy, where a device reaches it, holds the gate, puts a script, `/__crossbind/preview.js`, first in each page\'s head, which sends the sockets and event streams the page opens to its own origin or to the tool\'s port to the tool under a token that only a page that came through the gate holds, and prints the page\'s console in the terminal. A tool with neither serves the preview on its own server, guarded with `api.preview.guard`, as Vite\'s does. `devArgs({ port, host })`, for a dev server that leaves the app to crossbind, the arguments that put it on the port crossbind picks, and on the address an iPhone or iPad reaches it at, where `host` is given. With `devArgs` crossbind holds the app\'s session in its own process: it opens the app once the server listens, at the server\'s root, and opens it anew as the native code or the page\'s sources change; the app\'s end ends the server, and the server\'s the app. Without it the tool\'s dev server opens the app itself, through `app.dev(tool)`. `page({ project })`, for a tool that writes the page after its own hooks have run, gives `{ dir, apps }`: the page\'s folder once the tool\'s build has ended, and the folder the apps go to, as Next\'s export in `out/`, which every `next build` empties; crossbind then puts the page into the apps. And `watch({ project })`, for a tool with no dev server of its own, gives `{ script, args }`, a script crossbind runs with Node and an IPC channel, which rebuilds the page as its sources change: it sends `{ type: \'start\' }` as each round starts and `{ type: \'round\', ok }` as it ends, and waits for `{ type: \'kept\' }`, which crossbind sends once it has kept the page, before its next round. crossbind serves the page itself then, in `crossbind app dev`. `crossbind app` runs the tool of the one integration whose `owns` says yes, and stops naming the integrations where none or two do. Vite\'s integration has one, which opens the app itself, and Rsbuild\'s, webpack\'s and Next\'s have one each, with `devArgs`, Next\'s with `page` as well; Rollup\'s has one with `watch`, of Rollup\'s or Rolldown\'s own. Each previews, and `app({ build })`\'s command does too. A tool that no integration finds by a config file, as an esbuild or Bun script, runs as `crossbind.config.js`\'s `app({ build })` names it, and anew at each edit in `crossbind app dev` (see [Apps](/guide/apps/)).',
        },
        { type: 'h3', id: 'what-the-api-gives', text: 'What the api gives' },
        {
            type: 'p',
            text: 'An integration\'s code imports nothing of crossbind\'s: `plugin` and `wrap` get an api. A tool loads its config before crossbind\'s state has loaded, so the api has `ready()`, which loads the state once and resolves to the api; read anything else first and it throws, naming the integration. Two members need no state: `isolationHeaders`, the headers that isolate a page, which a multithreaded build needs, and `workerModule`, the module a worker process of the tool imports to make an api of its own, as its default export does, which Metro\'s transformer needs.',
        },
        {
            type: 'entries',
            items: [
                {
                    name: '`targets`',
                    text: '`{ release, debug }`, the page\'s build: a browser\'s wasm, or in an app build the app\'s host. Each stands in for the other where `crossbind.config.js` leaves one out, and a project with neither stops here. `web` is the web build\'s, or null, and `nativeTarget(platform)` that of `ios` or `android`.',
                },
                {
                    name: '`app`',
                    text: 'In an app build, `platform`, `targets`, `check()`, `build()`, `publish(dir, { apps })`, `emptyOutDir(dir)` and `dev(tool)`, the session that opens the app and opens it again after a native change; else null. `publish` puts the apps beside the page, or in `apps` where it is given. A relative `dir` is the tool\'s working directory\'s. `isDev` is true in a build crossbind\'s own session runs, with `CROSSBIND_APP_DEV=1`, where the plugin builds the page alone, with no `check()`, `build()` or `publish()`, and calls `served(dir)` once the page is written, which tells the session its folder. `preview`: in a preview `crossbind app preview` runs, what its dev server takes; else null. Its `server()` gives `{ listen, port, address }`, where the server listens and the address and port a device reaches it at; `moduleId` and `moduleSource()` the module `crossbind/app` resolves to, and `moduleFile()` the same module as a file in crossbind\'s build folder, which loads the page API as the page runs, for a tool that resolves an import to a file alone; `platform` what the page reads of the device\'s platform, as code a define takes, as the crossbind app sets it before a page runs; `served(dir)` tells the preview the folder a build wrote the page to, for a tool with no dev server of its own and for `--cloud`; `pageApiPath` the path the crossbind app answers itself; and `guard(httpServer, { logger, isSocketAllowed })` puts the gate in front of the server, which answers the device that opened the preview alone, and in front of its sockets, which the device\'s proxy does not carry: `isSocketAllowed(req)` says whether one opens, as Vite\'s does for one with Vite\'s token, which only a page that came through the gate holds.',
                },
                {
                    name: '`ext`, `dirs`',
                    text: 'The endings of the C and C++ sources crossbind compiles; crossbind\'s build and cache folders, the project, and the folder `crossbind.config.js` puts the page\'s files in, or null for the tool\'s own.',
                },
                {
                    name: '`kindOf(file)`',
                    text: '`rust`, `header`, `module`, `source` or null. `languages()`: the languages the project binds, C and C++ as cpp gives them among them, each `{ name, files, schemes }`, as `{ name: \'rust\', files: [\'rs\'], schemes: [\'cargo\'] }`, and `languageOf(file)` the name of the one a file is, or null. `resolve(source, target)`: the file an import of a dependency\'s header, a `cargo:` crate or a package source\'s header names, or null. `pageApi()`: the file `crossbind/app` is.',
                },
                {
                    name: '`prepare(target)`',
                    text: 'Builds the dependencies, before any transform. `transform(file, target, { base, liveExports, atBase })`: the module of a header, an interface or a Rust file, or null. The module loads the glue from `base`, where the page\'s files are served, which a bundler\'s public path takes the place of at run time unless `atBase` says the integration serves them at `base` itself, as Next\'s does. `bindImports(code, file, target)`: binds again the headers a source imports, for a tool that keeps a header\'s module as the imports change.',
                },
                {
                    name: '`link(target, { prepare, allBridges })`',
                    text: 'Links the glue, one link at a time per target, the tool\'s processes taking turns. `outputs(target)`: its files, each `{ name, path, type, optional }`. `writeOutputs(target, dir)` copies them, and `serve(target, { link, isolate })` is a `(req, res, next)` middleware that serves them under any base.',
                },
                {
                    name: '`appSources()`, `nativeDirs()`, `nativeFiles()`, `packageEntries()`',
                    text: 'What a watcher watches, and the packages of a language a resolver maps to their entries, as a Rust package to its crate root. `appImports()`: what those sources import, each once, past comments and imports of types alone, for a tool with no resolver to hook, which names each import ahead, as Next\'s Turbopack does. `changed(file)`: what a change means, null when nothing of crossbind\'s, else the headers to bind again. `licenses(files, { dir })`: the asset of the licenses of a page whose output holds `files`, the paths the tool names them by, a query and all, which `dir`, where the glue goes, gets as a file; null for a page that does not import `crossbind/licenses`. `licensesModule({ base, atBase })`: the file `crossbind/licenses` is for the page, which reads the list where a header\'s module loads the glue from.',
                },
            ],
        },
    ],
};

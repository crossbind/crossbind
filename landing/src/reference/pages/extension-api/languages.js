export default {
    slug: 'extension-api/languages',
    title: 'Languages and integrations',
    description: 'How a language extension builds the files of its endings, and how an integration teaches crossbind() a tool.',
    lede: 'How a language extension builds the files of its endings, and how an integration teaches `crossbind()` a tool.',
    blocks: [
        { type: 'h2', id: 'languages', text: 'Languages' },
        {
            type: 'p',
            text: 'An extension\'s `language` lets a project import files of a language as JavaScript. crossbind asks the language what a file gives JavaScript, links what the language builds into the module with the project\'s own native code, and adds the adapter of its flat binding ABI, through which the language\'s code registers what it binds, once to every link of a language that speaks it. crossbind\'s own `cpp`, C and C++ headers through SWIG ([extensions/cpp](https://github.com/crossbind/crossbind/blob/main/extensions/cpp/README.md)), and `rust` ([Rust](/guide/rust/)) are two, which a project that uses them adds; a library that ships headers brings cpp. [`e2e/language-toy`](https://github.com/crossbind/crossbind/tree/main/e2e/language-toy/) holds a made-up one, `toy`, a language of functions of ints, which its project lists from a folder of its own: a start for another. A language needs no app, so every kind of project takes one. It names `contract: 13`, as [Versions](/reference/extension-api/descriptor/#versions) says.',
        },
        {
            type: 'code',
            file: 'JavaScript',
            code: `// crossbind.extension.js
import language from './language.js';

export default function toy() {
    return { name: 'toy', contract: 13, root: import.meta.dirname, language };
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
                '`containerMounts()`: what a container a developer keeps (`RUNNER=docker-exec`) mounts for the language, each `{ source, target }`.',
                '`licenses(platform, api)`, `missingTexts(rows)` and `notices`, `{ dir, script(dir) }`: the license rows of what the language links, the rows whose texts it adds, and the notices it copies beside a build.',
            ],
        },
        {
            type: 'p',
            text: 'The optional `runtimeTypes(file, names)` hook returns `{ classes, types, values }` synchronously for the runtime entry’s `.d.mts` file. `names` holds the result of `surface` or is `undefined` for files handled by `bind`. Use the registered name (`wire` for an alias). Without this hook, crossbind calls `classes(file)`.',
        },
        {
            type: 'code',
            file: 'JavaScript',
            code: `function runtimeTypes(file, names) {
    return {
        classes: [],
        types: [{ name: 'Int', type: 'number' }],
        values: [
            { name: 'square', args: [{ name: 'x', type: 'Int' }], ret: 'Int' },
            { name: 'answer', args: [], ret: 'Int' },
        ],
    };
}`,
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
            text: 'The flat binding ABI is `crossbind_embind.h`, which reads as C and as C++: the functions that register with the module\'s runtime a function, a class and its members, a value object, a constant, an enum, an optional and a smart pointer, one that raises an error, and the ids of the primitive types. A language\'s code includes it from `api.embindAbi.include`, the folder of the header crossbind holds, or from a copy beside the files it generates, which a container reaches as it reaches the workspace root and each package linked in from outside it. It calls `crossbind_embind_abi_v1()`, the marker of the version it speaks, which a link with no adapter of that version fails at, then registers what it binds from `crossbind_embind_register_bindings(init)`. The versions add to each other: a function, once in the header, never changes.',
        },
        {
            type: 'p',
            text: 'The repository\'s conformance kit (`e2e/conformance`, not published) has the section a language runs, `language`: four functions of ints, `add`, `mul`, `square` and `answer`, called on each runtime, and a call short of an argument refused. `e2e/language-toy` runs it on wasm and in the Node-API addons of Linux, Windows and macOS.',
        },
        { type: 'h3', id: 'the-language-api', text: 'The language api' },
        {
            type: 'p',
            text: '`connect(api)` gives the language `config`, the project\'s as it stands, and crossbind\'s services: `logger`, `writeIfChanged`, `findFiles`, `appSourceFiles`, `getContentHash`, `getFileHash`, `EXCLUDED_DIRS`, `cacheDir`, `withDirLock`, `fetchOciLayer`, `HOST_BUILT_PLATFORMS`, `TARGETS`, `targetPathOf`, `isCopyleft`, `toolchainNoticesDir`; for tool images `toolPin`, `imageRoleFor` and `imageOf`; where a step runs, `runnerOf(target)`, `hostPathOf(containerPath, mounts)` and `runTool(target, options)`; and `embindAbi`, `{ version, include }`, the ABI\'s version and the folder of its header. `runnerOf(target)` returns `LOCAL` for host tools and the runner function for image steps. For operations specific to Docker, import `toolImage`, `toolsRunArgs` and `copyToolFolder` from `@crossbind/extension-docker`.',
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
        contract: 13,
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
            text: "The integration’s `tool` tells crossbind how to build and serve the page. `owns({ project })` returns a boolean, a tool name or a list of names found in this project. When two match, choose one with `page`. Both `build({ project, name })` and `serve({ project, name, host, port })` receive the chosen name and return a command array.",
        },
        {
            type: 'p',
            text: "If one process of the tool bundles for other platforms beside its page, list them in `platforms`, as Metro lists `['ios', 'android']`. Each import then uses the library’s files for the platform being bundled.",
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
                    name: '`page`',
                    text: "Call `api.page.into(dir)` before writing to the output folder. Report the finished folder through the page API. Call `api.page.served(base)` with the dev server’s base path so a preview opens at the right URL.",
                },
                {
                    name: '`ext`, `dirs`',
                    text: 'The endings of the C and C++ sources crossbind compiles; crossbind\'s build and cache folders, the project, and the folder `crossbind.config.js` puts the page\'s files in, or null for the tool\'s own.',
                },
                {
                    name: '`kindOf(file)`',
                    text: '`rust`, `header`, `module`, `source` or null. `languages()`: the languages the project binds, C and C++ as cpp gives them among them, each `{ name, files, schemes }`, as `{ name: \'rust\', files: [\'rs\'], schemes: [\'cargo\'] }`, and `languageOf(file)` the name of the one a file is, or null. `resolve(source, target)`: the file an import of a dependency\'s header, a `cargo:` crate or a package source\'s header names, or null. `pageApi()`: the file `@crossbind/extension-app/page` is.',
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

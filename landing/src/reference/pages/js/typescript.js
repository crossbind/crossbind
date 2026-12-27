import { installCommand } from '../../../data.js';

export default {
    slug: 'js/typescript',
    title: 'TypeScript',
    description: 'The .d.ts files crossbind writes for the headers and crates you import, and what they leave as any.',
    lede: 'crossbind writes a `.d.ts` for each header and crate you import, so an editor knows every bound function and class.',
    blocks: [
        {
            type: 'p',
            text: 'Declarations of every native import, C++ headers, app-local `.rs` files, `cargo:` crates and `conan:` headers, go under `.crossbind/types/`, `.crossbind/rust-crates/types/` and `.crossbind/conan/types/`, never next to your sources. Install the shared config and extend it once (TypeScript 5.5 or later):',
        },
        { type: 'code', file: 'shell', code: installCommand('@crossbind/typescript-config') },
        { type: 'code', file: 'tsconfig.json', code: '{ "extends": "@crossbind/typescript-config" }' },
        {
            type: 'p',
            text: "It overlays `.crossbind/types/` on the project with `rootDirs`, so `./native/x.h` and `./native/x.rs` find their declarations, and includes those of `cargo:` and `conan:`. A tsconfig with an `include` of its own replaces that list: keep `.crossbind/rust-crates/types/**/*.d.ts` and `.crossbind/conan/types/**/*.d.ts` in yours. With another `paths.cache`, write both settings with that folder in place of `.crossbind`; when you extend another config too, give `extends` both, as an array.",
        },

        { type: 'h2', id: 'what', text: 'What an import gets' },
        {
            type: 'p',
            text: "From a C++ header, classes get typed constructors, fields and methods, for what the bindings take: primitives, `std::string` and `shared_ptr<Class>`. A Rust import's types follow [Rust types](/reference/bindings/rust/). `initNative` returns `Promise<unknown>`.",
        },
        {
            type: 'p',
            text: 'What the parser does not understand is left out with a log line, and its name typed `any`, as vector classes are: the list of names always comes from the bridge, so none is missing. Wrap one in a typed facade where it matters.',
        },

        { type: 'h2', id: 'worker', text: 'Worker mode' },
        {
            type: 'p',
            text: "The declarations describe the module as it is called on the page thread. In worker mode every call returns a promise: set `dts: 'promise'` in `crossbind.config.js` so every generated return type is a `Promise` too. A module linked with [`-sJSPI`](/reference/bindings/cpp/#jspi) gets such types by itself.",
        },
        { type: 'code', file: 'crossbind.config.js', code: "export default {\n    dts: 'promise',\n};" },
        {
            type: 'p',
            text: 'Constructors stay typed as synchronous, since TypeScript has no async constructor: write `await new X(...)` anyway, which does nothing on a sync runtime and is needed under a worker.',
        },

        { type: 'h2', id: 'packages', text: "A package's types" },
        {
            type: 'p',
            text: "An app does not type the headers of the packages it uses: each package publishes its own. `cpp({ types: true })` in the package's `crossbind.config.js` writes one declaration over every public header, in `dist/types/index.d.ts`, and sets `types` and `typesVersions` in its `package.json`; a package meant for worker mode adds `dts: 'promise'`. Only the module's own helpers, as `FS`, still need typings by hand.",
        },
    ],
};

export default {
    slug: 'extension-options/rust',
    title: 'rust() and cargo()',
    description: 'The options of rust() and cargo(), crossbind.cargo.lock and the licenses of Rust builds.',
    lede: '`rust()` builds `.rs` files and Rust crates; `cargo()` gives a project the crates of crates.io. This page lists their options, the lock file and what a build reports of licenses.',
    blocks: [
        { type: 'h2', id: 'options', text: 'Options' },
        {
            type: 'entries',
            items: [
                {
                    name: '`rust()`',
                    text: 'Builds the `.rs` files under the native paths, each bound as it is. `cargo()` brings it.',
                },
                {
                    name: '`rust({ crate })`',
                    text: 'In a package\'s own `extensions`: makes the package a Rust crate\'s, `crate` being the folder of its `Cargo.toml`, as `\'.\'`. crossbind runs `cargo build --release --target <triple>` for each platform and stages the `.a` as any prebuilt\'s, and apps import the package by name, as a C++ package.',
                },
                {
                    name: '`cargo({ … })`',
                    text: 'The crates `cargo:` imports, by name: a requirement as `Cargo.toml` writes one, as text, `\'1\'` or `\'>=1.2, <2\'` (`\'0.10\'`, never `0.1`), or `{ version, features, defaultFeatures }`.',
                },
            ],
        },
        {
            type: 'code',
            file: 'crossbind.config.js',
            code: `import cargo from '@crossbind/extension-cargo/crossbind.extension.js';

export default {
    extensions: [
        cargo({
            uuid: { version: '1', features: ['v4'] },
            semver: '1',
        }),
    ],
};`,
        },
        {
            type: 'p',
            text: 'A library or an extension may declare crates of its own the same way: each crate builds once, with the project\'s requirement where it declares the crate, else the highest one caret meets, and every feature any declarer turns on. An undeclared `cargo:` import fails the build.',
        },

        { type: 'h2', id: 'crossbind-cargo-lock', text: 'crossbind.cargo.lock' },
        {
            type: 'p',
            text: 'The first build that links the app\'s Rust writes `crossbind.cargo.lock` next to `crossbind.config.js`. It pins every crate the build links, dependencies included: commit it. Later builds follow it and add crates it does not list yet; delete it to resolve every version again. It is not named `Cargo.lock`, which a package with a crate at its root already has.',
        },

        { type: 'h2', id: 'licenses', text: 'Licenses' },
        {
            type: 'p',
            text: '`crossbind licenses --platform <platform>` lists what the build\'s Rust links on that platform, in its rows, `--notices`, `--sbom`, `--check` and the page\'s `crossbind/licenses` alike:',
        },
        {
            type: 'ul',
            items: [
                'each crate the module links for its target, with its version, the license its manifest declares (an expression stays one: `MIT OR Apache-2.0`) and the texts of its own license files. A build dependency, a procedural macro and a development dependency only build it, and are not listed;',
                '`rust-std`, Rust\'s standard library, with the notice its toolchain keeps of it and of each crate it carries (`COPYRIGHT-library.html`, kept as text) and the texts of the licenses that notice names.',
            ],
        },
        {
            type: 'p',
            text: 'The build knows them where its cargo runs: cargo reports each unit it compiled for the target, and the build writes those crates beside the archive (`rust-licenses.json`, in a Rust package\'s prebuilt too), each with the texts of regular files inside the source cargo fetched for it, and of none outside it. The rows of `rust-std` come from the toolchain the build used, the image\'s or this machine\'s. `crossbind licenses` reads both and runs no cargo. Rust built before crossbind recorded this stops the list, saying what to do: build the project\'s own Rust again, and take a release of a Rust package it installed that this crossbind or a later one built. `--check` fails on a crate whose source holds no license text, or whose manifest names a license file outside its source.',
        },
    ],
};

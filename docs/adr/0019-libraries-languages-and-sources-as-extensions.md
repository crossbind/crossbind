# ADR-0019: Make libraries, languages and package sources extensions of one graph

- **Status:** Proposed; the libraries' npm names superseded by ADR-0021
- **Date:** 2026-12-06
- **Affects:** `core/crossbind/src/utils/{extensionGraph,projectGraph,rootOverrides,sourceDeclarations,libraryFeatures,languages,checkedLanguage,embindAbi,companions,toolImages}.js`, `src/state/loadConfig.js`, `src/assets/cpp-runtime/abi/`, `extensions/{conan,cargo,rust,cpp}/`, every `ports/*` package, the extension contract (version 10), `scripts/pin-docker-image.js`, `scripts/release/`, `.github/workflows/publish-images.yml`

## Context

A project named what it builds with in four places: the libraries it links in `dependencies`, the packages of Conan
and the crates of cargo under `packages`, changes to a dependency in `crossbind.overrides.js`, and its extensions in
`extensions`. Each was a graph of its own: the ports reached each other through imports of their configs, the package
sources through their declarations, the extensions through the host's dependencies.

Conan (ADR-0018) and Rust were dependencies of `crossbind`, so every project installed them, and the language role was
open to crossbind's own extensions alone. The flat binding ABI Rust's producer writes to lived in
`@crossbind/core-embind-rust`, which a project declared itself (ADR-0006). A library could not say which of its
optional parts a project wants, and a project could not turn one on without copying the library's recipe.

No one outside the maintainer's own projects depends on the ports, so their form could change at once.

## Decision

Everything a project builds with is an extension, in one graph that starts at the project's `extensions`, and a
package manager's packages are the parameters of its extension.

- **A library is an extension**, of the `library` role, which contract 10 adds. A family's base package names its
  platform packages; `crossbind add @crossbind/port-gdal` installs those of the project's targets through the package
  manager and lists `gdal()`. The npm names and header paths of the ports stay. `dependencies` goes.
- **One graph.** An extension lists the extensions it needs in its own descriptor, in the words a config uses
  (`extensions: [rust()]`), and the package manager installs them, as a package's dependencies or, where it imports
  one's code, peer dependencies. The core walks the graph from the root in listing order: one name at one version is
  the first met; at several versions the highest, with a notice; two packages of one name are the root's choice, or the
  build stops; a cycle stops the build, naming its path.
- **Package sources take their packages as parameters**: `conan({ zlib: '1.3.2' })`,
  `cargo({ uuid: { version: '1', features: ['v4'] } })`. `packages` goes. An extension or a library declares its own
  the same way, and a source merges every declaration it is handed: the highest version, an option the root decides,
  else the build stops. Conan is added by the projects that use it, and cargo is an extension of its own, which lists
  rust.
- **Overrides are the root's.** `without`, an extension that takes the name of another, and `overrides` are keys of
  `crossbind.config.js`, read at the root alone; `crossbind.overrides.js` goes. A library's choices about itself stay
  in its recipe, the record of its build flags. In a library project an override that changes a dependency warns, and
  stops the publish build (`prepublishOnly`, `prepack`).
- **A library names its `features`**, and which its prebuilt holds. A project asks for one, or turns one off, with
  `gdal({ features: { jpeg2000: true, curl: false } })`; a prebuilt that lacks what the graph asks for builds from
  source once, the features of the whole graph added up. The root can add one the library's author left out, in
  `overrides`.
- **Languages are listed.** `rust` is added by the projects that use it, and the language role opens to a listed
  extension. A language names `abi`, the version of the flat binding ABI it speaks.
- **C and C++ are a language too**, `cpp` of `@crossbind/extension-cpp`: its headers and SWIG modules, and the
  settings of both. A project with headers of its own lists `cpp({ … })`, and a library that ships headers brings it
  from its descriptor with what SWIG needs to read them, which reaches that library's headers alone. Compiling C and
  C++ sources stays crossbind's, and a listed language may take one of their endings, which the build says. Two
  languages that take one ending stop the build, cpp's headers as any other's, so a language takes `.h` where the
  project leaves cpp out or gives it other endings.
- **The flat binding ABI is crossbind's**: `crossbind_embind.h` and its two adapters in
  `src/assets/cpp-runtime/abi/`. The core adds the adapter once to a link whose languages speak the ABI, and gives a
  language the header's folder in its services. Its versions are additive, as N-API's are: an adapter defines
  `crossbind_embind_abi_v1` to `_vN`, a producer references its own, and crossbind refuses a language that speaks a
  newer one. Rust's producer crate is `@crossbind/extension-rust`'s.
- **Platforms are declared.** Every extension names the platforms it builds for. WASI joins the desktop platforms as
  one a build makes only when asked, and a platform asked for that an extension of the graph cannot build stops the
  build, naming the extension and what brought it.
- **crossbind and its companions name each other's releases.** `crossbind.companions` in crossbind's manifest names
  the lowest release of each it builds with, and each names crossbind as a peer dependency. A build stops where the
  copy it compiles is of another release, naming which to update; a release train that selects one of a pair whose
  sources both changed must select the other.
- **A tool image names the toolchains it was built for** (`builtFor` in its extension's digest table), and crossbind's
  table the ones its platform images hold (`toolchains`). A build stops before it mounts a tool where they differ,
  naming which side to update.
- **Host extensions a project uses rarely are added**: activities, shortcuts, updater and the four stores leave
  `@crossbind/core-app-host`'s dependencies; what every app's page and launch need stays with the host.

`docs/api/extensions.md` is the contract.

## Consequences

- **Positive** — One way to add anything: `crossbind add`, then a call in `extensions` and its parameters. A project
  installs only what it uses: a web project with no Rust or Conan has neither.
- **Positive** — Another language, package manager or tool is a package of its own, with no change to the core: the
  language role, the versioned ABI, `builtFor` and the conformance kit's language section are what one needs.
  `e2e/language-toy` is a made-up language a project lists, run on wasm and in Node-API addons.
- **Positive** — A project changes a library through its parameters, and the root decides every conflict, so what it
  builds does not depend on the order its dependencies were installed in.
- **Negative** — Every config that named `dependencies` or `packages` changes, and so do the ports' 284 configs and
  16 families' descriptors, the templates and the maintainer's own libraries. The change is breaking.
- **Negative** — What the package manager installs and what the graph lists are two records: an extension a
  descriptor lists must also be in its package's manifest, and `crossbind add` makes two package-manager calls.
- **Negative** — A listed language that takes `.h` takes every header import of the project, and cannot share them
  with cpp.
- **Negative** — Every project with headers lists cpp, and every library that ships them brings it: the configs of
  the examples, the conformance legs and the templates change, and C and C++'s keys leave `crossbind.config.js`.
- **Negative** — crossbind's digest table names no toolchains until the next image publish and pin, and until then
  `builtFor` checks nothing.
- **Negative** — `@crossbind/extension-cargo` is a new package, which needs a placeholder and a trusted publisher
  before its first train.

## Alternatives considered

- **Libraries as a second kind beside extensions** — Two graphs to resolve and order, and a library's versions split
  between its manifest and the config. Rejected for one graph.
- **crossbind downloading the platform packages, or a family's package depending on all of them** — A second download
  path beside the package manager's, or hundreds of megabytes for GDAL in every install. Rejected for
  `crossbind add`.
- **Keeping `packages`, or a key per source** — A source's packages would be declared apart from the source, and a
  library could not declare its own. Rejected for parameters.
- **Rust and cargo as one extension** — `rust({ uuid })` beside `cargo:uuid` imports names one thing twice. As two, a
  project with `.rs` files alone lists rust, and one with crates lists cargo, which brings rust.
- **Languages built into crossbind** — Every project would carry Rust, and the role would stay closed to others.
  Rejected by the maintainer, who also chose to let a listed language take `.h`.
- **A listed language taking `.h` from cpp, silently or by the order of `extensions`** — The core would name cpp, or
  moving a line of the list would move the project's headers to another language. Rejected by the maintainer for
  stopping the build, which names the way out.
- **The ABI as a package of its own** — Its only gain, a release apart from crossbind's, does not happen while every
  package is released together, and two packages could resolve to different releases. Rejected for crossbind's
  folder.
- **One exact ABI version** — Every crossbind release that added to the ABI would break every language. Rejected for
  additive versions.
- **Ignoring a library's overrides when it publishes** — It would publish what its author never built. Rejected for
  stopping the publish build.

# ADR-0020: Make the app host an extension, whose options are the app's settings

- **Status:** Proposed
- **Date:** 2026-12-08
- **Affects:** `extensions/app/` (from `core/app-host/`), `extensions/app/src/{actions,utils,integration}/` (44 modules from `core/crossbind/src/`), `extensions/app/src/{crossbind,host,commands}.js`, `core/crossbind/src/utils/{appProject,appOptions}.js`, `src/state/loadConfig.js`, `src/integration/{api,readyApi}.js`, `src/bin.js`, the extension contract (version 12), every app's `crossbind.config.js`

## Context

ADR-0019 made everything a project builds with an extension of one graph, and moved the host extensions few apps use
out of `@crossbind/core-app-host`'s dependencies. The host itself stayed apart: an app had `@crossbind/core-app-host`
as a dependency, which crossbind found by its name (`resolveAppHost.js`), and set its settings in a key of
`crossbind.config.js` of its own, `app: { id, window, … }`, the only key one role read.

The code that builds an app stayed in crossbind: `crossbind app`'s commands, the host's link, signing, the Xcode and
Gradle projects, the devices, the preview and the stores' publish, 49 modules and 406 KB, 24% of crossbind's npm
package, which every web, Node and React Native project installs and never runs.

No one outside the maintainer's own projects builds an app yet, so its form could change at once.

## Decision

The host is an extension a project lists, and its options are the app's settings.

- **The package is `@crossbind/extension-app`**, in `extensions/app`. `crossbind add @crossbind/extension-app` installs
  it and lists `app()`, by the rule every extension's call follows.
- **Its build code moves with it**: 44 modules, into `extensions/app/src/` under the folders they had, so their
  imports of one another keep their paths. What they take of crossbind's internals comes from one module,
  `src/crossbind.js`, which re-exports it from `crossbind/src/…`, and a test links each name. The host is one of
  crossbind's `companions`, so a train that changes the seam, and with it the host's folder, releases the two.
- **The host is a role**, `host` (contract 12): a function that loads the role crossbind asks, once its state has
  loaded, for `crossbind app`'s commands, the build of each app target, the integration api's `app`, `preview` and
  `pageApi`, and the licenses' part. Its doctor checks are its descriptor's own. A project that is an app and lists no
  host stops, naming `crossbind add @crossbind/extension-app`.
- **crossbind keeps `app` as a runtime environment**, beside node, native and wasi: its targets, the static link,
  Android's archives, the glue's outputs and the Docker role, and the contract's checks a config's load runs on every
  listed extension (`appOptions`, `appLaunches`, `appTargets`, `appFiles`, `extensionSteps`).
- **An app's settings are the host's options**: `app({ name, id, window: { width } })`. A top-level `app` stops the
  load, naming the call. A publisher's changes to the config and `api.config.write('app.id', …)` write into the call's
  argument, and keep their keys' path form. Docs and messages name an option as its call does, `app({ id })`.

`docs/api/app.md` and `docs/api/extensions.md` are the contract.

## Consequences

- **Positive** — crossbind's package carries no app code, so a project that builds no app installs none of it.
- **Positive** — A project becomes an app as it adds anything else: `crossbind add`, then a call in `extensions`.
- **Positive** — crossbind reaches the host through the role alone, so the core imports none of its modules.
- **Negative** — Every app's config changes: `app: { … }` moves into `app({ … })` in `extensions`, and the app installs
  `@crossbind/extension-app` for `@crossbind/core-app-host`. The change is breaking.
- **Negative** — The moved code imports crossbind's internals by path, so a change to one of them is a change to the
  host: the re-export module, its test and the companion rule are the seam, and a change of behavior behind a name
  that stays reaches a host released before it.
- **Negative** — A new npm name, which needs a placeholder and a trusted publisher before its first train.
  `@crossbind/core-app-host` stays at its last release, deprecated.
- **Negative** — The runtime environment stays crossbind's: its targets, link and glue still name apps.

## Alternatives considered

- **Keeping `@crossbind/core-app-host`** — `crossbind add` would list `coreAppHost()` by the rule every extension's
  call follows, unless a manifest field named the import, and crossbind's messages would name the package. Rejected
  by the maintainer for the extension's name.
- **The runtime environment as a role too**, so crossbind names no `app` — the targets, link kind, glue outputs,
  runtime script and Docker role through a new contract with one user, about twice the work, and nothing an app's
  developer writes differs. Rejected by the maintainer.
- **Keeping `app` at the config's top level** — the settings of one extension apart from its call, in the only key of
  its kind. Rejected by the maintainer for the call's options.

## See also

- Related ADRs: ADR-0017 (the own host, whose package and settings' key this supersedes), ADR-0019 (the one graph,
  which this extends to the host)
- Related code: `extensions/app/crossbind.extension.js`, `extensions/app/src/{host,crossbind}.js`,
  `core/crossbind/src/utils/appProject.js`
- Reference: `docs/api/app.md`, `docs/api/extensions.md`, `extensions/app/README.md`

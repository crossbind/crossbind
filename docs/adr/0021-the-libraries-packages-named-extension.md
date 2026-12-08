# ADR-0021: Name every package of a library `@crossbind/extension-<library>`

- **Status:** Proposed
- **Date:** 2026-12-08
- **Affects:** the 300 packages under `ports/*/*` (their names, each base package's `general.alias.package`, the iOS
  pods), `scripts/lib/ports.js`, the scripts and workflows that select them, `scripts/site/build-packages-catalog.mjs`,
  `agents/skills/crossbind/scripts/inspect-project.mjs`, the docs, the guide and the skill

## Context

ADR-0019 made a library an extension of the `library` role and kept the libraries' npm names: `@crossbind/port-gdal`,
its platform packages `@crossbind/port-gdal-wasm` to `-win32`, and its standalone packages. Since then the site lists
the libraries among the extensions, at `/extensions/<family>/`, and the app host became `@crossbind/extension-app`
(ADR-0020). The prefix was the last place that called a library a port, a word no page explains, and it reached the
configs: `crossbind add` names the call after the package without its `extension-` prefix, so it listed `portGdal()`
where every page writes `gdal()`.

No one outside the maintainer's own projects depends on the libraries, and only the betas published them, so their
names could change before the first release candidate.

## Decision

Every package of a library takes the prefix of crossbind's other extensions, `@crossbind/extension-<library>`:

- **The base package**, `@crossbind/extension-gdal`, which `crossbind add` installs and lists as `gdal()`, and whose
  name a header import starts with: `@crossbind/extension-gdal/gdal.h`.
- **Its platform packages**, `@crossbind/extension-gdal-wasm` to `@crossbind/extension-gdal-win32`.
- **Its standalone packages**, `@crossbind/extension-gdal-standalone-napi` with an addon package per platform and
  architecture, and `@crossbind/extension-gdal-standalone-wasi`.
- **Its iOS pod**, `crossbind-extension-gdal`.

The repository keeps "port" for the recipe a contributor writes: `scaffold:port`, `build:ports`. A family's folder is
`extensions/<family>`, beside crossbind's other extensions, and is one by its `base/` package; it was `ports/<family>`
until 9 Dec 2026. A script or workflow selects a library's packages by the families there, since crossbind's other
extensions share the prefix. What the betas published keeps its former name: `/packages/` counts a library's tags
under the former name as releases of the package that has the name now.

## Consequences

- **Positive** — One rule names every package an app installs, and the call `crossbind add` lists follows from it.
- **Positive** — A community library follows the same rule: `crossbind-extension-libfoo` is listed as `libfoo()`.
- **Negative** — The standalone packages, which need no crossbind, carry "extension" in their names.
- **Negative** — The prefix no longer tells a library, which carries its upstream license (LGPL-2.1 for iconv), from
  crossbind's own extensions, which are MIT. The library's page and npm name the license.
- **Negative** — 300 new npm names, each needing a placeholder and a trusted publisher before the train that first
  publishes it, and the former names a deprecation after it.
- **Negative** — What builds from npm's channel takes the new names only after that train: the site's demos, the
  playground compiler's pins and samples, and the check that links the published libraries.

## Alternatives considered

- **Keeping `@crossbind/port-*`** — being an extension comes from the role, not the name, and "port" tells a C and C++
  developer the code is upstream's. But the site no longer says port, and `crossbind add` would list `portGdal()`
  unless it learned a second prefix. Recommended first, then rejected once the site had moved.
- **Renaming only what `crossbind add` installs**, the base and platform packages, with the standalone packages kept
  as `port-` — truer for packages that need no crossbind, but every library would carry two prefixes. Rejected by
  the maintainer.

## See also

- Related ADRs: ADR-0019 (libraries as extensions, whose names this supersedes), ADR-0014 (the standalone packages,
  whose names this supersedes), ADR-0020 (the host's package, named by the same rule)
- Related code: `scripts/lib/ports.js`, `core/crossbind/src/actions/addExtension.js` (`importNameOf`),
  `scripts/site/build-packages-catalog.mjs`
- Reference: `docs/api/extensions.md`, `docs/playbooks/new-port.md`

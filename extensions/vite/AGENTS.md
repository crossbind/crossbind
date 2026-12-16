# AGENTS.md — @crossbind/extension-vite

> Vite (and any framework on top of it: Vue, React, Svelte, Solid) integration extension: `crossbind()` in Vite's plugin list stands for its plugin once Vite calls `apply`. Runs `@crossbind/extension-rollup`'s plugin inside and adds Vite-specific dev/preview server wiring.

## What lives here

- `index.js` claims Vite's `apply` call. `src/pageTool.js` resolves the CLI from the project and passes the host and a strict port to the dev server.
- `src/pagePlugin.js` composes Rollup's hooks with Vite's. Its config hook reports the output folder through `api.page.into` before Vite writes, defines `process.env.CROSSBIND_PLATFORM` and excludes replacement modules from optimization.
- `configureServer` reports the resolved base through `api.page.served`. Keep the package header resolver at order `pre` so it runs before Vite checks package exports.

## Key invariants

- **COOP/COEP set in BOTH dev and preview.** If you're tempted to only set them in `configureServer`, don't — production-build smoke tests need preview to be header-correct too. (Discovered the hard way on `e2e/web-vite-multithread`.)
- **`load('/crossbind.js')` links through `api.link`, which runs `force = isSourceNewer(...)`.** Without this, `pnpm dev` after editing native sources outside of an active dev session would serve stale wasm.
- **`handleHotUpdate` source-path rebuild uses `bypassCmake: true`.** CMake re-config is expensive and unnecessary when only `.cpp`/`.c` changed (header structure unchanged). For `.h` we skip this — bridge layout might shift.
- **`paths.native` glob expansion is array-aware.** `existsSync(array)` was a real bug; the inner rollup plugin iterates entries.

## Common pitfalls

- **Forgetting to forward `headers` to preview server.** Vite's preview server is a separate Express-like middleware chain; without `configurePreviewServer`, multithread sites break in `pnpm preview` even though `pnpm dev` works.
- **Returning an array from `plugin(api)`.** Vite has flattened its plugin list before it touches what `crossbind()` gave it, so the plugin is one object: a new piece of behavior is a part, folded into it.
- **Calling `createLib`/`buildWasm` without `force`-aware logic.** `api.link` uses `isSourceNewer` so user edits outside the dev session still get picked up. New code paths that build should go through the api.
- **Touching paths.cli / paths.build absolute strings instead of going through `state.config`.** An integration reaches crossbind through the api `plugin(api)` gets, after `api.ready()`; use it.

## Validation

Strict gate (touches plugin → consumers):

```bash
pnpm run ci:linux:build && pnpm run e2e:dev && pnpm run e2e:prod
```

Plus smoke-test against the canonical Vite examples and E2E fixtures:

```bash
pnpm --filter=@crossbind/example-web-vue-vite run build
pnpm --filter=@crossbind/example-web-vue-vite exec vite preview &
# then open in browser, verify crossOriginIsolated === true (multithread)
```

Multithread-specific check: `e2e/web-vite-multithread/`.

## Reference

- Inner kernel: `extensions/rollup/src/pagePlugin.js`
- The contract: [Integrations](https://crossbind.dev/reference/extension-api/languages/#integrations)
- Setup: [Vite](https://crossbind.dev/guide/vite/)
- Canonical examples and fixtures: `examples/web-{vue,react,svelte}-vite`, `e2e/web-vite{,-multithread}`

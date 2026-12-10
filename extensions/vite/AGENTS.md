# AGENTS.md — @crossbind/extension-vite

> Vite (and any framework on top of it: Vue, React, Svelte, Solid) integration extension: `crossbind()` in Vite's plugin list stands for its plugin once Vite calls `apply`. Runs `@crossbind/extension-rollup`'s plugin inside and adds Vite-specific dev/preview server wiring.

## What lives here

- `crossbind.extension.js` — the descriptor: contract 11, an `integration` with `calls: ['apply']`, which claims Vite's `apply(config, env)` by `env.command`, and `tool`, what `crossbind app` runs.
- `src/tool.js` — that tool: `owns` a project with a `vite.config.*`, `command` runs `vite` or `vite build` (the `vite` command of the package `vite` resolves to, else, as for vite-plus-core, Vite's `cli.js` beside its entry), `options` the names `vite build` takes, which no publisher may take, and `previews`, which stops a preview on a Vite older than 8.1, names Vite by its version, and gives `--outDir <dir> --emptyOutDir` for `--cloud`'s build.
- `src/previewSocket.js` — which socket a preview's dev server opens: Vite's ping on Vite's own socket path, or one with Vite's token, which only a page through the gate holds; `previewPart` hands it to `api.preview.guard`.
- `src/plugin.js` — one plugin object, as `crossbind()` hands one. Its `config` hook awaits `api.ready()`, then picks the parts: Rollup's and the app's dev session (`appDevPart`) in an app build, else a preview's (`previewPart`) where there is one, Rollup's and the web's (`webPart`). Each hook runs every part's in turn or takes the first answer; a preview's `resolveId`, `load` and `configureServer` take `order: 'pre'`, which a getter on the hook object gives once the parts are known.

That's it. The package is intentionally thin; logic that's bundler-agnostic lives in `@crossbind/extension-rollup` and crossbind's integration api.

## Hooks the plugin implements

| Hook | What it does |
|------|--------------|
| `configResolved` | Detects dev vs build (`config.command === 'serve'`); allows `api.dirs.build` in `server.fs.allow` |
| `configureServer` | Adds COOP/COEP middleware **+** rewrites `/crossbind.wasm` and `/crossbind.data.txt` to `@fs/...` paths |
| `configurePreviewServer` | Same COOP/COEP middleware (so `pnpm preview` works for multithread) |
| `load('/crossbind.js')` | Each request to `/crossbind.js` runs `api.link(debug, { prepare: true })` (the dependencies, then `createLib` + `buildWasm`, mtime-aware via `isSourceNewer`; parallel requests share the link in flight); returns the built loader contents |
| `handleHotUpdate` | `api.changed(file)`: on `.h` change → bridge rebuild + buildWasm; on `.cpp`/`.c`/`.cxx` change → source rebuild (force, bypassCmake) + buildWasm; on an app source → its imported headers bind again. Then full-reload. |

The inner rollup plugin handles `transform('.h')` (turn header into JS bridge) and `buildStart` (`addWatchFile` for native sources).

In app mode (`isAppBuild()`: a run of `crossbind app`, or `target.runtimeEnv: 'app'`; macOS, Linux, Windows, iOS and Android for now) the parts are Rollup's and `appDevPart`, and nothing builds wasm. `appDevPart` runs crossbind's app dev session (`api.app.dev`, `extensions/app/src/integration/appDevSession.js`). Once the dev server listens, the session builds the app host for this machine, or with `CROSSBIND_APP_PLATFORM=ios` for the iOS Simulator (`openInSimulator`) or for the iPhone or iPad `CROSSBIND_APP_DEVICE` names (`buildForIosDevice`, `openOnIosDevice`; its `config` hook picks the device and sets `server.host` to the Mac's address the device reaches, on its cable or the local network, unless Vite's `--host` names one, and the app opens its own `http://localhost:<port>/`, which its debug host relays to the address `CROSSBIND_APP_DEV_SERVER` names, from `iosDeviceAppEnv`), and with `android` for the attached device's ABI (`buildApk` packages a debug APK in one android-app container for the session, `openOnDevice` installs it), and opens the app on the server's URL; it serves the page runtime at `/crossbind.js`, rebuilds on native or page-import changes and reopens the app only when the build changed, and closing the window, or the app on the Simulator or device, ends the dev server. Its watcher leaves crossbind's own directories out, where Gradle writes as it builds. Check it with `examples/desktop-app` and `e2e/desktop-app`; the contract is [The tool](https://crossbind.dev/reference/cli/app/#tool).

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

- Inner kernel: `extensions/rollup/src/plugin.js`
- The contract: [Integrations](https://crossbind.dev/reference/extension-api/languages/#integrations)
- Setup: [Vite](https://crossbind.dev/guide/vite/)
- Canonical examples and fixtures: `examples/web-{vue,react,svelte}-vite`, `e2e/web-vite{,-multithread}`

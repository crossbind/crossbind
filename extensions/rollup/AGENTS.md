# AGENTS.md — @crossbind/extension-rollup

> `crossbind()`'s plugin for Rollup and Rolldown **and** the inner kernel of the Vite extension's plugin. Bundler-agnostic logic lives here; bundler-specific glue (Vite dev server, etc.) lives one level up.

## What lives here

- `index.js` claims the first read of `options`. `src/pageTool.js` lists every Rollup and Rolldown config it finds and builds with the selected name and `-c`. Crossbind handles watching when the tool has no dev server.
- `src/pagePlugin.js` checks the folders in `options` and `outputOptions` before writing and calls `api.page.written` in `writeBundle`. Rollup uses the page's replacements and platform in `resolveId` and `transform`. Under Vite the platform is already defined.
- A page includes all files the tool left in that directory. Use a dedicated folder and clean it when old assets could be picked up.

## Invariants

- **`paths.native` is an array.** The outer Vite plugin assumed this years ago; this plugin must too. `existsSync(array)` returns false silently — always iterate entries before testing each one.
- **`force = isSourceNewer(target)`** in `api.link`. Skips rebuild when artifacts are newer than every native source; bypasses cache when not.
- **The api's bridge set accumulates across `transform` calls.** One api for a project's plugins; `api.link` reads the union.

## Common pitfalls

- **Forgetting to call `addWatchFile` per native dir.** Watch mode silently skips edits → users think `pnpm rollup -w` is broken.
- **Returning `external: true` for `crossbind` in some configs and `false` in others.** Inconsistency makes Vite's HMR vs prod build behave differently.
- **Emitting `crossbind.js`/`crossbind.wasm` to a custom path.** Consumers (including Vite) expect `crossbind.js`, `crossbind.wasm`, `crossbind.data.txt` at the bundle root, and `crossbind/licenses` reads `crossbind-licenses.json` there. Don't rename without updating the loader.
- **Re-running `buildWasm` without `force` semantics.** Cache-shortcut bugs land here; always go through `isSourceNewer`.
- **Calling `state.config.paths.cli/...` directly with hardcoded sub-paths.** Use the integration api (`api.link`, `api.transform`, `api.outputs`, …); it survives asset reorgs.

## Validation

Touching this plugin propagates to:

- `extensions/vite` (runs it) — all affected Vite examples and E2E fixtures must keep working.
- Anyone using Rollup or Rolldown standalone (rare), and `crossbind app` on either.

Strict gate:

```bash
pnpm run ci:linux:build && pnpm run e2e:dev && pnpm run e2e:prod
```

Targeted Vite smoke (since this plugin's biggest consumer is the Vite extension):

```bash
pnpm --filter=@crossbind/example-web-vue-vite run build
pnpm --filter=@crossbind/e2e-web-vite-multithread run build
```

The tool and its watch:

```bash
pnpm --filter crossbind exec vitest run test/appTools.test.js test/bundlerRuns.test.js
node e2e/app-tools/run.mjs rollup rolldown   # macOS: crossbind build -p macos and crossbind app dev
```

## Reference

- Outer Vite plugin: `extensions/vite/`
- Plain Rollup and Rolldown run through `crossbind()`: `core/crossbind/test/bundlerRuns.test.js`
- Tool selection and command lines: `core/crossbind/test/appTools.test.js`
- Standalone setup: [Rollup](https://crossbind.dev/guide/rollup/)
- Vite setup: [Vite](https://crossbind.dev/guide/vite/)
- Force-rebuild trigger: `core/crossbind/src/actions/isSourceNewer.js`

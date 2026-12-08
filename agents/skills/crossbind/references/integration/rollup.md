<!-- GENERATED from docs/playbooks/integration/rollup.md by scripts/build-agent-skill.mjs. Do not edit. -->

# Integration — Rollup or Rolldown (standalone)

> Persona 2 sub-playbook. The user's project uses Rollup or Rolldown directly (not via Vite). Detection: `rollup` or `rolldown` in deps, `rollup.config.{js,mjs,ts}` or `rolldown.config.{js,mjs,ts}` at root, no `vite`/`webpack`/`@rspack/*`.

> **Most users want the Vite playbook**, not this one. Vite runs Rollup's plugin hooks, and crossbind's Vite plugin runs its Rollup one inside. Use this playbook only when the project authors a JS library/CLI directly with Rollup (not building an app).

## Goal

Add `crossbind()` to a Rollup config so:

- Rollup's `transform` hook handles `.h` files (generates the JS bridge).
- `generateBundle` runs `crossbind build` and emits `crossbind.js` + `crossbind.wasm` as Rollup assets.
- Rollup watch mode rebuilds wasm when native sources change.

## When to use

- Standalone Rollup (no Vite / Webpack / Rspack).
- Library output (`format: 'esm' | 'cjs' | 'umd'`), not an app bundle.
- Rare in app development; common for SDK / CLI authors.

## Files involved

| File | Role |
|------|------|
| `package.json` | + `crossbind` (devDependency), optional `@crossbind/extension-<name>` |
| `rollup.config.{js,mjs,ts}` or `rolldown.config.{js,mjs,ts}` | Add `crossbind()` to `plugins` |
| `crossbind.config.js` *(new at root)* | Project-level crossbind config |
| `src/native/` *(only if user wraps own C++)* | `.h` + `.cpp` source |

## Commands

```bash
pnpm add -D crossbind@beta
pnpm add @crossbind/extension-<name>@beta     # optional

# Build
pnpm rollup -c

# Watch
pnpm rollup -c -w
```

Rolldown takes the same `crossbind()`, in `rolldown.config.js`, with `pnpm rolldown -c` and `pnpm rolldown -c -w`. It
resolves packages itself, so it needs no node-resolve plugin.

## Reference config

```js
import crossbind from 'crossbind';

export default {
    input: 'src/index.js',
    output: { file: 'dist/index.js', format: 'esm' },
    plugins: [
        crossbind(),
    ],
};
```

What the plugin gives you:

- `resolveId('crossbind')` — externalizes / resolves the crossbind loader to the freshly built file.
- `transform('.h')` — converts header files into JS bridge code (Embind/SWIG output).
- `buildStart` — adds `state.config.paths.native/**` to Rollup's watch list (via `addWatchFile`).
- `generateBundle` — runs `crossbind build` (mtime-aware: skips when artifacts are newer than sources) and emits `crossbind.js`, `crossbind.wasm`, `crossbind.data.txt` as bundle assets.

## No dev server (Rollup only)

Standalone Rollup doesn't have a dev server. If the user needs hot reload, they almost certainly want **Vite** instead. Suggest switching to Vite (which uses Rollup under the hood) for app-style projects:

> If you're building an app (not a library), Vite gives you Rollup + a dev server + COOP/COEP automation — see `docs/playbooks/integration/vite.md`.

## As an app's page

`crossbind app build` runs `rollup -c`, or `rolldown -c` for a project with a `rolldown.config.js`, and makes a desktop
or mobile app of the page (see `docs/playbooks/integration/desktop-app.md`); `crossbind app dev` serves the page itself,
which the tool's own watch rebuilds, and opens the app on it. The watch takes its options from the config alone, as
`rollup -c` or `rolldown -c` loads it, a Rolldown config's function too, and its outputs must go to one folder, the
page's.
Under plain Rollup or Rolldown the plugin writes the app's platform where the page reads
`process.env.CROSSBIND_APP_PLATFORM`, and `undefined` in the web build of a page an app shares.

## Multithread → COOP/COEP

If the user picks `runtime: 'mt'` in `crossbind.config.js`, the resulting library still needs COOP/COEP headers wherever it runs. Since Rollup just outputs the bundle, **the consuming app** must serve those headers — same matrix as the Vite playbook.

## Validation

- [ ] `pnpm install` succeeds.
- [ ] `pnpm rollup -c` runs without errors.
- [ ] `dist/` contains the user's bundle plus `crossbind.js`, `crossbind.wasm`.
- [ ] Watch mode picks up native source changes (`pnpm rollup -c -w`, edit a `.cpp`, see rebuild log).
- [ ] Library consumer can `import { initNative } from '<the lib>'; await initNative(); Module.fn(...)`.

## Common pitfalls

- **Using rollup standalone when you want an app.** Switch to Vite. Faster, has dev-server, COOP/COEP automation.
- **Missing `paths.native` in `crossbind.config.js`.** Watch list is empty → `.cpp` edits don't trigger rebuild. Default `src/native/` works; override only if you've moved sources.
- **Output format `iife` or `umd` for a library used by Node.** Choose `esm`/`cjs` — the crossbind loader expects standard module semantics.
- **Bundling `crossbind` itself into the library output.** The plugin externalizes `/crossbind.js` so the consumer fetches the actual built script. Don't mark crossbind as bundled.
- **Trying to add a dev-server middleware.** Rollup doesn't have one. Use Vite.

## Reference

- Plugin source: `extensions/rollup/src/plugin.js`, which `crossbind()` stands for once Rollup reads its `options` hook
- Run inside: `extensions/vite/src/plugin.js`
- No standalone Rollup example exists in this repo; `core/crossbind/test/bundlerRuns.test.js` runs plain Rollup and Rolldown through `crossbind()`, `e2e/app-tools/rollup` and `e2e/app-tools/rolldown` build apps with each, and the Vite examples and fixtures run the plugin inside Vite's.

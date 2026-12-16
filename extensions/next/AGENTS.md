# AGENTS.md — @crossbind/extension-next

> Next.js integration extension, for Next 16 and later, under Turbopack (its default) and webpack. Next has no plugin
> list, so the app writes `crossbind(nextConfig)`, and this extension's integration `wraps` it.

## What lives here

- `crossbind.extension.js` — the descriptor: contract 11, an `integration` whose `wraps` takes an object or function
  config while Next's CLI runs (`NEXT_RUNTIME` is set before Next loads its config), and whose `wrap` is `src/wrap.js`.
- `src/wrap.js` — returns the config Next calls with its phase (`config(phase, { defaultConfig })`, awaited).
- `src/loader.cjs` — the loader for headers and `.rs` files under both bundlers.
- `src/tool.js` — what `crossbind app` runs for a project with a `next.config.*`: `next dev`, on the port of crossbind's
  own app session (`devArgs`: `--port`, `--hostname` for an iPhone or iPad), and `next build`, whose export crossbind
  puts into the apps once it has ended (`page`: `{ dir: 'out', apps: 'dist' }`), as every `next build` empties `out/`.
  `previews` names Next.js by its version; `crossbind app preview --cloud` uploads the export from `out/`.
- `src/platform.cjs` — in a preview, Turbopack's loader for the sources that read `process.env.CROSSBIND_APP_PLATFORM`,
  which it replaces with the code that reads the device's platform, as Next writes a define's value as JSON alone.

## What the wrapped config adds

| Where | What it does |
|-------|--------------|
| `turbopack.rules` | `*.h`, `*.i`, `*.rs` (and the config's own extensions) through the loader, `as: '*.js'` |
| `turbopack.rules` (preview) | Sources that read `process.env.CROSSBIND_APP_PLATFORM` (a `content` condition) through `src/platform.cjs` |
| `turbopack.rules` (not `next dev`) | `core.js` under `crossbind/src/licenses/` through `src/licenses.cjs`, which stops the build naming `next build --webpack`: Turbopack says nothing of the modules a build holds |
| `turbopack.resolveAlias` | Each `cargo:` import, dependency header and Rust package the app's sources name, to its file, relative to the project, and `crossbind/app` to the app host's page api (`api.pageApi()`); in a preview `crossbind/app` and `crossbind/app/core` to the preview's module (`api.preview.moduleFile()`); `crossbind/licenses` to the module that reads the list where the glue is (`api.licensesModule({ base, atBase: true })`) |
| `webpack(config, context)` | The same loader in `module.rules`, and a `NormalModuleReplacementPlugin` that replaces named imports, `crossbind/app` and `crossbind/licenses` among them, as they come; in a preview the client's `DefinePlugin` of the device's platform; in a build the client's `collectPageFiles` (`@crossbind/extension-webpack/plugin`), which writes `crossbind-licenses.json` into `<distDir>/static/crossbind/` as the client's compilation ends, in the process that compiles, which a build worker may be |
| `rewrites` (dev only) | `/_crossbind/:file` to crossbind's own server, which links and serves the debug glue as the page asks; an app's glue it serves unlinked, as the app's session builds the host |
| `headers` (mt only) | COOP/COEP on every route, but in an app's run, whose page the app host serves |
| `output` (app build, preview build) | `'export'`; another `output`, or a `distDir` of the config's own, which would move the export, stops the build naming the fix |
| `compiler.define` | `process.env.CROSSBIND_APP_PLATFORM`: an app's platform, which Next writes as JSON, or in the web build of a project with the app host `undefined`, which Next writes as undefined, so the apps' code leaves the bundle; none in a preview, whose platform the rules above and the webpack hook read |
| `compiler.runAfterProductionCompile` | The release link (`allBridges`), and the glue into `<distDir>/static/crossbind/`; in an app build `app.build()` in place of the link, after `app.check()` ran before the dependencies compiled |

## Why it is shaped so

- **Turbopack's loaders run in processes of their own**, with options that are plain JSON: the loader makes an api from
  `api.workerModule`, as Metro's transformer does. Turbopack waits 5 minutes for a loader's answer, so the loader only
  transforms; a slow first header in each process (the import scan) once made it time out.
- **Turbopack has no resolver hook**: the aliases are read from `api.appImports()` as Next loads the config, so a new
  named import needs a restart under `next dev`, and an import in a comment names nothing. webpack reads `cargo:` and
  `conan:` as URL schemes before any alias, which is why its hook replaces requests instead.
- **The glue is at the module's base, not webpack's public path** (`transform(…, { atBase: true })`): Next serves only
  its chunks under `/_next/`, and the static files under `/_next/static`.
- **Links run after transforms**: a loader that linked while other loader processes still wrote `cargo:` bridge crates
  built a broken super-crate. `next dev` links on the glue's request instead, and `next build` after its compile.
- **The release target binds and resolves in either phase**: a port ships release prebuilts, which a debug link reads.

## Validation

```bash
pnpm --filter crossbind test
pnpm --filter @crossbind/e2e-web-next run build && pnpm --filter @crossbind/e2e-web-next run e2e:prod
pnpm --filter @crossbind/e2e-web-next run e2e:dev
node e2e/app-tools/run.mjs next   # macOS: crossbind build -p macos and crossbind app dev
```

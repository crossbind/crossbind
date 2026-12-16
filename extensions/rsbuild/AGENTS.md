# AGENTS.md — @crossbind/extension-rsbuild

> Rsbuild integration extension, for Rsbuild 2. Rsbuild calls a plugin's `apply(config, { action })` before its
> `setup(api)` when `apply` is a function, and `crossbind()` has one, so the integration claims that call, and `setup`
> with Rsbuild's api for a run without an action.

## What lives here

- `crossbind.extension.js` — the descriptor: contract 11, an `integration` with `calls: ['apply', 'setup']` and `tool`.
- `src/plugin.js` — `rsbuildPlugin(api)`, whose `apply` answers true for each action.
- `src/tool.js` — what `crossbind app` runs for a project with an `rsbuild.config.*`: `rsbuild dev`, on the port of
  crossbind's own app session (`devArgs`: `--port`, `--strict-port`, `--host` for an iPhone or iPad), and
  `rsbuild build`. `previews` names Rsbuild by its version and gives `--dist-path <dir>` for `crossbind app preview
  --cloud`'s build; the preview's own steps are the webpack plugin's.

## What `setup` adds

| Where | What it does |
|-------|--------------|
| `modifyRspackConfig` | For a web environment, crossbind's webpack plugin (`@crossbind/extension-webpack/plugin`), which builds the page on Rspack |
| `server.headers` | COOP/COEP, on the dev and preview servers |
| `server.setup` (dev) | The middleware that links and serves the debug glue, `api.serve(debug, { isolate: true })`, in front of Rsbuild's own |
| `dev.watchFiles` | `api.nativeDirs()`, reloading the page after a native source changes; not in an app's session, which opens the app anew instead |
| `output.cleanDistPath`, `onBeforeBuild` | In an app build whose project leaves `cleanDistPath` out (read from `getRsbuildConfig('original')`), off, and crossbind empties the dist folder itself on the first build, keeping the other platforms' apps |

The app's own steps, `crossbind/app`, the platform's define, `app.check()`, `app.build()` and `app.publish()`, are the
webpack plugin's, which runs on Rsbuild's Rspack.

The webpack plugin's `devServer` part is for webpack-dev-server, which Rsbuild's server is not: it reads none of it.

## Validation

```bash
pnpm --filter crossbind test
pnpm --filter @crossbind/e2e-web-rsbuild run build && pnpm --filter @crossbind/e2e-web-rsbuild run e2e:prod
pnpm --filter @crossbind/e2e-web-rsbuild run e2e:dev
node e2e/app-tools/run.mjs rsbuild   # macOS: crossbind build -p macos and crossbind app dev
```

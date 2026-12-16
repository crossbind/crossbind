# AGENTS.md — @crossbind/extension-rsbuild

> Rsbuild integration extension, for Rsbuild 2. Rsbuild calls a plugin's `apply(config, { action })` before its
> `setup(api)` when `apply` is a function, and `crossbind()` has one, so the integration claims that call, and `setup`
> with Rsbuild's api for a run without an action.

## What lives here

- `index.js` claims Rsbuild's `apply` or `setup`. `src/pageTool.js` supplies the build and dev commands.
- `src/pagePlugin.js` adds the shared webpack plugin to web targets. Rsbuild reports its own server base through `api.page.served`. Pass `reportPath: false` to the webpack plugin so Rspack cannot overwrite it.
- Preserve the project's clean settings. Pass the output folder through `api.page.into` and attach the glue middleware only to the dev server. Watch the native directories for a page reload.

## Validation

```bash
pnpm --filter crossbind test
pnpm --filter @crossbind/e2e-web-rsbuild run build && pnpm --filter @crossbind/e2e-web-rsbuild run e2e:prod
pnpm --filter @crossbind/e2e-web-rsbuild run e2e:dev
node e2e/app-tools/run.mjs rsbuild   # macOS: crossbind build -p macos and crossbind app dev
```

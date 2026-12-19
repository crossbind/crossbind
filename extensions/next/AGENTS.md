# AGENTS.md — @crossbind/extension-next

> Next.js integration extension, for Next 16 and later, under Turbopack (its default) and webpack. Next has no plugin
> list, so the app writes `crossbind(nextConfig)`, and this extension's integration `wraps` it.

## What lives here

- `index.js` wraps Next's config while its CLI sets `NEXT_RUNTIME`. `src/pageTool.js` supplies the Next commands.
- `src/pagePlugin.js` prepares the page, delegates loaders to `src/loader.cjs` and passes the page ID to workers. `src/pagePlatform.cjs` replaces platform reads under Turbopack. webpack uses DefinePlugin.
- A page built for an output uses static export. Dev reports `basePath` with the configured trailing slash. Preserve user rules, aliases, headers and after-compile callbacks.
- Only the client webpack compilation can report which chunks contribute to the license list. `src/licenses.cjs` tells a Turbopack user how to rerun the build with webpack.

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

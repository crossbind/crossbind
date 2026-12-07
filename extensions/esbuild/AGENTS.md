# AGENTS.md — @crossbind/extension-esbuild

> esbuild **and Bun** integration extension. Each calls a plugin's `setup(build)` first, with the build's options in
> `build.initialOptions` (Bun 1.2.22 or later, which has `onEnd`), and `crossbind()` stands for this plugin from then on.

## What lives here

- `crossbind.extension.js` — the descriptor: contract 11, an `integration` with `calls: ['setup']`, which claims a
  `setup` whose argument has `initialOptions` and `onLoad`.
- `src/plugin.js` — `esbuildPlugin(api)`.

## What `setup` does

`setup` awaits `api.ready()` and `api.prepare(release)` before it registers any hook: Bun starts its first build before
an async `setup` settles. Then:

| Hook | What it does |
|------|--------------|
| `onStart` | `api.prepare(release)` again, for a rebuild |
| `onResolve` | A `cargo:` import, a dependency's header and a Rust package's name become their files |
| `onLoad` | Headers, `.i` modules and `.rs` files become modules (`api.transform`), watching the app's sources and the native files |
| `onResolve` (`crossbind/app`) | The app host's page api (`api.pageApi()`), where the project has the app host; in a preview `crossbind/app` and `crossbind/app/core` the preview's module (`api.preview.moduleFile()`) |
| `onResolve` (`crossbind/licenses`) | The module that reads the list at the public path, or the root (`api.licensesModule()`) |
| `onEnd` | `api.link(release)`, and the glue beside the build's output (`outdir`, or `outfile`'s folder), or where `crossbind.config.js` names, which in a preview `api.preview.served(dir)` names to `crossbind app preview`; in an app build, unless the build failed, `app.build()`, the glue there and `app.publish(dir)` in place of the link. Then `api.licenses(files, { dir })` with the metafile's inputs that put bytes in an output, resolved from `absWorkingDir` or the working directory, but a plugin namespace's; a page that imports `crossbind/licenses` with no folder to write to stops the build |

Before the hooks, `setup` defines `process.env.CROSSBIND_APP_PLATFORM`, an app build's platform or `undefined` in the
web build of a project with the app host, or in a preview `globalThis.__crossbind_device.platform`, the device's as the
page runs, a dotted name as esbuild's define takes, in `initialOptions.define` and, for Bun, which reads its own config's define
and not the initial options', in `build.config.define`, and turns `metafile` on in both; an app build then awaits `app.check()`, and stops where the
build writes its page to no folder. No integration finds an esbuild or Bun script by a config file, so `crossbind app
build` runs the one `crossbind.config.js`'s `app({ build })` names.

esbuild refuses a plugin with a key it does not know, which is why the core's `crossbind()` lists only `name` before a
tool's first call.

## Validation

```bash
pnpm --filter crossbind test
pnpm --filter @crossbind/e2e-web-esbuild run build && pnpm --filter @crossbind/e2e-web-esbuild run e2e:prod
```

# AGENTS.md — @crossbind/extension-esbuild

> esbuild **and Bun** integration extension. Each calls a plugin's `setup(build)` first, with the build's options in
> `build.initialOptions` (Bun 1.2.22 or later, which has `onEnd`), and `crossbind()` stands for this plugin from then on.

## What lives here

- `index.js` claims the tool's `setup` call. The project supplies its build command through `page`.
- `src/pagePlugin.js` reports the output folder before writing. Set the platform define and enable metafiles in both esbuild's initial options and Bun's own config. Use the working directory to resolve the paths the metafile lists.
- `onLoad` watches native inputs and sources whose imports determine the bindings. `onEnd` skips a failed build and reports success only after linking, writing the glue and collecting licenses. A page that requests the list needs an output folder.

esbuild refuses a plugin with a key it does not know, which is why the core's `crossbind()` lists only `name` before a
tool's first call.

## Validation

```bash
pnpm --filter crossbind test
pnpm --filter @crossbind/e2e-web-esbuild run build && pnpm --filter @crossbind/e2e-web-esbuild run e2e:prod
```

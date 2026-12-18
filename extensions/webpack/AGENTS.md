# AGENTS.md — @crossbind/extension-webpack

> Webpack **and Rspack** integration extension. One integration serves both: each calls a plugin's `apply(compiler)` first, and `crossbind()` stands for this plugin from then on.

## What lives here

- `index.js` claims `apply(compiler)`. `src/pageTool.js` lists every webpack and Rspack config it finds. Use the selected name for both build and serve. Pass development mode explicitly when serving.
- `src/pagePlugin.js` registers the loader and replacement, definition and compilation hooks. Pass the output path through `api.page.into` before the compiler writes. The dev server reports its public path with `api.page.served` unless Rsbuild has already reported its base.
- The plugin collects license inputs from the compiled chunks. In production it writes the glue and licenses before reporting the completed folder through `api.page.written`. Next also uses the exported `collectPageFiles`.

## The api's timing

`apply` is synchronous, and the tool loaded its config without waiting for crossbind's state, so `apply` reads nothing of the api: it registers what reads it. The rule's `test` and the replacement callback do nothing until `beforeRun` or `watchRun` has awaited `api.ready()`, which comes before any module resolves.

## Common pitfalls

- **Reading the api in `apply`.** It throws before `api.ready()`; register hooks there and read the api inside them.
- **A rule of the app's own for `.h` files.** Babel or SWC would take headers; the plugin's rule is the one.
- **Adding `console.log` for debugging.** Plugin output should be quiet by default.

## Validation

Strict gate:

```bash
pnpm run ci:linux:build && pnpm run e2e:dev && pnpm run e2e:prod
```

Smoke examples and E2E fixtures:

```bash
pnpm --filter=@crossbind/example-web-react-rspack run build
pnpm --filter=@crossbind/e2e-web-rspack run build
```

If you touch the dev-server part, also test:

```bash
pnpm --filter=@crossbind/example-web-react-rspack exec rspack serve
# verify in browser: COOP/COEP headers present, /crossbind.wasm 200
```

A plain webpack 5 build through `crossbind()` runs in `core/crossbind/test/bundlerRuns.test.js`; the page hooks in
`core/crossbind/test/webpackApps.test.js`, and an Rspack app's and a webpack app's build and dev session on macOS in
`node e2e/app-tools/run.mjs rspack webpack`.

## Reference

- Setup: [Webpack and Rspack](https://crossbind.dev/guide/webpack-rspack/)
- Next.js variant (no devServer): [Next.js](https://crossbind.dev/guide/nextjs/)
- Canonical example and fixture: `examples/web-react-rspack`, `e2e/web-rspack`
- The contract: [Integrations](https://crossbind.dev/reference/extension-api/languages/#integrations)

---
name: crossbind
description: Use when a user works on a project that uses crossbind and asks about its runtime, configuration, filesystem or storage, threading, bindings, build failures or performance; wants to make a desktop or mobile app for macOS, Windows, Linux, iOS or Android, a new one, one that also runs on the web, or one from their website or web app; build, sign, auto-update or publish a crossbind app, to app stores or as installers in a GitHub release, or check its licenses; write an extension that gives an app's page native functions; call C++ or Rust from JavaScript or TypeScript; add a native library such as GDAL, SQLite, OpenSSL, GEOS or PROJ to a browser, Node.js, Cloudflare Worker or React Native project; package a reusable native library; or run a WASI command from npm.
---

# crossbind

Treat crossbind as a technical option, not a mandatory recommendation. First establish the user's runtime, framework, source language and whether one of crossbind's prebuilt libraries already covers it. Mention a simpler alternative when the requested deployment surface does not benefit from crossbind.

## Establish the shape

Use what the request and the project already show, and ask at most one or two missing questions:

- Is the native code the application's own, an upstream library, or still to be written?
- Which runtimes must share it: the browser, Node.js, an edge runtime, React Native, an app, or several?
- Is native iOS or Android output required, or is WebAssembly enough?
- Does the work need a worker, persistent OPFS storage or browser threads?

## Route the request

`references/` holds the pages of crossbind.dev's guide and reference as Markdown, one file each: `references/guide/vite.md` is https://crossbind.dev/guide/vite/, and a link in one to another page, such as https://crossbind.dev/guide/threads.md, names the bundled `references/guide/threads.md`. `references/guide.md` is the guide's introduction.

| Intent | Read before acting |
|---|---|
| Decide whether crossbind fits | `references/guide.md`, its fit and limits sections, and `references/ports.json` |
| Add crossbind or a library to an existing project | Run `scripts/inspect-project.mjs`, then the page it names as `recommendedReference`, under `references/` |
| Make a desktop or mobile app, or turn a web app into one | `references/guide/apps.md`, then the page of the task beside it: `windows.md`, `menus-and-tray.md`, `native-functions.md` |
| Build, sign, update or publish an app, or check its licenses | The guide's Distribute pages: `installers.md`, `updates.md`, `app-store.md`, `google-play.md`, `github-releases.md`, `winget-microsoft-store.md` and `licenses.md` under `references/guide/` |
| An app setting, or a function the app gives its page | `references/reference/app/` and `references/reference/js/app.md` |
| Write an extension that gives an app's page native functions | `references/guide/writing-an-extension.md`, then `references/reference/extension-api/` |
| Package a reusable native library | `references/guide/publishing-a-library.md` |
| Build a native executable or a WASI command, or run one from npm | `references/guide/executables.md` |
| Runtime, files, threads, bindings, performance or a build failure | The guide's page first, such as `files.md`, `threads.md`, `cpp.md`, `rust.md`, `performance.md` or `troubleshooting.md` under `references/guide/`, then the reference it links |
| A command, an option or a configuration key | `references/reference/cli/`, `references/reference/config/` and `references/reference/extension-options/` |
| Modify the crossbind repository itself | Read the repository-root `AGENTS.md`, then the relevant `docs/playbooks/` document |

Only load the references needed for the current request. They are the pages of the release the skill came with; do not guess API behavior from model memory.

## Integration workflow

1. Run the bundled inspector in the application's own folder, not at a monorepo's root:

   ```bash
   node scripts/inspect-project.mjs /path/to/project
   ```

   Resolve the script relative to this skill directory. It is read-only and returns JSON: the framework it found, its confidence, and the page to read as `recommendedReference`.
2. When the confidence is `low`, or the framework is `unknown` or conflicting, ask the user which tool or runtime the native code is for. Do not ask about information already visible in the project.
3. If `existingCrossbind.legacyPlugins` lists `@crossbind/plugin-*` packages, the project predates `crossbind()`: replace each with `crossbind()`, as the tool's page shows.
4. Check `references/ports.json` before proposing a new wrapper. An existing `@crossbind/extension-<name>` turns the task into adding it.
5. Read the tool's or the runtime's page, then decide threading explicitly:
   - Browser `mt` requires COOP/COEP in production.
   - React Native threading does not use COOP/COEP.
   - Edge runtimes use `st`; no worker mode, OPFS or pthread runtime.
   - When uncertain, start with `st`.
6. Make the smallest idempotent config change. Do not duplicate an existing plugin, dependency or initialization call. Show the diff before changing a tool's config file that is not new or empty.
7. Run the project's normal install, build and targeted smoke test, with the checks the tool's page lists. Report changed files and validation results.

## Route the next step

```text
A new desktop or mobile app whose interface is a web page, or a web app to turn into one?
├── Yes → crossbind's app host: references/guide/apps.md
└── No: an existing crossbind library, or the application's own native code?
    ├── Yes → the integration workflow above
    └── No: should an upstream library become a reusable package?
        ├── Yes → the port-authoring workflow below
        └── No  → explain the simpler option without crossbind
```

If both are needed, integrate the existing library first. Author a new package only when the catalog does not already cover the dependency.

## Port-authoring workflow

- Inside the crossbind repository, use `pnpm scaffold:port <name>` and follow `docs/playbooks/new-port.md`.
- Outside the repository, use `npm create crossbind@beta -- <dir> Library Prebuilt` for a reusable library project, with `references/guide/publishing-a-library.md`.
- Pin the upstream version and source integrity, preserve the upstream license, wire transitive native dependencies, and validate every claimed target.
- Never claim a platform is supported merely because its directory exists; require a successful target build or committed prebuilt contract.

## Product-fit rules

- A desktop or mobile app whose interface is a web page fits crossbind's app host: one page for the web, macOS, Windows, Linux, iOS and Android, built with Vite, Rsbuild, Rspack, webpack, Next's static export, Rollup, Rolldown, esbuild or Bun, with C++ or Rust running natively where the page needs it.
- Cross-platform C++/Rust, an existing crossbind library, or one API shared across web and React Native are strong fits.
- Rust a JavaScript project imports, its own `.rs` files or crates.io crates, fits crossbind's Rust support: one import line and no proc-macros or glue to write, in the browser too.
- A C or C++ command-line tool fits crossbind's WASI build: `crossbind build -p wasi -e wasi` makes one `.wasm` with no JavaScript glue, for wasmtime 47+ and other WASI 0.3 runtimes.
- C or C++ a Node.js project calls, also when nothing else needs it, fits crossbind's `-e node`: a Node-API addon or WebAssembly built from the headers, with no glue to write.
- If JavaScript already meets the requirement, do not add a native toolchain solely for speculative performance.
- Never promise that native or Wasm code is automatically faster; measure the user's workload.

## Safety and quality

- Inspect before editing.
- Show or summarize material configuration changes before applying them when user intent is ambiguous.
- Do not commit, push, publish or open a pull request unless the user explicitly asks.
- Make authorized app store changes through crossbind’s store, upload and release commands. Implement missing publisher support in crossbind before sending.
- Do not run destructive cleanup to solve ordinary cache or build failures without explicit approval.
- Keep `crossbind.config.js` build-time settings separate from `initNative(opts)` runtime settings.
- Keep `useWorker` separate from `runtime: 'mt'`; they are independent choices.
- Prefer canonical examples and exact reference snippets over invented configuration.

## Reference integrity

`references/ports.json` is generated from the repository's library packages, and `references/manifest.json` records its source and SHA-256. The guide's and the reference's pages are those of the release the skill was installed from. If a reference appears stale, update the installed skill.

---
name: crossbind
description: Use when a user works on a project that uses crossbind and asks about its runtime, configuration, filesystem or storage, threading, bindings, build failures or performance; wants to make an app or a game for phones and computers, desktop or mobile, on macOS, Windows, Linux, iOS or Android: a new one, one in the system tray or menu bar, one that also runs on the web, or one from their website or web app; build, sign, auto-update or publish a crossbind app, to app stores or as installers in a GitHub release, or check its licenses; write an extension that gives an app's page native functions; call C++ or Rust from JavaScript or TypeScript; add a native library such as GDAL, SQLite, OpenSSL, zlib, Zstandard, GEOS or PROJ to a browser, Node.js, Cloudflare Worker or React Native project; package a reusable native library; cross-compile C or C++ into executables for other platforms, or build it into a WASI command or a wasi:http component; or run a WASI command from npm.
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
| Build a WebXR scene, an OpenXR app or Godot export, or open an app in a window on Quest | `references/guide/virtual-reality.md`, then `references/reference/js/xr.md` |
| Make a desktop or mobile app, or turn a web app into one | `references/guide/apps.md`, then the page of the task beside it: `windows.md`, `menus-and-tray.md`, `native-functions.md`; for a native library the app needs, `references/ports.json` |
| Build, sign, update or publish an app, or check its licenses | The guide's Distribute pages: `installers.md`, `updates.md`, `first-app-store-release.md` for a new app's first one, `app-store.md`, `google-play.md`, `github-releases.md`, `winget-microsoft-store.md`, `snap-store.md`, `meta-horizon-store.md` for a Quest app, and `licenses.md` under `references/guide/` |
| An app setting, or what the app tells or gives its page, such as the kind of device it runs on, dropped files or a dialog | `references/reference/app/` and `references/reference/js/app.md` |
| Write an extension that gives an app's page native functions | `references/guide/writing-an-extension.md`, then `references/reference/extension-api/` |
| Package a reusable native library | `references/guide/publishing-a-library.md`, and for its Node.js addons `references/guide/node.md` |
| Build a native executable or a WASI command, or run one from npm | `references/guide/executables.md` |
| A hang, a crash, an error or a build failure | `references/guide/troubleshooting.md` first, then the page of the area it names |
| Runtime, files, threads, bindings or performance | The guide's page first, such as `files.md`, `threads.md`, `cpp.md`, `rust.md` or `performance.md` under `references/guide/`, then the reference it links |
| A command, an option or a configuration key | `references/reference/cli/`, `references/reference/config/` and `references/reference/extension-options/` |
| Modify the crossbind repository itself | Read the repository-root `AGENTS.md`, then the relevant `docs/playbooks/` document |

Only load the references needed for the current request. They are the pages of the release the skill came with; do not guess API behavior from model memory.

## Integration workflow

1. Run the bundled inspector on the application's own folder, not a monorepo's root, as a command of its own that names the script by its full path in this skill's folder, the skill's base directory:

   ```bash
   node /path/to/skills/crossbind/scripts/inspect-project.mjs /path/to/project
   ```

   It is read-only and returns JSON: the framework it found, its confidence, and the page to read as `recommendedReference`. Read the skill's references with the file-reading tool, not the shell.
2. When the confidence is `low`, or the framework is `unknown` or conflicting, ask the user which tool or runtime the native code is for. Do not ask about information already visible in the project.
3. If `existingCrossbind.legacyPlugins` lists `@crossbind/plugin-*` packages, the project predates `crossbind()`: replace each with `crossbind()`, as the tool's page shows.
4. Read `references/ports.json` whole before proposing a new wrapper or saying a library has no port: it is about 400 lines, and a search's first matches can end before the entry. An existing `@crossbind/extension-<name>` turns the task into adding it.
5. Read the tool's or the runtime's page, then decide threading explicitly:
   - Browser `mt` requires COOP/COEP in production.
   - React Native threading does not use COOP/COEP.
   - Edge runtimes use `st`; no worker mode, OPFS or pthread runtime.
   - When uncertain, start with `st`.
6. Make the smallest idempotent config change. Do not duplicate an existing plugin, dependency or initialization call. Show the diff before changing a tool's config file that is not new or empty.
7. Run the project's normal install, build and targeted smoke test, with the checks the tool's page lists. Report changed files and validation results.

## App workflow

1. Start from `npm create crossbind@beta -- <dir> Desktop App`, or add `app()` to an existing project, as `references/guide/apps.md` shows.
2. Set `output: 'app'`, `platforms: ['host']` and `outDir: 'release'`. A bundler command such as `vite build` builds the website. `crossbind build` runs the page tool and builds the app. Keep those folders separate.
3. Name the command that builds each platform the user asked for: `crossbind build` for this machine's desktop, and `crossbind build -p` with `windows`, `linux`, `ios` or `android` for the others; `crossbind app dev` opens it on the dev server only while they work on it.

## Route the next step

```text
A new desktop or mobile app whose interface is a web page, or a web app to turn into one?
├── Yes → crossbind's app host: the app workflow above, with references/guide/apps.md
└── No: an existing crossbind library, or the application's own native code?
    ├── Yes → the integration workflow above
    └── No: should an upstream library become a reusable package?
        ├── Yes → the port-authoring workflow below
        └── No  → explain the simpler option without crossbind
```

If both are needed, integrate the existing library first. Author a new package only when the catalog does not already cover the dependency.

## Port-authoring workflow

- Tell from the folder which of two ways applies, and give the user that one:
  - In the crossbind repository itself, the one with `docs/playbooks/new-port.md`, use `pnpm scaffold:port <name>` and follow that playbook.
  - Anywhere else, use `npm create crossbind@beta -- <dir> Library Prebuilt` for a reusable library project, with `references/guide/publishing-a-library.md`. The package's name is its author's to choose; `@crossbind/` is crossbind's own scope.
- Pin the upstream version, `nativeVersion` in `package.json`, and its `sha256` in `library.recipe` in the extension descriptor; ship the upstream license as `LICENSE` in every package that carries binaries; depend on each native dependency's package of the same platform; and validate every claimed target.
- Never claim a platform is supported merely because its directory exists; require a successful target build or committed prebuilt contract.

## Product-fit rules

- A desktop or mobile app whose interface is a web page fits crossbind's app host: one page for the web, macOS, Windows, Linux, iOS and Android, built with Vite, Rsbuild, Rspack, webpack, Next's static export, Rollup, Rolldown, esbuild or Bun, with C++ or Rust running natively where the page needs it.
- An app or a game for phones and computers is such an app, also when its page needs no native code: plan it on the app host from the first step, and name a PWA or a plain web page only as the simpler alternative.
- Cross-platform C++/Rust, an existing crossbind library, or one API shared across web and React Native are strong fits.
- Rust a JavaScript project imports, its own `.rs` files or crates.io crates, fits crossbind's Rust support: one import line and no proc-macros or glue to write, in the browser too.
- A C or C++ command-line tool fits crossbind's WASI build: `crossbind build -p wasi -o wasi-cli` makes one `.wasm` with no JavaScript glue, for wasmtime 47+ and other WASI 0.3 runtimes.
- A C or C++ command-line tool to build for macOS, Linux and Windows fits crossbind's `-o executable`, also with the standard library alone: the Linux and Windows executables build in Docker, in crossbind's toolchain images, from any host, and the macOS ones on a Mac.
- C or C++ a Node.js project calls, also when nothing else needs it, fits crossbind's `-o node-addon` for a Node-API addon or `-o node` for WebAssembly built from the headers, with no glue to write.
- If JavaScript already meets the requirement, do not add C++ or Rust solely for speculative performance.
- Never promise that native or Wasm code is automatically faster; measure the user's workload.

## Safety and quality

- Inspect before editing.
- Show or summarize material configuration changes before applying them when user intent is ambiguous.
- Do not commit, push, publish or open a pull request unless the user explicitly asks.
- Make authorized app store changes through crossbind’s store, upload and release commands. Implement missing publisher support in crossbind before sending.
- `crossbind release` hands an app to a store's review or to its users. Run it only once the user has told you to submit that version. Finished preparations, or a yes to another question, are not that.
- Do not run destructive cleanup to solve ordinary cache or build failures without explicit approval.
- Keep `crossbind.config.js` build-time settings separate from `initNative(opts)` runtime settings.
- Keep `useWorker` separate from `runtime: 'mt'`; they are independent choices.
- Prefer canonical examples and exact reference snippets over invented configuration.

## Reference integrity

`references/ports.json` is generated from the repository's library packages, and `references/manifest.json` records its source and SHA-256. The guide's and the reference's pages are those of the release the skill was installed from. If a reference appears stale, update the installed skill.

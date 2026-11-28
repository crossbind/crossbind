# crossbind, the app

`@crossbind/app`, private for good: an educational developer tool for learning to build with C++, Rust and JavaScript,
for iOS, Android, macOS, Windows and Linux. A crossbind app itself, whose page is React (resolved to Preact, as the
site's), with Learn and the Playground from `@crossbind/learn` and its samples' WebAssembly among its own files.

| Area | What it holds |
| --- | --- |
| Learn | The tutorial's steps by part; a step with its lesson, its files, Run and the output, which runs the step's prebuilt module. Edits are kept per step on the device until Reset |
| Playground | Every sample, its files in the editor's tabs, Run and the output. An unedited sample, or one whose `main.js` alone changed below its imports, runs its prebuilt module; one whose C++ or Rust changed has Run off and says why |
| Settings | What the app is, the crossbind it was built with and the preview protocol it takes; its open-source licenses; the privacy page |

Typed code runs as on the site, in a hidden frame of `sandbox="allow-scripts"` whose page (`/playground/sandbox.html`,
`@crossbind/learn`'s) allows no request: it reaches none of the app's functions or storage, and prints its lines to the
page. The page reads nothing of its own address, and nothing of it leaves the device: no step or sample asks the
network. Its look follows the system's light or dark appearance, by the variables `[data-theme]` keys.

## Build

```bash
pnpm --filter @crossbind/app samples   # the samples' WebAssembly, in Docker's pinned web image, into public/samples
pnpm --filter @crossbind/app build     # CROSSBIND_APP_PLATFORM=ios, android, windows or linux for another platform
pnpm --filter @crossbind/app test      # the page's own parts and the config
```

The samples are built as the site's demo build builds them (`scripts/site/build-example-demos.mjs`), generated and not
committed; a build stops when they are missing or older than their sources. The app's config asks crossbind cloud's
production service and names none on this machine.

## The app's own run

```bash
CROSSBIND_APP_E2E=1 pnpm --filter @crossbind/app build
node app/e2e/run.mjs [--installed | --msix] [--shots <folder>]
```

A test build carries `e2e/flow.js`, which presses the page's own controls by their role and their words and reads
what the page shows: every step of Learn and every sample, each from the app's own files and checked against what the
site's demo build checks; an edited `main.js`; an edited C++ file with Run off; the frame's probe (no channel to the
app's functions but one the host refuses, none of the page's storage, every request blocked before it was sent); the
output's box at most 80% of the viewport's height with a step's longest output, the areas in view; no request off the
app; an edit kept across the app's restart, and Reset; the theme as the system's, and on a phone as the system turns it.
`e2e/run.mjs` opens the app on this machine, in the Simulator or on the emulator (`CROSSBIND_APP_PLATFORM`), restarts it
where the flow asks, turns a phone's appearance, and holds every rule. `--installed` opens the Linux app its Debian
package installed, `--msix` the Windows app its MSIX package installed, and `--shots` keeps a screenshot of each screen
on macOS, in the Simulator and on the emulator. CI runs it on six platforms (`.github/workflows/test-crossbind-app.yml`).

`e2e/device-check.md` is what only a real phone shows.

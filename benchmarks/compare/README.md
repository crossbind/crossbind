# Comparison measurements

The numbers on crossbind.dev/compare/. `measure.mjs` builds one sample with crossbind and with each other tool, measures
them, and writes `results/<study>.json`, which the pages read. The sample is the one the pages show: the `greet` function
of `landing/src/compare/greet.js`.

| Command | Builds | Measures |
|---|---|---|
| `node benchmarks/compare/measure.mjs desktop` | a macOS app with crossbind (C++, and Rust), Electron, Tauri, Electrobun, Deno desktop, Wails and Neutralinojs | app size, memory, startup time, build time |
| `node benchmarks/compare/measure.mjs web` | a web page with crossbind (C++, and Rust), Emscripten's embind and wasm-bindgen | bundle size, 100,000 calls, build time |
| `node benchmarks/compare/measure.mjs node` | a Node.js addon with crossbind (C++, and Rust), napi-rs and node-addon-api | addon size, 100,000 calls, build time |
| `node benchmarks/compare/measure.mjs phones` | a React Native app with crossbind (C++, and Rust), Nitro Modules and UniFFI | 100,000 calls on iOS and on Android |

Run them from the repository root after `pnpm install`, one at a time, on a Mac with Apple silicon that does nothing else:
a run waits up to ten minutes for an idle machine, and fails on a busy one. `--trial` runs everything once on any machine
and marks the results as a placeholder, which the site's tests refuse. The versions are in `lib/versions.mjs`, and the
projects stay in `.work/`, which git ignores and which takes 16 GB after all four.

A run replaces our results, so `git diff benchmarks/compare/results` shows yours next to them. Times depend on the machine.
Sizes should come out close to ours: the tools' versions are pinned, and what they depend on is not.

What each needs besides Node.js and network access:

- `desktop`: Xcode, Rust, Go 1.26, and an unlocked screen, as macOS stops a page nobody can see. Its windows open by
  themselves. It installs Deno, Electrobun, Wails and Neutralinojs into `.work/`, and its apps leave about 20 MB in
  `~/Library`, in folders named after `greet-study` and `dev.crossbind.greetstudy`.
- `web`: Docker, Playwright's Chromium (`pnpm exec playwright install chromium`), and Rust with the
  `wasm32-unknown-unknown` target, wasm-pack, and wasm-bindgen's command in the version of the crate
  (`lib/versions.mjs`). `wasm-opt` comes from npm's `binaryen`.
- `node`: a C++ compiler, Python and Rust.
- `phones`: Xcode, CocoaPods, Rust with the `aarch64-apple-ios-sim` and `aarch64-linux-android` targets, Docker, the
  Android SDK (`ANDROID_HOME`), and an iOS Simulator and an `arm64` Android emulator that run already.
  `COMPARE_SIMULATOR` names the Simulator by its id and `ANDROID_SERIAL` the emulator. It installs `cargo-ndk`, which
  UniFFI's Android build needs, into `.work/`, and leaves its four apps on the devices.

## What the numbers mean

- Every project starts from its tool's own template where the tool has one, and every build is a release build.
- **App size** is the disk image for this Mac's CPU, **bundle size** the page's JavaScript and WebAssembly after gzip, and
  **addon size** the `.node` file. Each tool makes its own disk image, except Neutralinojs: its image plugin leaves out the
  C++ program, so the study makes the same image with the program in it.
- **Startup time** runs from the start of the app's process until the greeting is on screen. macOS opens the app as it
  does for its user, once unmeasured first: macOS checks a new app on its first launch, and Electrobun's app unpacks
  itself then.
- **Memory** is the footprint of every process of the app, the system's web view included, four seconds after that.
- **100,000 calls** each pass a string and get one back. Two rounds warm up, five count.
- **Clean build time** starts with no build output and every download already made. What Go keeps in its build cache counts
  as output, like Rust's `target`.
- The tools take turns: five runs, and three builds. The pages show medians.
- Emscripten runs in the toolchain image crossbind uses, so both take the same compiler. In a web page, crossbind is
  measured on the page's own thread like Emscripten and wasm-bindgen, and in the web worker it uses by default.
- The Simulator and the emulator run the Mac's own `arm64` code, so their times are the Mac's and not a phone's.

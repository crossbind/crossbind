# Known issues

Defects and gaps that are real but not yet fixed, so a later session does not rediscover them.

Every entry carries the command that proves it is still real. Run the check before acting on an
entry, and delete the entry when the check comes back clean — an entry nobody can verify is worse
than no entry. Scope each check so it cannot match this file, which quotes what the checks look for.

Fixing something here is not a prerequisite for anything else; this is a list, not a queue.

## A Windows app's own page has no OPFS

Chromium's file system API takes http and https origins alone, and WebView2 gives a custom scheme no setting for it: at
`crossbind://app` a built Windows app's page, and its Workers, get a `SecurityError` from
`navigator.storage.getDirectory()` ("It was determined that certain files are unsafe for access within a Web
application, or that too many calls are being made on file resources."), which the Windows spike of 18 Nov 2026
measured on WebView2 156 and 157. The origins an extension serves are `http://<name>.localhost` on Windows, which have
OPFS and its sync handle; a development session's page comes from the dev server, which has it too.

- Seen: 2026-11-18
- Check: the app-windows-run job on Windows x64 of the last conformance run on main that passed prints the app's own
  page's OPFS failing:
  `gh api "repos/:owner/:repo/actions/jobs/$(gh run view "$(gh run list --workflow test-node-addon-conformance.yml --branch main --status success --limit 1 --json databaseId --jq '.[0].databaseId')" --json jobs --jq '.jobs[] | select(.name == "app-windows-run (windows-latest, x64)") | .databaseId')/logs" | grep -m1 'PAGE GETS opfs "error: SecurityError'`
  prints a line.
- Remove when WebView2 gives a custom scheme OPFS, or a Windows app's own page moves to an http or https origin of its
  own; then drop the Windows sentence of the Extension API reference's Limits (`landing/src/reference/pages/extension-api/limits.js`).

## WebView2 does not hand the host two requests of a served origin's service worker

On Windows the host asks WebView2 for every request of an origin an extension serves, its workers' among them
(`AddWebResourceRequestedFilterWithRequestSourceKinds` in `channels.cpp`), and answers each through the extension that
serves it (`Core::serveServed()`). Two requests of a registered service worker were not handed to it, on the x64
runner's WebView2 157.0.4341.60 (image `windows-2025-vs2026` of 23 Nov 2026) and the arm64 runner's 158.0.4370.33
(`windows-11-vs2026-arm64`):

- On 157, the worker's own request for the page, `fetch(event.request)`, once its origin ended and was served again: the
  window showed the origin's address over an empty document the worker controlled, and no `WebResourceRequested` came
  for it, of any source kind, in 180 s. While the origin stayed served, the same request under a reload was handed
  over, as a service worker's; on 158 it was handed over in both.
- On 157 and on 158, an update's check of the worker's script, `registration.update()`: neither the extension nor the
  source was asked for it. On 157 the update failed "A bad HTTP response code (404) was received when fetching the
  script.", a 404 from neither of them; on 158 "An unknown error occurred when fetching the script.". The
  registration's own request for the script was handed over on both, with `Service-Worker: script`.

Where such a request goes instead is not shown, nor whether the runtime or the system (Windows Server 2025 against
Windows 11) makes 157's difference. The preview extension refuses a project's worker at its registration, so no preview
holds one; an app's own extension that serves an origin whose pages register a worker would meet both.

- Seen: 2026-11-28; the page in conformance runs 46166400172 (job 141046570389) and 46166707500 (job 141047457429), the
  update's check in 46174151135 (jobs 141073183534 and 141073183203).
- Check: on a scratch branch of the day, two edits bring the steps back: the line
  `if (isWorkerScript(request)) return request.respond(404);` out of `answerOrigin()` in
  `extensions/preview/native/opener.cpp`, and the expectation of the refusal's words, the `WORKER_REFUSALS` check after
  the `worker` step, out of `checkClearing()` in `e2e/app-projects/e2e/clearing.mjs`. Pushed and run with
  `gh workflow run test-node-addon-conformance.yml --ref <that branch>`, the x64 Windows job, where its
  `PROJECTS WEBVIEW2` line reads 157, fails at the snapshot opened again after "Close preview with its question up" with
  `the project's page did not come in 180 s` and `"handed":[]`. For an update's check, the `worker` step of
  `e2e/app-preview/src/project-steps.js` also calls `(await navigator.serviceWorker.getRegistration('/')).update()` once
  it registered, and `answerOrigin()` prints each request's path and `Service-Worker` header on stderr: the
  registration's request prints and the update's does not, and the page's update fails in the words above.
- Remove when the host is handed both on the runtimes it supports, as a mend of its own may make it (a host that refused
  a worker's script at every origin it serves, as the preview extension does, would see no update's check made; what
  answers on the x64 runner's port 80 is not known), and with it the Windows clause of the Extension API reference's Limits (`landing/src/reference/pages/extension-api/limits.js`)
  on the host's `http://<label>.localhost/`.

## A Linux app's pages have no OPFS

WebKitGTK keeps the Storage API (`navigator.storage`), the File System API and its access handles off by default, so
neither a Linux app's own page nor an origin an extension serves gets OPFS: `navigator.storage.getDirectory` is
undefined, in Workers too. Turned on with `webkit_settings_set_feature_enabled()` (`StorageAPI`, `FileSystem`,
`AccessHandle`), on WebKitGTK 2.52.6 (Ubuntu 26.04, CI) and 2.54.0 (Debian 13) alike, a page gets its directory, but a
Worker's `createSyncAccessHandle()` fails ("NotSupportedError: Backend does not support this operation"), which
crossbind's OPFS backend needs; so nothing is turned on (measured 18 Nov 2026).

- Seen: 2026-11-18
- Check: the app-linux job of the last conformance run on main that passed prints the Linux app's own page's OPFS
  failing:
  `gh api "repos/:owner/:repo/actions/jobs/$(gh run view "$(gh run list --workflow test-node-addon-conformance.yml --branch main --status success --limit 1 --json databaseId --jq '.[0].databaseId')" --json jobs --jq '.jobs[] | select(.name == "app-linux") | .databaseId')/logs" | grep -m1 'PAGE GETS opfs "error: TypeError'`
  prints a line.
- Remove when a WebKitGTK the app runs on gives a Worker the sync access handle with the features on, and the host
  turns them on; then drop the Linux sentence of the Extension API reference's Limits (`landing/src/reference/pages/extension-api/limits.js`).

## A file input's picker outlives its page on iOS

An iOS app's file input shows WebKit's own picker, which no extension takes, and a picker that is up as its page goes,
at a reload or as the page's origin ends, stays over the page that comes. The preview extension's Reload and the end of
a preview meet it; measured on the iOS 27 Simulator on 26 Nov 2026. Nothing the host may call closes it and tells
WebKit: the one way, `-[WKWebView _dismissFilePicker]`, is private, and a controller dismissed from the host's side
tells WebKit's `WKFileUploadPanel` nothing, as UIKit tells it of its user's dismissal alone, which would leave its input
waiting and every later file input of the web view without a picker.

What a file chosen in it reaches was not run, as no run chooses a file in that picker. Read: no crossbind code is on
its path, so it allows no path, and WebKit hands the files to the input that asked, whose page is gone. Not read: what
WebKit does with them where that page is kept in its back/forward cache and comes back.

The host's own `page-files` closes the picker it shows, on macOS and Android, as its page goes. Not measured: the
pickers that WebKitGTK on Linux and WebView2 on Windows show themselves.

- Seen: 2026-11-26
- Check: the app-bare-ios job of the last conformance run on main that passed prints the picker left up after a
  preview's end:
  `gh api "repos/:owner/:repo/actions/jobs/$(gh run view "$(gh run list --workflow test-node-addon-conformance.yml --branch main --status success --limit 1 --json databaseId --jq '.[0].databaseId')" --json jobs --jq '.jobs[] | select(.name == "app-bare-ios") | .databaseId')/logs" | grep -m1 'PREVIEW KNOWN picker-after-end "stays"'`
  prints a line.
- Remove when the host shows an iOS app's file input itself, through the `runOpenPanelWithParameters` of
  `WKUIDelegate` that iOS 18.4 and later offer, and closes it as its page goes, or WebKit closes its own as the page
  goes, and the line says `"closed"`; then make `checkPickers()` in `e2e/app-projects/e2e/pickers.mjs` expect it closed
  on iOS as on macOS.

## Typed code reaches the network by a peer connection and a preconnect

The frame in which Learn and the Playground run typed code, on the site and in the crossbind app (`@crossbind/learn`'s
`sandbox.js` and `sandbox.html`), has a policy that allows it no request, and in the app it asks for no device and loads
no other origin. Two ways off the device stay open to its code, as no policy of a page closes them: a peer
connection's STUN and TURN servers, which the code names, and a `<link rel="preconnect">`, whose host the code names
and whose name a lookup resolves. CSP's `webrtc` directive, which would close the first, is implemented by no web view
(WebKit ignored `webrtc 'block'`, measured on macOS 27); no directive covers a preconnect. The app's run measured
both against a listener of its own on the loopback on 29 Nov 2026: open on macOS 27, the iOS 27 Simulator, Windows
(WebView2 157 and 158) and the Android 15 emulator (WebView 124); on Ubuntu 26.04 (WebKitGTK 2.52) the preconnect
alone, as it has no `RTCPeerConnection`. The frame holds nothing of the app's, and of the device nothing but what the
app's Learn hands its camera step after its user's two answers, the step's question and the system's: one picture of
the camera, which can leave by the same two ways as anything the code itself wrote.

- Seen: 2026-11-29, the app's run 46297102902.
- Check: the jobs of the last app run on main that passed print them open:
  `for job in $(gh run view "$(gh run list --workflow test-crossbind-app.yml --branch main --status success --limit 1 --json databaseId --jq '.[0].databaseId')" --json jobs --jq '.jobs[].databaseId'); do gh api "repos/:owner/:repo/actions/jobs/$job/logs"; done | grep -m1 -E 'APP E2E KNOWN a (preconnect|peer connection).* open on'`
  prints a line.
- Remove when the web views the app runs on close both to a frame, or typed code runs where neither is, as in a worker
  of its frame; then drop `isKnown` from the probe's three ways in `app/e2e/probe.mjs`, so that one open fails the run.

## fsync in a Node.js wasm build does not reach the disk

Emscripten's WasmFS Node backend has no `NodeFile::flush`, so an `fsync` or `fdatasync` on a host file used to
trap and abort the module; SQLite's unix VFS calls one on every commit. `core/crossbind/src/assets/cpp-runtime/node.cpp`
answers both for host files without the backend, as NODERAWFS does: the data has reached the operating system, but
nothing forces it to disk.

- Seen: 2026-10-15
- Check: `docker run --rm --entrypoint grep "ghcr.io/crossbind/web@$(node -p "require('./core/crossbind/src/assets/toolchain-digests.json').images.web.index")" -c 'implement NodeFile::flush' /emsdk/upstream/emscripten/system/lib/wasmfs/backends/node_backend.cpp` prints 1.
- Remove when the pinned emsdk implements `NodeFile::flush`; then drop the `--wrap` pair from `extensions/node/index.js` and `node.cpp`.

## The Microsoft Store refuses the Windows setup program

The Store's policy 10.2.9 asks for "a standalone installer", "not a downloader stub/web installer that downloads bits
when run" (https://learn.microsoft.com/en-us/windows/apps/publish/store-policies). On a system without the WebView2
Runtime, the `nsis` setup downloads Microsoft's bootstrapper, so the Store refuses it. The way out chosen on 2026-11-07
is an MSIX package, which downloads nothing: the `msix` installer makes one with the Store's identity, as
the guide's winget and Microsoft Store page tells, which Windows installs and runs (the conformance workflow's
`app-windows-msix`), but which the Store has not certified yet.

- Seen: 2026-11-07
- Check: `grep -c URLDownloadToFileW extensions/nsis/installer.nsi` prints 1 or more.
- Remove when the Store certifies a crossbind app's MSIX package; then drop the setup program's sentence of the Microsoft Store
  section in `landing/src/guide/pages/winget-microsoft-store.js`.

## android-app's build tools carry a Guava with CVE-2026-102554

The `android-app` image's Gradle 9.9.4 distribution includes Guava 33.7.2, which fixes a denial of service
during deserialization. The Android Gradle plugin still brings `guava-33.4.0-jre` into the offline cache
and the Kotlin Gradle plugin bundles Guava 33.3.1. The 27 December review found AGP 9.5.3 and the Kotlin Gradle
plugin 2.5.0 still the newest stable releases: AGP depends on 33.4.0 through `com.android.tools:common`, and the
plugin bundles 33.3.1. AGP 9.6.0-rc01 depends on 33.7.2. These tools deserialize the build's own data. The
temporary exception in `.trivyignore` covers only [CVE-2026-102554](https://github.com/advisories/GHSA-xxph-c9ww-hj94).

- Seen: 2026-11-02
- Check: `docker run --rm --entrypoint sh "ghcr.io/crossbind/android-app@$(node -p "require('./core/crossbind/src/assets/toolchain-digests.json').images['android-app'].index")" -c 'ls /opt/gradle/lib; find /opt/gradle-ro-cache -name "guava-*.jar"' | grep -E 'guava-33\.[0-6]\.'` prints a jar.
- Remove the entry from `.trivyignore` when Gradle, AGP and the Kotlin Gradle plugin in the image all use Guava
  33.7.2 or later. The exception expires on 2027-01-26. Any extension requires a fresh review.

## Android's first Back takes down a keyboard that is not on the screen

On an Android device with keys of its own, a hardware keyboard or one paired to it, and the system's setting to show
the on-screen keyboard beside them off, a field that takes focus brings up the keyboard's window with nothing in it:
the system says the keyboard shows (`dumpsys input_method` reads `mInputShown=true` and `mWindowVisible=true`, with
`mIsInputViewShown=false`, and the window's insets read the keyboard visible, its inset no taller than the navigation
bar's), while nothing shows on the screen and the page's viewport stays as tall as with no keyboard. The first Back
after that takes the keyboard down, which changes nothing its user sees, and the next Back does what Back does. So it
is in a preview, on the app's own page with an entry behind it or none, and for a taker (`back.take`): where crossbind
holds Back, it takes the keyboard down first, as the keyboard's own window does where nothing of the app's holds it, in
any app on that device. Measured on 2 Dec 2026 on the Android 16 emulator (`BE2A.250530.026.D1`, its own keyboard)
given a hardware keyboard. CI's emulator has keys and the setting off too (the projects run's report:
`"keys":"qwerty","show_ime_with_hard_keyboard":"0"`), and the projects run turns the setting on for its other checks of
Back, so that their keyboard is on the screen.

- Seen: 2026-12-02
- Check: the app-android job of the last conformance run on main that passed prints the line of the projects run's case:
  `gh api "repos/:owner/:repo/actions/jobs/$(gh run view "$(gh run list --workflow test-node-addon-conformance.yml --branch main --status success --limit 1 --json databaseId --jq '.[0].databaseId')" --json jobs --jq '.jobs[] | select(.name == "app-android") | .databaseId')/logs" | grep -m1 'PREVIEW KNOWN keyboard-off-screen'`
  prints a line.
- Remove when that case's first Back ends the preview, and the first Back on the app's own page and for a taker is
  Back too; then make `keyboardOffScreen()` in `e2e/app-projects/e2e/keyboard.mjs` expect that end.

## A Next page's licenses list Next's own copies without a version

Next carries copies of React, ReactDOM, React's server DOM for webpack, Scheduler, path-to-regexp and process in
`next/dist/compiled/`, each with a `package.json` of its own that names no version: React's are named `react-builtin`,
`react-dom-builtin`, `react-server-dom-webpack-builtin` and `scheduler-builtin`, and name no license either. A page Next
builds with webpack holds them, so its `crossbind-licenses.json` lists them as those manifests give them: by those names,
without a version, and the `-builtin` ones without a license, though each row carries its license's text. Measured on 6
Dec 2026 with Next 16.5.0 in `e2e/app-tools`'s next fixture.

- Seen: 2026-12-06
- Check: on a Mac, `node e2e/app-tools/run.mjs next`, then
  `node -e "JSON.parse(require('fs').readFileSync('e2e/app-tools/next/.next/static/crossbind/crossbind-licenses.json', 'utf8')).filter((row) => row.version === null).forEach((row) => console.log(row.name))"`
  prints a line.
- Remove when each of Next's copies is listed with the version and license of the package it copies; then make
  `NEXT_RUNTIME` in `e2e/app-tools/run.mjs` name the rows the list gives.

## A build script's child can outlive a terminated CLI

On Unix a signal sent only to the CLI stops the program it started directly. A script can leave its own child running.
Terminal Ctrl+C normally reaches the foreground process group. Windows uses `taskkill /T`.

- Seen: 2026-12-16
- Check: from the repository root on macOS or Linux, signal only the process running the command.
  The grandchild prints `still running` after `command ended 143`.
- Remove when the grandchild also stops on SIGTERM to the CLI alone and the command still exits with 143.

```sh
node --input-type=module <<'JS'
import { runToEnd, startProgram } from './core/crossbind/src/page/session.js';

const script = `
    require('node:child_process').spawn(process.execPath, [
        '-e', "setTimeout(() => console.log('still running'), 1500)",
    ], { stdio: 'inherit' });
    console.log('ready');
`;
const code = await runToEnd(async () => {
    const direct = startProgram(process.execPath, ['-e', script], { stdio: ['ignore', 'pipe', 'inherit'] });
    direct.child.stdout.once('data', () => process.kill(process.pid, 'SIGTERM'));
    direct.child.stdout.pipe(process.stdout);
    await direct.ended;
});
console.log('command ended', code);
JS
```

## A third call that waits for one Rust lock ends the module

In a WebAssembly build without threads that is linked with `-sJSPI`, calls that wait overlap as threads do, but Rust's
standard library knows one thread there and keeps one parker for it, in a static that nothing outside can swap. A
`RwLock`, `Once`, `OnceLock` or `LazyLock` parks a call that has to wait for it. One can be parked; a second beside it
finds the parker taken, and std ends the module with
`fatal runtime error: tried to drop node in intrusive list., aborting`. So one call that holds such a lock while it
waits and one that wants it are right, and a third is not. `Mutex` and `Condvar` do not use the parker: five and three
calls were right.

- Seen: 2026-12-27, in Chromium 161, Firefox 162 and WebKit 27.2.
- Check: put the function below in `e2e/web-vite/src/native/geo_surface.rs`, import it in `src/App.vue`, build, and call
  `await Promise.all([30, 30, 30].map((ms) => holdDoor(ms)))` there after `await initHull()`. The module ends with the
  error above; with two calls it answers `0,0`.
- Remove when the three calls answer.

```rust
extern "C" { fn emscripten_sleep(ms: u32); }
static DOOR: std::sync::RwLock<i32> = std::sync::RwLock::new(0);
pub fn hold_door(ms: u32) -> i32 {
    let door = DOOR.write().unwrap();
    unsafe { emscripten_sleep(ms) };
    *door
}
```

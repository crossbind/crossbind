# crossbind Lab

`@crossbind/app`, private for good: an educational developer tool for learning to build with C++, Rust and JavaScript,
for iOS, Android, macOS, Windows and Linux. A crossbind app itself, whose page is React (resolved to Preact, as the
site's), with Learn and the Playground from `@crossbind/learn` and its samples' WebAssembly among its own files.

[Enter VR from a Quest window](https://crossbind.dev/guide/virtual-reality/#hybrid) · [VR previews in Lab](https://crossbind.dev/reference/cli/app/#lab-xr)

| Area | What it holds |
| --- | --- |
| Learn | The tutorial's steps by part, then the app's own part, This device, whose steps show a dialog, write the clipboard, take one picture of the camera, put up a form and a menu of the system's and tap a rhythm once their user allows it; a step with its lesson, its files, Run and the output, which runs the step's prebuilt module, or compiles an edit of its C++ or Rust with the account signed in. Edits are kept per step on the device until Reset |
| Playground | Every sample, its files in the editor's tabs, Run and the output, and Packages. An unedited sample, or one whose `main.js` alone changed below its imports, runs its prebuilt module; one whose C++ or Rust changed compiles with the account signed in, and signed out has Run off and says why, with Sign in |
| Projects | Personal previews and an organization picker. Members, including viewers, can open the latest saved apps and explicitly shared web previews. Each account remembers its selection on the device. |
| Settings | The account, with its sign-out and its deletion; each project opened on this device, the kinds its user answered with Revoke beside an Allow, and Clear data…; what the app is, the crossbind it was built with and the preview protocol it takes; its open-source licenses; the privacy page |

Typed code runs as on the site, in a hidden frame of `sandbox="allow-scripts"` whose page (`/playground/sandbox.html`,
`@crossbind/learn`'s) allows no request: it reaches none of the app's functions or storage, and prints its lines to the
page. Its frame gets no device of the app's: each web view refuses a frame of an opaque origin what it asks of one, and
its `allow` names each `'none'`. It loads no other origin, as the page's own policy lets its frames load the app's
alone. A peer connection's servers and a preconnect, which no policy of a page closes, stay open to it on the web views
that have them (`docs/known-issues.md`): what can leave by them is what the code itself wrote, and in the camera's step
the one picture its user allowed. The page reads nothing of
its own address, and of Learn and the Playground nothing leaves the device but a compile: no step or sample asks the
network. Its look follows the system's light or dark appearance, by the variables `[data-theme]` keys.

A step of This device calls a function of the app's through its frame, `learn.call(name, options)`, or asks for a
picture with `learn.camera()`, which a device step's run alone has. The page takes a message of that run's own frame
alone, in its shape (`id` a number, `name` a string, `options` an object or nothing), and drops any other unanswered.
The name is one of the step's own list, a closed one in the page's source (`src/device.js`, `src/relay.js`):
`dialog.message`, `clipboard.writeText`, `camera`, `sheet.present`, `actions.show` and `haptics.impact`, and any other is
refused in words. The page makes what it passes on from the fields it knows of that name, each checked (a message of 500
characters at most, a text of 10,000, nothing for the camera, a form's title and its one field's label of 80, a menu's
title and 1 to 10 different texts of 60, a rhythm of 60 dots, dashes and spaces), and passes nothing of the frame's
object. Before a name's first call in a run it asks in the tools'
row, "This step asks to show a dialog." with Don’t Allow and Allow, one question at a time; the answer holds for that
name until the run ends and is kept nowhere, so the next Run asks again. A run calls a name three times at most, and
its 20 s stop while a call waits. A run that ends, as its step is left, Learn hides, the app stops being the active one
or its page stops showing, takes its question with it, and nothing is called or answered after. While the system's own
dialog or question of a call is up, until it is answered, the app's going inactive does not end the run: a Linux
desktop's host tells the app inactive as a dialog takes the focus from the app's window, macOS as its question for the
camera does, and Android as that question pauses the app. The page calls the function in its own role and answers that
frame alone: a dialog's call once it closed, with nothing of what the system gave; a form's with what was typed and a
menu's with the text picked, or `null` where they were cancelled; the rhythm's once its last tap was played, as
`src/rhythm.js` plays it, or in words where there are no haptics; the camera's with one picture, as
`src/camera.js` takes it: the camera asked of the system, the frame 1 s after its first drawn to a canvas of 640 by 480
at most, its ratio kept, as a camera started cold lights its picture in about that time, the stream's tracks stopped,
and `{ width, height, data }` answered, `data` its RGBA bytes. The tracks stop before the answer, and wherever anything
after the camera came throws or the run ended meanwhile; the page shows, keeps and reads nothing of the picture. Where
there is no camera, the system refused it, or no frame came in 10 s, the call is refused in words: "This device has no
camera.", "The camera is off for crossbind Lab in the system’s settings." or "The camera gave no picture." From a snap,
which sees no camera until its user connects it, no camera is told with the command that does. The steps' files lie
beside the tutorial's samples (`tooling/learn/src/device/`), outside this folder, whose every `main.js` the app's build
would read as the app's own native imports.

The account, its previews and its compiles are `@crossbind/extension-preview`'s (its README): the page calls its
functions and shows what they answer, as text. The page knows the accounts signed in and the one in use, as the extension
gives them as the page starts; a sign-in, a choice in Settings, a sign-out, the deletion, a list read signed out and a compile the cloud answered signed out change it. Every
sheet and question is the page's own `<dialog>`, whose Escape and press outside are Cancel's, but on a phone Projects'
Open sheet, which is the system's (`src/systemSheet.js`): it comes once the check has answered, as what it shows does not
change while it is up, and the check shows in the session's row, where a tap ends it. Projects reads its list as
it comes to show, as the app comes back to the front with it showing, after a sign-in, after a preview ended or a
snapshot was removed, and at Refresh, on a phone a pull of the page: never on a timer, as crossbind cloud gives a network 120 calls a minute for all
that asks it. A link reaches the page through the extension alone: it shows Projects with that session's sheet, which
waits for a sign-in where the app is signed out. A preview that ended shows Projects, with its words where it has
them; a clearing that ended shows Settings.

Each page under an area and each sheet takes Android's Back while it shows, a sheet with `back.take()` of
`@crossbind/extension-app/page`, and lets go as it closes, so that Back closes what is on top, however it opened; at an
area's root Back leaves the app. The page makes no entry of its own history.

## On a phone

What the page takes from the system on a phone is `@crossbind/extension-native-ui`'s, in `src/phone.js` and
`src/pages.js`; a desktop's pages change at once.

- The areas are the system's own tabs, in the page's accent, and a sidebar where the page is 900 px wide, as on a
  tablet. The one that shows, pressed again, closes the pages over its root, or scrolls its root to the top. A sheet of
  the page's hides the tabs while it is up, and the page's own show where the system's do not come.
- A page opens over its area's root in the platform's motion, at its own top, and the root comes back where its user
  left it. iOS's swipe from the edge and Android's Back bring the root in under the finger, by a picture the system
  takes of it as the page opens (`screenStack()`), and neither makes an entry of the page's history.
- With those tabs the page ends above the keyboard, so that Run and the output stay in view while their user types, and
  Android's go under it.
- A run that ends taps the phone, once where it is done and otherwise where it went wrong, and its output comes into
  view.

## On an Android TV

A TV has a package of its own, `-o android-tv`: without the headset's parts, for Android 12 and later, and for 32-bit code
too, as Google Play asks of a TV app. The TV lists it by `tv-banner.png`, and its remote walks the page
(`takeArrows()` of `@crossbind/extension-android-tv/page`):

- An arrow key moves the focus to the nearest control that way, or scrolls the text there is to read first.
- A field the arrows reach takes no typing until OK, which opens the keyboard. Back closes it, and the arrows walk on.

```bash
npx crossbind build -p android -o android-tv
```

## Build

```bash
pnpm --filter @crossbind/app samples   # the samples' WebAssembly and what each carries, in Docker's pinned web image, into public/samples
pnpm --filter @crossbind/app build     # CROSSBIND_PLATFORM=ios, android, windows or linux for another platform
pnpm --filter @crossbind/app test      # the page's own parts and the config
```

The samples are built as the site's demo build builds them (`scripts/site/build-example-demos.mjs`), generated and not
committed, each with the licenses of what its module carries (`crossbind licenses --platform wasm`, in `samples-licenses/`,
which the page does not carry), which the app's build lists in Settings' Licenses with the page's and the host's; a build
stops when they are missing or older than their sources. The app's config asks crossbind cloud's
production service and names none on this machine.

### Without Projects

`CROSSBIND_APP_PROJECTS=off` makes a build without Projects for any platform, as
`CROSSBIND_APP_PROJECTS=off pnpm --filter @crossbind/app build`: the same version of the app with Learn, the Playground
and Settings. Unset or empty is a build with Projects, and any other value stops the build. `projects-switch.mjs` alone
reads it, for the config, the page's build and the app's run.

Such a build has three areas, Learn first, from its first paint, and Settings neither lists the projects opened on the
device nor names a preview protocol. The account, its sign-in, its deletion and the compiles are as in a build with
Projects; the page hears of no link, preview or clearing and calls none of Projects' functions. Its config passes
`projects: false` to the preview extension, which then registers the account's functions alone and holds none of the
host's roles, so the host's own `page-permissions` and `page-drops` answer the app's page, and lists the camera alone in
`app.permissions`, for Learn's camera step. So the app declares no site's link, and of URL schemes its own alone, which
the sign-in returns to; on macOS and iOS no local network text, no App Transport Security exception and no usage text of
the microphone or the location, nor on macOS their entitlements; and on Android no plain http beyond the host's own
loopback. Projects' code stays in it, unregistered, undeclared and unshown.

```bash
pnpm --filter @crossbind/app declared dist/crossbind.app   # what a built Apple app declares of that list; non-zero where it declares any
```

`declared` takes a built `.app` of macOS or of iOS, the Simulator's or one an `.xcarchive` holds
(`Products/Applications/crossbind.app`), and reads its Info.plist and its entitlements, a Simulator build's from its
executable, where Xcode keeps them. It installs and opens nothing, and its answer is whether the app is one without Projects, whatever it was
built as.

### With Godot

`CROSSBIND_APP_GODOT=1 CROSSBIND_PLATFORM=android pnpm --filter @crossbind/app build` makes an Android build that
carries Godot's engine (`@crossbind/extension-godot/app`): Meta's APK is about 89 MB with it. It is for Meta's alpha channel alone: a game's
scripts run with the app's own rights, so it opens only games of people its user trusts. `crossbind godot preview` in a
game's project writes the preview to upload with `crossbind cloud upload`, and Settings has a scene that enters VR without
any project, and a report of the last game's end. A test build (`CROSSBIND_APP_E2E=1`) opens games flat, as an emulator
has no headset.

## Page updates

Between two versions in the stores the app takes a new page of its own (`@crossbind/extension-updater`'s `pageUrl`): a
fix of a lesson, a translation, the page's look or its JavaScript. At each start, once the page shows and the app's
functions answer it, `src/updates.js` says so with `updater.ready()`, asks for an update and takes one for the next
start. Offline, or with no update out, the app goes on as it is. A page that does not say it works is taken back.

An update fits the installed apps with the same native part alone, so it is made from the commit of the version in the
stores, never from `main`, whose native code has moved on:

1. Branch from that commit, bring the fixes of the page, and raise the version in `package.json`: 1.2.1 on 1.2.0. The
   stores' next version takes a number above every update's.
2. `CROSSBIND_PLATFORM=ios pnpm --filter @crossbind/app exec crossbind updater build`, and so for each platform, with the
   key in `CROSSBIND_UPDATER_PRIVATE_KEY` or this machine's keychain. It writes `release/updates/`, and warns where no
   app with that native part is out.
3. Upload what it wrote to `updates.crossbind.dev/lab/`, each `.page-update` last. The files there stay, as the lists of
   other versions name them.

A new feature goes through the stores, as Apple's guideline 2.5.2 has it, and so does a text the system shows: a
permission's is in the native part.

## The app's own run

```bash
CROSSBIND_APP_E2E=1 pnpm --filter @crossbind/app build
node app/e2e/run.mjs [--installed | --msix] [--shots <folder> | --persistence]
```

A test build is an app of its own beside the one a user installs: its id is `dev.crossbind.lab.e2e`, so its Android
package, its data folder, its token's item in the system's store and its MSIX package are its own, and it asks the run's
stand-in for crossbind cloud, and for updates of its page, on the device's loopback (`e2e/test-build.mjs`). Every other
build asks crossbind cloud's production service. The run installs, opens and removes the test build's id alone, and
refuses a build of another id before it touches the device. Its links keep the scheme `dev.crossbind.lab`, the
extension's, which the test build declares as the app does, as each fixture with the extension does: on macOS,
LaunchServices keeps each such bundle it has seen as one more owner of the scheme while it is on the disk, and a link
opens the one it picks. On a desktop the test build keeps its data from run to run; a phone's run installs it anew.

A test build carries `e2e/flow.js`, which presses the page's own controls by their role and their words and reads
what the page shows: every step of Learn and every sample, each from the app's own files and checked against what the
site's demo build checks; an edited `main.js`; an edited C++ file with Run off; the frame's probe (no channel to the
app's functions but one the host refuses, none of the page's storage, every request blocked before it was sent, no
device of the app's, the run giving WebView2 fake devices and the emulator a camera for it, as Chromium looks for one
before it reads the frame's origin, and each way off the device a frame's code may try, against a listener of the run's
own on the loopback: an open one fails the run but the two known ones, which it prints); the output's box at most 80% of
the viewport's height with a step's longest output, scrolled into view, and the areas in view, a phone's tabs read off
the screen and touched there by the run on Android; Learn's list where its user left it, over a step; Settings ›
Language, whose every language the flow chooses in turn, the page's words, its direction and the tabs following each
(but the tabs in the Simulator); no request off the app; an edit kept across the app's restart, and Reset; the theme as the system's, and on a phone as the system turns it;
on Android, right after them, Back on a step a script opened, and at Learn's root the entries the history holds and how
many Backs leave the app, which the run prints.
With the account (`e2e/account.js`): the sign-in, a wrong number, Cancel, one started over another; a TV's sign-in, by the link of its
QR code, approved on its network and on another, and denied; Projects
signed out, empty, listed, unread, read by no timer in a quiet minute; the sessions that stop, each with its words; links
signed out, with the app open and at a cold start; the dev session's and a snapshot's Open sheets, a snapshot changed
since it was opened and one gone as it showed; Settings' sign-out, the deletion and the projects' data, Clear data…;
each answer of a compile; Packages; a phone's Open sheet read from what the page asked of the system and answered as its
user would, and its pull told as the system tells it (`e2e/open-sheet.js`); Android's Back on a page and on a sheet over a step, each opened by a script, and
with Projects on the cold link's Open sheet. Learn's device steps (`e2e/device.js`): each step's question with
its two answers alone in its row, Don’t Allow refusing a second call with no question, Allow writing the clipboard, read
by the run past the page where it can (macOS and Windows; not the iOS Simulator, whose pasteboard its automatic sync
with the Mac's changes under the run) and told to the flow as one of the run's own texts or a digest
(`e2e/clipboard.mjs`), and showing the dialog, which the run reads
and presses where it can (Windows, Android); each refusal in the relay's words; the messages it drops; a run ended with
its question up each way; a question left up past the run's 20 s; the camera's step denied with nothing asked of the
system, and allowed where the run lets it, every leg but macOS, whose own question for the camera waits for a person:
the picture's size and bytes, its bright pixels counted and the camera stopped as the answer came (the Simulator's mock
camera, the emulator's emulated one, WebView2's fake one), "This device has no camera." on Linux, and on Android the
system's own question, which the run reads and answers, Don’t Allow first, the run going on while it pauses the app;
the form and the menu, each up while its run waits and gone with its step, and on Android answered by the run; the
rhythm, played on a phone and refused on a desktop; and no `learn` in a tutorial step's run or the Playground's. The run stands in for crossbind cloud with the projects
fixture's
stand-in (`e2e/app-projects/e2e/cloud.mjs`, one stand-in for both runs), runs `crossbind app preview` of
`e2e/app-preview` as the dev session, whose page calls each function the app registers (the sweep), and answers the
flow on `127.0.0.1:27852` with what the stand-in answers next. `e2e/run.mjs` opens the app on this machine, in the
Simulator or on the emulator (`CROSSBIND_APP_PLATFORM`), restarts it where the flow asks, turns a phone's appearance,
hands links as the system does (macOS's through LaunchServices, Windows' and Linux' by a second start, which hands its
link to the app that runs, Android's by an intent that names the test build, iOS's by `simctl openurl`, its question
"Open in “crossbind Lab”?" answered for the test build in the Simulator's own preferences while the run goes), and holds
every rule; a copy of the app that runs beside the run's own fails the run. `--installed` opens the Linux app its Debian
package installed, `--msix` the Windows app its MSIX package installed, and `--shots` keeps a screenshot of each screen
on macOS, in the Simulator and on the emulator. CI runs it on six platforms (`.github/workflows/test-crossbind-app.yml`).
`--persistence` measures instead what the next section holds.

For the Android hybrid test, build with `CROSSBIND_APP_E2E=1 CROSSBIND_APP_HYBRID_E2E=1` and Projects enabled.
Use a fresh phone AVD named `crossbind_lab_hybrid` matching the APK architecture. With `ANDROID_SERIAL` set to that
emulator, run `node app/e2e/run.mjs --hybrid` from the repository root. The test uses a loopback account and opens
one snapshot three times to check that a window regains its original permissions after VR access. It also checks
how a phone handles an unsupported VR request. Add `--manifest` to check just the compiled APK without an emulator.
The OpenXR package's JVM test covers the activity transitions with a simulated runtime.

With `CROSSBIND_APP_PROJECTS=off` the run takes the test build to be one without Projects and tells the flow so, never
asking the page. The flow runs each step that is not Projects', of one that is in part the other part, its sign-ins
from Settings, and in Projects' place a step of its own: the three areas; Settings signed out and signed in, with no
Project data and no preview protocol; a deletion the cloud answers signed out, and one asked signed out, in their own
words; and each of Projects' functions, called as the app's own page, refused as one the app does not have. No
`crossbind app preview` runs, and the run prints each check of the full run that a step of Projects feeds as not run.
A build with Projects run as one without fails, as one without run as one with does. On macOS and in the Simulator
the run first reads what the app declares (`scripts/declared.mjs`) and holds it to its build: none of that list without
Projects, and with them each as the config and the extension give it; in both, the camera's and the app's scheme. CI's
iOS leg runs both builds at each run, and a dispatch of the workflow with `without_projects` runs every leg without
Projects.

`e2e/device-check.md` is what only a real phone shows, and `e2e/linux-desktop-check.md` what only a Linux desktop with a
window manager shows of Learn's dialog step.

## What an app's last moments keep

A web view writes what the page stores (`localStorage`, where Learn and the Playground keep their edits) to the disk a
moment after the page stores it. `--persistence` stores a note as the flow's last edit, ends the app so many ms after
the run heard it, and reads at the next start whether the note was kept. Kept, of two tries:

| Web view | Ended by its user | Killed at 0 ms | 500 ms | 1000 ms | 2000 ms | 4000 ms |
| --- | --- | --- | --- | --- | --- | --- |
| WebKit, macOS 27 | | 1 | 1 | 2 | 2 | 2 |
| WebKitGTK 2.52, Ubuntu 26.04 | | 2 | 2 | 2 | 2 | 2 |
| WebView2 157, Windows x64 | 2 | 0 | 1 | 2 | 2 | 2 |
| WebView2 158, Windows arm64 | 2 | 0 | 0 | 1 | 0 | 0 |
| WebKit, iOS 27 Simulator | 2 | 2 | 2 | 2 | 2 | 2 |
| WebView 124, Android 15 emulator | 0 | 0 | 1 | 2 | 2 | 2 |

Ended by its user: a Windows app's windows asked to close; an iOS app sent to the background by another app's launch,
then ended; an Android app left by Home, then ended at once, as a swipe from the recent apps ends it. On macOS and
Linux the run only kills the app, so theirs are not measured. Killed: the process ended at once, as a crash, a force
quit or the system ends it.

So an edit made in the app's last second can be lost on macOS, Windows and Android where the process ends at once, on
Windows arm64 even four seconds after, and on Android also where its user leaves the app and swipes it away at once.
A Windows app's close keeps it, and iOS and Linux kept it each time. The run restarts the app as the table allows
(`RESTARTS` in `e2e/run.mjs`): Windows and iOS as their user ends it, macOS and Android with a kill 2000 ms after the
note, Linux with one at once.

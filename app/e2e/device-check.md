# crossbind Lab on a real phone

What no runner shows, run on a real iPhone and a real Android phone with the build of the app its maintainer signs, and
on a Mac for the camera's question, which no run can answer there. Each step says what it must show; a step that shows
otherwise is written down with what it showed.

## Learn and the Playground, with no account

1. Open the app: it opens on Learn, with the tutorial's steps by part, and the tabs Learn, Playground, Projects and
   Settings at the bottom of the screen, the system's own, above the system's bar.
2. Open 1.1 A function and press Run: the output reads `Hello, crossbind!` and `2 + 3 = 5`. Change `'crossbind'` in
   `main.js` and press Run again: the output has the new name.
3. Wait two seconds, quit the app and open it again: 1.1's `main.js` still has the change. Change it once more and
   quit at once: write down whether that change is there, beside what the README's "What an app's last moments keep"
   says the Simulator and the emulator kept. Press Reset: the row reads "Discard your changes?"; Keep leaves the
   change, and Discard takes it away and Reset with it.
4. Turn on airplane mode. Run three steps and three samples of the Playground, among them 4.1 A library in your C++ and
   the sample SQLite: each prints its output, and nothing says the network is needed.
5. In the Playground, change a line of `native.cpp`: Run is off, and under it reads "Sign in to compile your own C++ and
   Rust. The samples run as they are." with Sign in. Reset and Discard turn Run on again.
6. Turn the phone's appearance from light to dark and back while a step shows: the app follows each at once, its bars
   with it.
7. Settings: About names the app's version and the crossbind it was built with; Licenses lists what the app carries,
   each with its text; Privacy opens crossbind.dev/privacy/ outside the app.
8. With a step's longest output on the screen (3.2 Option and Result, or what the run's R6 line names), the output takes
   at most four fifths of the screen's height, and the tabs stay in view.
9. Scroll Learn's list halfway and open a step: it moves in over the list, at its top. Close it four ways: by ‹ Learn,
   by Learn's tab pressed again, and on an iPhone by a swipe from the left edge, on Android by Back's gesture, once let
   go halfway back, which leaves the step, and once to its end. The list comes back where it was each time, with no
   flash, and under the finger as it moves. With the list at rest, Learn's tab pressed again scrolls it to its top.
10. Tap in a step's code: the keyboard comes up under the page, Run and the output above it, and an Android phone's tabs
    go under it. Press Run: the output comes into view, and the phone taps once; with an error in `main.js` the tap is
    the system's for one that failed.
11. Press Sign in under a changed `native.cpp`: the sheet comes up from the foot over the tabs, which are back once it
    closes.
12. On a tablet, with a step open, turn it both ways: held wide, the areas stand in the page's own sidebar and the
    lesson beside its code; upright, where the page is under 900 px wide, in the system's tabs. The step stays open.

## The account, Projects and Settings

1. Projects reads "Sign in to open your projects on this device." Press Sign in: crossbind cloud's page opens, on an
   iPhone in the system's sign-in sheet over the app, not in the phone's browser; on Android in a Custom Tab of the
   system's browser. Sign in there with Apple, then sign out in the app and again with Google, then with GitHub: each
   goes back to the app with no code, and Projects names the account at its top. Once more, with the browser still
   signed in to the cloud, the page lists the accounts it is signed in to: one goes back the same way, Use another
   account signs in to one more, and Cancel goes back with nothing changed. Close
   the sheet before signing in: on an iPhone the app shows Projects signed out, with no words; on Android, Back from
   the Custom Tab leaves the app's sheet saying "Finish signing in on the page that opened.", whose Cancel ends it.
   On macOS, Windows and Linux, sign in once with each of the three: on macOS in the system's sheet, on Windows and
   Linux in the default browser, whose tab then says "Signed in to crossbind as <account>. You can close this tab."
2. On a computer on the same network, run `crossbind app preview` in a project signed in to the same account, then
   press Refresh: the project is listed with its address. Tap it: the sheet says it checks the address, then reads
   "Open <project>?", Runs as the account, From the address. Open shows the project; the preview's own menu closes it,
   and Projects shows again.
3. On an iPhone, a link `https://crossbind.dev/open/?s=<session>` from Messages or Notes opens the app with no question,
   on that session's Open sheet. A link `dev.crossbind.lab://open?s=<session>` asks "Open in “crossbind Lab”?" first, and
   Open opens the same sheet. On the Android phone, `adb shell pm get-app-links dev.crossbind.lab` reads `verified` for
   crossbind.dev first; then the same `https` link from a message opens the app with no question, on that session's
   Open sheet. The QR code `crossbind app preview` prints in the terminal, scanned by the iPhone's Camera and by the
   Android phone's camera, does the same.
4. In the Playground, change a line of `native.cpp` and press Run: "Compiling…", then the output, and under Run how many
   compiles are left today. In airplane mode the output reads "Compiling needs the network. The samples run as they
   are."
5. Settings: the account with Sign out. Add account signs in to a second one, which is then in use, marked ✓; a tap on
   the first uses it at once, and Projects lists its previews alone. Both are there after the app starts again, and Sign
   out leaves the other in use. Delete account… asks to type delete before its button turns on. Project data
   lists the project opened in 2; once the project asked for the camera and its user allowed it, Camera reads Allowed
   with Revoke. Clear data… asks before it clears.
6. Projects on a phone: pull the list down: the system's spinner shows and the list is read again. With a list longer than
   the screen, scroll down and drag: it scrolls, with no spinner. Tap a session: its row reads Checking, then the system's
   sheet comes up, with a light tap as Open is pressed; swiped down, it opens nothing.

## A preview, with the device-check project

`e2e/app-device-check` is a project for these steps: a block of controls for each check with a line under it that says
what happened, and at the bottom a log of every line with its time, which Select the log selects to copy and send. In a
preview from a dev server the same lines show in the terminal that runs it. On a computer on the phone's network, in
the repository, signed in with `crossbind login` to the account the phone is signed in to:

```sh
pnpm install
pnpm --filter @crossbind/e2e-app-device-check run video   # its 60 s video, once; it needs ffmpeg
cd e2e/app-device-check
pnpm exec crossbind app preview                           # device-check, from a dev server
DEVICE_CHECK_PROJECT=2 pnpm exec crossbind app preview    # device-check-2, in a second terminal, for 10 and 11
pnpm exec crossbind app preview --cloud                   # a snapshot of device-check, for 12
```

1. In Projects, open device-check: the page shows device-check, its origin, and "6 * 7 = 42, from the project's C++",
   its native code's answer. The Preview label at the top of the screen stays above everything in the steps below.
2. Storage: press Save a note, then Read: localStorage, IndexedDB and OPFS each hold the note.
3. Camera: press Camera on: the app asks "Allow “device-check” to use the camera?" with Don't Allow and Allow. Allow it,
   and the phone's own question the first time: the camera shows small. Camera off stops it. Rear camera on shows the
   rear one: on a headset the room, where Camera on shows its user's avatar.
4. Location: press Where am I: the app asks "Allow “device-check” to use your location?", then the phone's own question
   the first time, and the line reads "a position came, accurate to" a number of metres.
5. Over the page: press Cover the screen: the page turns blue and the Preview label stays above it. Tap the label: its
   menu opens there, with the project's name, the account and where it runs, then Reload, Permissions…, Clear this
   project's data… and Close preview. Leave the menu, by Cancel on Android and by a tap outside it on an iPhone, and
   press Close. Press Full screen: a phone's web view has no full screen for an element, which the line says, on
   Android as "no full screen: TypeError".
6. Video: play the first video and press Seek to the middle: the line reads "seeked, in the page: at 30.0 s of 60.0 s",
   with what is buffered and seekable. Play the second, which has no playsinline: on an iPhone it plays full screen,
   with the Preview label above the player. Pick a video plays one of the phone's own.
7. Ranges: Read 64 KB from the middle reads 206, 65536 bytes, the Content-Range and the time; Read it whole, 200 and
   the file's size.
8. Dialogs: alert(), confirm(), prompt() and A message dialog each show, and the line says what each answered. Press
   alert() again and leave it up: on an iPhone, tap the Preview label above it and press Close preview; on Android,
   Back closes the dialog first, and the next Back the preview. Then Learn's 6.1 A dialog shows its own dialog at Run.
9. Files: Any file and An image each open the system's picker; with a file chosen the line names it and its size, and
   closed with none it reads "the picker closed with no file". On Android, with a picker up, save `index.html` in the
   project, which reloads the page from its dev server: the app comes back to the front with the picker gone, and a
   file chosen on the page that came is named in its line.
10. A second project: open device-check-2. Read: each store holds nothing. Camera on: the app asks again, for
    device-check-2. In the label's menu, Permissions… shows the project's name with Camera on; turn it off and close
    Permissions, by Done on Android: the page loads again, its camera off.
11. Clear: in device-check-2's menu, Clear this project's data… asks "Remove what “device-check-2” keeps on this device:
    its storage and its permissions?", with Cancel and Clear. Clear: the preview closes on Settings, whose Project data
    lists device-check and no longer device-check-2. Open each and Read: device-check-2 holds nothing, device-check its
    note.
12. A snapshot, away from the computer's network: open device-check's snapshot. The first video plays and seeks, Ranges
    reads as in 7, and the phone's count of mobile data rises by about the video's size, 8 MB, not a gigabyte.

On a Mac, with the Mac App Store build:

13. The project's question is a sheet of the preview's window, where Return presses Don't Allow. Clear's question:
    Return and Escape press Cancel.
14. The Preview menu in the menu bar: Permissions lists each kind answered, with its check mark; one turned the other
    way, the page loads again.
15. Files: with Any file's panel up, press Close preview in the Preview menu, then open the project again and with the
    panel up press Reload: the panel goes with the page each time.

## Android's Back

Each step twice: by the gesture, a swipe in from the screen's side, and by the button, with the system's three-button
navigation turned on in its settings.

1. Open a step of Learn: Back closes it, Learn's list shows, and the app stays in front.
2. Signed out, in 1.1 A function, change a line of `native.cpp` and press Sign in under Run: Back closes the sign-in's
   sheet and leaves the step; the next Back closes the step. Reset and Discard.
3. Press Sign in, enter the code on crossbind.dev's device page, and tap the field the app asks for the number in, so
   that the keyboard comes up: the first Back takes the keyboard down and leaves the sheet up; the next closes the sheet.
4. At an area's root with nothing on top, Back leaves the app with the system's own animation of leaving: by the
   gesture, the app shrinks toward the home screen as the finger moves, and comes back if the finger goes back before
   it lets go.
5. On the app's page after a preview ended, Back leaves the app.
6. In the Playground, add `location.assign('/');` at the end of `main.js` and press Run, then Reset and Discard. At
   Learn's root, write down how many Backs leave the app: the emulator's run left at the first, with the page's history
   holding the entries of its frame's navigations, which no touch of its user's made.
7. Open the preview of a project whose page has a text field, as device-check's A field (the part above), and tap the
   field so that the keyboard comes up: the
   first Back takes the keyboard down, and the project's page and the pill stay; the next Back closes the preview, or
   goes back to the project's page before where it has one. Tap the field between the two, and the second Back takes
   the keyboard down again.
8. In the Playground after 6's Run, with its entries behind the page, tap the editor so that the keyboard comes up: the
   first Back takes the keyboard down and the Playground stays; the next Back does what 6 wrote down.
9. With TalkBack on, in the preview of a project whose page has two text fields: tap one so that the keyboard comes up,
   Back, tap the other, Back, and write down what the second Back did. TalkBack's tap may reach the page as no touch,
   and then the second Back closes the preview where it would have taken the keyboard down.
10. With a keyboard paired to the phone and the system's setting to show the on-screen keyboard beside it off, in the
   preview of a project whose page has a text field, tap the field and press Back twice: write down whether a keyboard
   showed on the screen and what each Back did. Where none showed, the first Back may change nothing on the screen,
   and the second closes the preview (`docs/known-issues.md`, "Android's first Back takes down a keyboard that is not
   on the screen").

## Learn's steps that use the device

1. Learn ends with the part This device: 6.1 A dialog, 6.2 The clipboard, 6.3 The camera, 6.4 A form, 6.5 A menu and
   6.6 A rhythm you feel.
2. Open 6.1 A dialog and press Run: where Run and Reset were, the row reads "This step asks to show a dialog." with
   Don’t Allow and Allow. Press Allow: the system's dialog shows a greeting for the hour, as "Good evening, crossbind!";
   close it, and the output reads "The dialog closed:" with the same greeting. Press Run again: the step asks again.
3. Press Run, then Don’t Allow: no dialog shows, and the output reads "Error: This step was not allowed to show a
   dialog." in the warning's colour.
4. Copy a word in another app. Open 6.2 The clipboard, press Run, then Don’t Allow: pasting elsewhere still pastes that
   word. Press Run, then Allow: the output reads "On the clipboard: steps-that-use-the-device", and pasting elsewhere
   pastes it.
5. In 6.2's `main.js`, call `learn.call('clipboard.writeText', { text })` four times: one question, and the fourth call
   ends the run with "Error: This step has called clipboard.writeText 3 times." Reset and Discard.
6. Press Run, and with the question up press the Playground's tab and come back to Learn: the question is gone, Run is
   back, and nothing was written to the clipboard. The same with the phone's home screen and back to the app; on
   Android, Back with the question up leaves the step, and the run with it.
7. With the app newly installed, open 6.3 The camera and press Run: the row reads "This step asks to use the camera."
   with Don’t Allow and Allow. Press Don’t Allow: the output reads "Error: This step was not allowed to use the camera.",
   and the system asks nothing.
8. Press Run, then Allow: the system asks once for crossbind Lab, with the text "Learn’s camera step takes one picture, and
   a project you open in crossbind Lab may use the camera. crossbind Lab asks you first." on an iPhone, and "Allow
   crossbind Lab to take pictures and record video?" on Android; write down its words as they show. While it is up the run
   waits. Press Don’t Allow there: the output reads "Error: The camera is off for crossbind Lab in the system’s settings."
9. Allow the camera for crossbind Lab (on an iPhone in Settings, crossbind Lab, Camera; on Android at the system's next question,
   While using the app), press Run, then Allow: the system's camera indicator comes on (an iPhone's green dot, Android's
   green camera chip) and goes out within a few seconds, and the output reads a count of bright pixels, as "18204 bright
   pixels". Turned to a lamp, the count is larger.
10. In 6.3's `main.js`, call `learn.camera()` four times: one question, three pictures, and the fourth ends the run with
    "Error: This step has called camera 3 times." Reset and Discard.
11. Open 6.4 A form, press Run, then Allow: the system's form asks for a year. Type 2026 and press Done: the output reads
    "2026 is MMXXVI". Run it again and close the form without an answer: the output reads "Cancelled".
12. Open 6.5 A menu, press Run, then Allow: the system's menu lists the planets. Pick Mars: the output reads "70 kg on
    Mars reads 26.4".
13. Open 6.6 A rhythm you feel, press Run, then Allow: the phone taps SOS, three light, three heavy and longer, three
    light, and the output then reads "Played". Leave the step halfway: the taps stop.

## On a Mac: Learn's camera step

macOS asks its own question for the camera before the page hears of it, and only a person answers it, so the app's run
on macOS allows the camera nothing. With the app opened from the Finder or the Dock, whose camera answer is reset
(`tccutil reset Camera dev.crossbind.lab`):

1. Open 6.3 The camera, press Run, then Allow: macOS asks once for crossbind Lab, "“crossbind Lab” would like to access the
   camera.", with the text "Learn’s camera step takes one picture, and a project you open in crossbind Lab may use the
   camera. crossbind Lab asks you first."; write down its words as they show. While it is up the run waits.
2. Press Don’t Allow there: the output reads "Error: The camera is off for crossbind Lab in the system’s settings." Press
   Run and Allow again: the same words, and macOS asks nothing.
3. Allow the camera for crossbind Lab in System Settings, Privacy & Security, Camera. Press Run, then Allow: the menu bar's
   camera indicator comes on for about 2.5 s, the output reads a count of bright pixels, and the indicator goes out as
   it comes.
4. Reset the camera's answer again, press Run and Allow, and quit the app while macOS's question is up: the question
   stays on the screen until it is answered, and answering it turns no camera on.

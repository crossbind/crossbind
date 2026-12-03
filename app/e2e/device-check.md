# The crossbind app on a real phone

What no runner shows, run on a real iPhone and a real Android phone with the build of the app its maintainer signs, and
on a Mac for the camera's question, which no run can answer there. Each step says what it must show; a step that shows
otherwise is written down with what it showed.

## Learn and the Playground, with no account

1. Open the app: it opens on Learn, with the tutorial's steps by part, and the tabs Learn, Playground, Projects and
   Settings at the bottom of the screen, above the system's own bar.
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

## The account, Projects and Settings

1. Projects reads "Sign in to open your projects on this device." Press Sign in: the sheet shows a code and the minutes
   it works for. Copy code and open page opens crossbind.dev's device page, the code on the clipboard: on an iPhone in
   a sheet over the app, not in the phone's browser; on Android in a Custom Tab of the system's browser. Enter it
   there, and type in the app the number the page shows: Projects names the account at its top.
2. On a computer on the same network, run `crossbind app preview` in a project signed in to the same account, then
   press Refresh: the project is listed with its address. Tap it: the sheet says it checks the address, then reads
   "Open <project>?", Runs as the account, From the address. Open shows the project; the preview's own menu closes it,
   and Projects shows again.
3. On an iPhone, a link `https://crossbind.dev/open/?s=<session>` from Messages or Notes opens the app with no question,
   on that session's Open sheet. A link `dev.crossbind.app://open?s=<session>` asks "Open in “crossbind”?" first, and
   Open opens the same sheet. On the Android phone, `adb shell pm get-app-links dev.crossbind.app` reads `verified` for
   crossbind.dev first; then the same `https` link from a message opens the app with no question, on that session's
   Open sheet. The QR code `crossbind app preview` prints in the terminal, scanned by the iPhone's Camera and by the
   Android phone's camera, does the same.
4. In the Playground, change a line of `native.cpp` and press Run: "Compiling…", then the output, and under Run how many
   compiles are left today. In airplane mode the output reads "Compiling needs the network. The samples run as they
   are."
5. Settings: the account with Sign out; Delete account… asks to type delete before its button turns on. Project data
   lists the project opened in 2; once the project asked for the camera and its user allowed it, Camera reads Allowed
   with Revoke. Clear data… asks before it clears.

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
7. Open the preview of a project whose page has a text field, and tap the field so that the keyboard comes up: the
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

1. Learn ends with the part This device: 6.1 A dialog, 6.2 The clipboard and 6.3 The camera.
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
8. Press Run, then Allow: the system asks once for crossbind, with the text "Learn’s camera step takes one picture, and
   a project you open in crossbind may use the camera. crossbind asks you first." on an iPhone, and "Allow
   crossbind to take pictures and record video?" on Android; write down its words as they show. While it is up the run
   waits. Press Don’t Allow there: the output reads "Error: The camera is off for crossbind in the system’s settings."
9. Allow the camera for crossbind (on an iPhone in Settings, crossbind, Camera; on Android at the system's next question,
   While using the app), press Run, then Allow: the system's camera indicator comes on (an iPhone's green dot, Android's
   green camera chip) and goes out within a few seconds, and the output reads a count of bright pixels, as "18204 bright
   pixels". Turned to a lamp, the count is larger.
10. In 6.3's `main.js`, call `learn.camera()` four times: one question, three pictures, and the fourth ends the run with
    "Error: This step has called camera 3 times." Reset and Discard.

## On a Mac: Learn's camera step

macOS asks its own question for the camera before the page hears of it, and only a person answers it, so the app's run
on macOS allows the camera nothing. With the app opened from the Finder or the Dock, whose camera answer is reset
(`tccutil reset Camera dev.crossbind.app`):

1. Open 6.3 The camera, press Run, then Allow: macOS asks once for crossbind, "“crossbind” would like to access the
   camera.", with the text "Learn’s camera step takes one picture, and a project you open in crossbind may use the
   camera. crossbind asks you first."; write down its words as they show. While it is up the run waits.
2. Press Don’t Allow there: the output reads "Error: The camera is off for crossbind in the system’s settings." Press
   Run and Allow again: the same words, and macOS asks nothing.
3. Allow the camera for crossbind in System Settings, Privacy & Security, Camera. Press Run, then Allow: the menu bar's
   camera indicator comes on for about 2.5 s, the output reads a count of bright pixels, and the indicator goes out as
   it comes.
4. Reset the camera's answer again, press Run and Allow, and quit the app while macOS's question is up: the question
   stays on the screen until it is answered, and answering it turns no camera on.

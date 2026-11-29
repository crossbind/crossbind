# The crossbind app on a real phone

What no runner shows, run on a real iPhone and a real Android phone with the build of the app its maintainer signs.
Each step says what it must show; a step that shows otherwise is written down with what it showed.

## Learn and the Playground, with no account

1. Open the app: it opens on Learn, with the tutorial's steps by part, and the tabs Learn, Playground and Settings at
   the bottom of the screen, above the system's own bar.
2. Open 1.1 A function and press Run: the output reads `Hello, crossbind!` and `2 + 3 = 5`. Change `'crossbind'` in
   `main.js` and press Run again: the output has the new name.
3. Wait two seconds, quit the app and open it again: 1.1's `main.js` still has the change. Change it once more and
   quit at once: write down whether that change is there, beside what the README's "What an app's last moments keep"
   says the Simulator and the emulator kept. Press Reset: the row reads "Discard your changes?"; Keep leaves the
   change, and Discard takes it away and Reset with it.
4. Turn on airplane mode. Run three steps and three samples of the Playground, among them 4.1 A library in your C++ and
   the sample SQLite: each prints its output, and nothing says the network is needed.
5. In the Playground, change a line of `native.cpp`: Run is off, and under it reads "Sign in to compile your own C++ and
   Rust. The samples run as they are." Reset and Discard turn Run on again.
6. Turn the phone's appearance from light to dark and back while a step shows: the app follows each at once, its bars
   with it.
7. Settings: About names the app's version and the crossbind it was built with; Licenses lists what the app carries,
   each with its text; Privacy opens crossbind.dev/privacy/ outside the app.
8. With a step's longest output on the screen (3.2 Option and Result, or what the run's R6 line names), the output takes
   at most four fifths of the screen's height, and the tabs stay in view.

Compiling with an account, Projects and Settings' account come with the app's next pull request, and the steps that
use the device with the one after it; their device checks are added here then.

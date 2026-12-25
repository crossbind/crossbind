# crossbind Lab on a Linux desktop

What CI's Linux leg cannot show, as it runs the app under Xvfb with no window manager and presses no dialog: Learn's
dialog step where a window manager gives the system's dialog the focus, as a desktop's does. The app's host tells its
page that the app went inactive once the dialog takes the focus from the app's window; the step's run goes on while its
own dialog is up (`src/relay.js`). Each step says what it must show; a step that shows otherwise is written down with
what it showed.

On the desktop, build the app as the README's Build says, which makes its Debian package,
`release/crossbind-lab-linux-<arch>.deb`; install that package, and open crossbind Lab from the desktop's list of apps.

1. Open Learn, then 6.1 A dialog, and press Run: where Run and Reset were, the row reads "This step asks to show a
   dialog." with Don’t Allow and Allow.
2. Press Allow: the system's dialog shows a greeting for the hour, as "Good evening, crossbind!", over the app's window,
   and has the focus. Press OK: the output reads "The dialog closed:" with the same greeting.
3. Press Run, then Allow, and with the dialog up bring another window in front, a terminal's or a browser's. Bring the
   app back, its dialog still up, and press OK: the output reads "The dialog closed:" with the greeting.

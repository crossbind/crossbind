package dev.crossbind.extension.back;

import android.view.Window;
import android.view.WindowInsets;

import dev.crossbind.app.BackHolder;
import dev.crossbind.app.Extension;
import dev.crossbind.app.ExtensionHost;

import org.json.JSONObject;

// Back held for a page while its call of back.take is open: a callback of the call's own on the activity's dispatcher,
// which tells the page it took Back and sends it each Back but the keyboard's; of several, the newest hears it. The
// call's cancel, as the page lets go of it or goes, takes the callback away. On the UI thread.
public final class BackExtension implements Extension {
    // Over the host's own callback, which goes back in the page's history, and the keyboard's, both PRIORITY_DEFAULT,
    // and under a preview's, PRIORITY_OVERLAY.
    private static final int PRIORITY = BackHolder.PRIORITY_DEFAULT + 1;

    @Override
    public void call(ExtensionHost host, String function, JSONObject options, Call call) {
        if (!"take".equals(function)) {
            call.reject("crossbind: the back extension's Java has no function " + function);
            return;
        }
        Window window = host.activity().getWindow();
        // While the keyboard shows in the activity's window, Back is the keyboard's, as it is with no taker: it takes
        // the keyboard down, and no listener hears it.
        BackHolder back = BackHolder.hold(host.activity(), PRIORITY, () -> {
            WindowInsets insets = window.getDecorView().getRootWindowInsets();
            if (insets == null || !insets.isVisible(WindowInsets.Type.ime())) call.send("back");
            else window.getInsetsController().hide(WindowInsets.Type.ime());
        });
        call.onCancel(back::release);
        call.send("taken");
    }
}

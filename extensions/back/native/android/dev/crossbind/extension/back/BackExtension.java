package dev.crossbind.extension.back;

import android.view.Window;
import android.view.WindowInsets;
import android.window.OnBackInvokedCallback;
import android.window.OnBackInvokedDispatcher;

import dev.crossbind.app.Extension;
import dev.crossbind.app.ExtensionHost;

import org.json.JSONObject;

// Back held for a page while its call of back.take is open: a callback of the call's own on the activity's dispatcher,
// which tells the page it took Back and sends it each Back but the keyboard's; of several, the newest hears it. The
// call's cancel, as the page lets go of it or goes, takes the callback away. On the UI thread.
public final class BackExtension implements Extension {
    // Over the host's own callback, which goes back in the page's history, and the keyboard's, both PRIORITY_DEFAULT,
    // and under a preview's, PRIORITY_OVERLAY.
    private static final int PRIORITY = OnBackInvokedDispatcher.PRIORITY_DEFAULT + 1;

    @Override
    public void call(ExtensionHost host, String function, JSONObject options, Call call) {
        if (!"take".equals(function)) {
            call.reject("crossbind: the back extension's Java has no function " + function);
            return;
        }
        Window window = host.activity().getWindow();
        OnBackInvokedDispatcher dispatcher = host.activity().getOnBackInvokedDispatcher();
        // While the keyboard shows in the activity's window, Back is the keyboard's, as it is with no taker: it takes
        // the keyboard down, and no listener hears it.
        OnBackInvokedCallback back = () -> {
            WindowInsets insets = window.getDecorView().getRootWindowInsets();
            if (insets == null || !insets.isVisible(WindowInsets.Type.ime())) call.send("back");
            else window.getInsetsController().hide(WindowInsets.Type.ime());
        };
        dispatcher.registerOnBackInvokedCallback(PRIORITY, back);
        call.onCancel(() -> dispatcher.unregisterOnBackInvokedCallback(back));
        call.send("taken");
    }
}

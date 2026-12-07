package dev.crossbind.app;

import android.app.Activity;
import android.content.Intent;
import android.webkit.WebView;

// What the host hands an extension's Java, on the UI thread: the app's activity and its WebView, and the activity's
// own ways to ask for permissions and to start an activity for its result, so that the activity's requests and those of
// other extensions never meet the extension's.
public interface ExtensionHost {
    Activity activity();

    // The WebView that shows the page: null before the activity has made it, and on a device without one.
    WebView webView();

    // Asks the app's user for whichever of these permissions it lacks, then runs then, which checks what it was given.
    void afterAsking(String[] permissions, Runnable then);

    // Starts an activity for its result, which then gets on the UI thread, and gives what finishes that activity, on the
    // UI thread, as finishActivity() does. It throws ActivityNotFoundException, as startActivityForResult() does.
    Runnable startForResult(Intent intent, ActivityResult then);

    // Whether the page shows on the WebView's own background, white, which a page of a dark color-scheme the WebView
    // draws dark over, as a browser's does, in place of app.window.backgroundColor; the host keeps it as the system
    // switches between light and dark.
    void setOwnBackground(boolean isOwn);

    interface ActivityResult {
        void onResult(int result, Intent data);
    }
}

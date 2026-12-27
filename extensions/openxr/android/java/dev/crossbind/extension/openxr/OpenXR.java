package dev.crossbind.extension.openxr;

import android.app.Activity;
import dev.crossbind.app.Extension;
import dev.crossbind.app.ExtensionHost;
import org.json.JSONObject;

// Only a resumed activity may start a session. The render thread holds its own
// reference until the runtime has finished releasing the session and instance.
public final class OpenXR implements Extension {
    private static native void resume(Activity activity);
    private static native void pause(Activity activity);

    @Override
    public void onResume(ExtensionHost host) {
        resume(host.activity());
    }

    @Override
    public void onPause(ExtensionHost host) {
        pause(host.activity());
    }

    @Override
    public void onDestroy(ExtensionHost host) {
        pause(host.activity());
    }

    @Override
    public void call(ExtensionHost host, String function, JSONObject options, Call call) {
        call.reject("crossbind: openxr has no Java function " + function);
    }
}

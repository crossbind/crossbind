package dev.crossbind.extension.openxr;

import android.app.Activity;
import android.content.ComponentName;
import android.content.pm.PackageManager;
import dev.crossbind.app.Extension;
import dev.crossbind.app.ExtensionHost;
import org.json.JSONObject;

// Only hybrid builds declare the private, separate immersive task. The normal
// immersive app continues to lend the runtime its own resumed activity.
public final class OpenXR implements Extension {
    private static native void resume(Activity activity, Class<?> launcher, boolean headset, boolean hands, boolean passthrough);
    private static native void pause(Activity activity);
    static native boolean alive(long ticket);
    static native void interrupt(long ticket);

    private static boolean hybrid(Activity activity) {
        try {
            activity.getPackageManager().getActivityInfo(new ComponentName(activity, ImmersiveActivity.class), 0);
            return true;
        } catch (PackageManager.NameNotFoundException absent) {
            return false;
        }
    }

    @Override
    public void onResume(ExtensionHost host) {
        Activity panel = host.activity();
        boolean hybrid = hybrid(panel);
        if (hybrid) ImmersiveActivity.panelResumed(panel);
        PackageManager packages = panel.getPackageManager();
        resume(panel, hybrid ? ImmersiveActivity.class : null,
            hybrid && packages.hasSystemFeature("android.hardware.vr.headtracking"),
            hybrid && packages.hasSystemFeature("oculus.software.handtracking"),
            hybrid && packages.hasSystemFeature("com.oculus.feature.PASSTHROUGH"));
    }

    @Override
    public void onPause(ExtensionHost host) {
        ImmersiveActivity.panelPaused(host.activity());
        pause(host.activity());
    }

    @Override
    public void onDestroy(ExtensionHost host) {
        ImmersiveActivity.panelDestroyed(host.activity());
        pause(host.activity());
    }

    @Override
    public void call(ExtensionHost host, String function, JSONObject options, Call call) {
        call.reject("crossbind: openxr has no Java function " + function);
    }
}

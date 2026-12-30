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
        // A Quest declares neither head tracking nor passthrough, which every one with minSdk's Android has.
        boolean quest = packages.hasSystemFeature("oculus.hardware.standalone_vr");
        resume(panel, hybrid ? ImmersiveActivity.class : null,
            hybrid && (quest || packages.hasSystemFeature("android.hardware.vr.headtracking")),
            hybrid && packages.hasSystemFeature("oculus.software.handtracking"),
            hybrid && (quest || packages.hasSystemFeature("com.oculus.feature.PASSTHROUGH")));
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

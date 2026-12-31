package dev.crossbind.extension.openxr;

import android.app.Activity;
import android.content.Intent;
import dev.crossbind.app.ExtensionHost;
import java.util.concurrent.TimeUnit;

// The main thread is the UI. The real, JNI-attached render thread queues
// launches and teardowns here just as it would through Android's Looper.
public final class Harness extends Activity implements ExtensionHost {
    private static native void install(Class<?> type);
    private static native void send(String command, int page);
    private static native String poll();

    private final OpenXR extension = new OpenXR();
    private Intent intent;
    private boolean refuse;
    private ImmersiveActivity surface;
    public Activity activity() { return this; }
    public void startActivity(Intent request) {
        assert request.target == ImmersiveActivity.class && request.action.equals(Intent.ACTION_MAIN);
        assert (request.flags & Intent.FLAG_ACTIVITY_NEW_TASK) != 0;
        if (refuse) throw new SecurityException();
        intent = request;
    }

    private static void pump() throws Exception {
        Runnable work = ui.poll(2, TimeUnit.SECONDS);
        assert work != null;
        work.run();
    }

    private static void expect(String wanted) throws Exception {
        for (int i = 0; i < 2000; ++i) {
            String answer = poll();
            if (answer != null) {
                assert answer.contains(wanted) : "expected " + wanted + ", got " + answer;
                return;
            }
            Thread.sleep(1);
        }
        throw new AssertionError("no answer for " + wanted);
    }

    private void enter(int page, String result) throws Exception {
        send("start", page);
        pump();
        extension.onPause(this);
        surface = new ImmersiveActivity();
        surface.setIntent(intent);
        surface.onCreate(null);
        assert !surface.isFinishing();
        surface.onResume();
        expect(result);
    }

    private void returned(boolean home) throws Exception {
        pump();
        assert surface.removed && surface.returnedHome == home;
        surface.onPause();
        surface.onDestroy();
        extension.onResume(this);
        assert ui.isEmpty() && !isFinishing();
    }

    // A stopped session answers within a few milliseconds.
    private static void quiet() throws Exception {
        Thread.sleep(50);
        String answer = poll();
        assert answer == null : "expected a running session, got " + answer;
    }

    private void run() throws Exception {
        packages.hybrid = true;
        extension.onResume(this);
        send("supported", -1); expect("does not reach");
        send("supported", 1); expect("no");
        send("start", 1); expect("needs an XR headset");
        extension.onPause(this);
        send("start", 1); expect("needs a resumed activity");
        packages.features.add("android.hardware.vr.headtracking");
        extension.onResume(this);
        send("supported", 1); expect("yes");
        send("handTracking", 1); expect("no");
        send("passthrough", 1); expect("no");
        extension.onPause(this);
        // What a Quest 3 declares of these: neither head tracking nor passthrough.
        packages.features.clear();
        packages.features.add("oculus.hardware.standalone_vr");
        packages.features.add("oculus.software.handtracking");
        extension.onResume(this);
        send("handTracking", 1); expect("yes");
        send("passthrough", 1); expect("yes");
        assert intent == null && ui.isEmpty();

        refuse = true;
        send("start", 1); pump(); expect("could not resume"); pump();
        refuse = false;
        send("fail", 1);
        enter(1, "runtime refused"); returned(true);
        enter(1, "started");
        send("end", 1); expect("done"); returned(true);

        // Back dismisses the project. A reload or untrusted page cannot reset it.
        enter(1, "started");
        surface.getOnBackInvokedDispatcher().callback.onBackInvoked();
        expect("done"); returned(true);
        send("start", 1); expect("reopen this preview from Lab");
        send("load", 2); send("load", -1);
        send("start", 2); expect("reopen this preview from Lab");
        send("load", 0);
        // The headset sleeps, or the system covers VR: the same session goes on after it.
        enter(2, "started");
        surface.onPause(); quiet();
        surface.onResume(); quiet();
        assert !surface.isFinishing() && ui.isEmpty();
        surface.onPause();
        extension.onResume(this);
        expect("done"); pump();
        assert surface.removed && !surface.returnedHome && ui.isEmpty();
        surface.onDestroy();
        send("start", 2); expect("reopen this preview from Lab");
        send("load", 0);
        enter(2, "started");
        surface.onPause(); send("exit", 2);
        expect("done"); returned(false);
        send("load", 0);
        enter(2, "started");
        surface.onPause(); surface.onDestroy();
        expect("done"); pump();
        extension.onResume(this);
        send("start", 2); expect("reopen this preview from Lab");
        send("load", 0);
        enter(3, "started");
        send("exit", 3); expect("done"); returned(true);
        send("start", 3); expect("reopen this preview from Lab");

        // Lost page during launch. Even restoring the intent later cannot enter.
        send("load", 0);
        send("start", 4); pump(); send("cancel", 4); pump();
        ImmersiveActivity stale = new ImmersiveActivity();
        stale.setIntent(intent);
        stale.onCreate(null);
        assert stale.isFinishing();
        stale.onDestroy();
        enter(4, "started"); send("cancel", 4); returned(true);

        // Ordinary app pages may retry after Back. Destroying the owner always stops XR.
        enter(0, "started");
        surface.getOnBackInvokedDispatcher().callback.onBackInvoked();
        expect("done"); returned(true);
        // Android 12 has no dispatcher and tells the activity.
        android.os.Build.VERSION.SDK_INT = 32;
        enter(0, "started");
        surface.onBackPressed();
        expect("done"); returned(true);
        android.os.Build.VERSION.SDK_INT = 34;
        enter(0, "started");
        extension.onDestroy(this);
        expect("done"); returned(false);

        // Pure immersive keeps using its own activity and the real probe path.
        extension.onPause(this);
        packages.hybrid = false;
        extension.onResume(this);
        send("supported", 0); expect("yes");
        send("start", 0); expect("started");
        extension.onPause(this);
        expect("done");
        assert ui.isEmpty();
    }

    public static void main(String[] args) throws Exception {
        System.load(args[0]);
        install(ImmersiveActivity.class);
        try {
            new Harness().run();
        } finally {
            send("quit", 0);
        }
    }
}

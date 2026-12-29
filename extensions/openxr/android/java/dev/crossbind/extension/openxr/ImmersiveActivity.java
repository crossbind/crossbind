package dev.crossbind.extension.openxr;

import android.app.Activity;
import android.app.PendingIntent;
import android.content.Intent;
import android.os.Build;
import android.os.Bundle;
import android.window.OnBackInvokedCallback;
import android.window.OnBackInvokedDispatcher;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;

// A private OpenXR surface, with no WebView or second module. The panel and its
// page own the session. A restored intent alone can never re-enter VR.
public final class ImmersiveActivity extends Activity {
    private static final String TICKET = "dev.crossbind.openxr.ticket";
    private static final class Launch {
        final Activity panel;
        final long ticket;
        final CountDownLatch ready = new CountDownLatch(1);
        volatile ImmersiveActivity target;

        Launch(Activity panel, long ticket) {
            this.panel = panel;
            this.ticket = ticket;
        }

        boolean isBehind() {
            return target != null && ready.getCount() == 0 && !target.foreground;
        }
    }

    // Accessed on the UI thread only. acquire() and release() run on the render thread.
    private static Activity resumedPanel;
    private static Launch pending;
    private Launch launch;
    private boolean foreground, registered;
    private final OnBackInvokedCallback back = () -> leave(true);

    static void panelResumed(Activity panel) {
        // Back at the window with VR behind it: the user left the session.
        if (pending != null && (pending.panel != panel || pending.isBehind())) abandon();
        resumedPanel = panel;
    }

    static void panelPaused(Activity panel) {
        if (resumedPanel == panel) resumedPanel = null;
    }

    static void panelDestroyed(Activity panel) {
        panelPaused(panel);
        if (pending != null && pending.panel == panel) abandon();
    }

    private static void abandon() {
        OpenXR.interrupt(pending.ticket);
        close(pending, false);
    }

    // JNI entry. Keep the UI thread free while waiting for onResume. If the page
    // goes away or the app quits, the worker can exit even when the UI is blocked.
    static Activity acquire(Activity panel, long ticket) throws InterruptedException {
        Launch request = new Launch(panel, ticket);
        panel.runOnUiThread(() -> {
            if (pending != null || resumedPanel != panel || panel.isFinishing() || panel.isDestroyed() || !OpenXR.alive(ticket)) {
                request.ready.countDown();
                return;
            }
            pending = request;
            try {
                panel.startActivity(new Intent(panel, ImmersiveActivity.class)
                    .setAction(Intent.ACTION_MAIN).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                    .putExtra(TICKET, ticket));
            } catch (RuntimeException refused) {
                request.ready.countDown();
            }
        });
        for (int i = 0; i < 100 && OpenXR.alive(ticket); ++i) {
            if (request.ready.await(100, TimeUnit.MILLISECONDS)) return request.target;
        }
        return null;
    }

    // JNI entry. A late teardown must never finish a subsequent session.
    static void release(Activity panel, long ticket) {
        panel.runOnUiThread(() -> {
            if (pending != null && pending.panel == panel && pending.ticket == ticket) close(pending, true);
        });
    }

    private static void close(Launch request, boolean returnToPanel) {
        pending = null;
        request.ready.countDown();
        ImmersiveActivity target = request.target;
        if (target == null) return;
        target.launch = null;
        if (returnToPanel && target.foreground && resumedPanel != request.panel &&
                !request.panel.isFinishing() && !request.panel.isDestroyed()) {
            target.showPanel(request.panel);
        }
        if (!target.isFinishing() && !target.isDestroyed()) target.finishAndRemoveTask();
    }

    // Horizon Home accepts a pending panel intent. Reuse the original task and
    // deliver onNewIntent to its existing activity, keeping the page intact.
    private void showPanel(Activity panel) {
        if (!"Oculus".equalsIgnoreCase(Build.MANUFACTURER) && !"Meta".equalsIgnoreCase(Build.MANUFACTURER)) return;
        Intent restore = new Intent(this, panel.getClass()).setAction(Intent.ACTION_MAIN)
            .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_REORDER_TO_FRONT);
        try {
            PendingIntent open = PendingIntent.getActivity(this, 0, restore,
                PendingIntent.FLAG_CANCEL_CURRENT | PendingIntent.FLAG_ONE_SHOT | PendingIntent.FLAG_IMMUTABLE);
            startActivity(new Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_HOME)
                .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK).putExtra("extra_launch_in_home_pending_intent", open));
        } catch (RuntimeException unavailable) {
            // Removing the separate task below also uncovers the previous activity on Android.
        }
    }

    @Override protected void onCreate(Bundle state) {
        super.onCreate(state);
        long ticket = getIntent().getLongExtra(TICKET, 0);
        if (pending == null || pending.ticket != ticket || pending.target != null || !OpenXR.alive(ticket)) {
            finish();
            return;
        }
        launch = pending;
        launch.target = this;
        getOnBackInvokedDispatcher().registerOnBackInvokedCallback(OnBackInvokedDispatcher.PRIORITY_DEFAULT, back);
        registered = true;
    }

    @Override protected void onResume() {
        super.onResume();
        if (launch == null || !OpenXR.alive(launch.ticket)) {
            finish();
            return;
        }
        foreground = true;
        launch.ready.countDown();
    }

    private void leave(boolean returnToPanel) {
        if (launch == null) return;
        OpenXR.interrupt(launch.ticket);
        close(launch, returnToPanel);
    }

    // A sleeping headset or a system screen pauses VR. The runtime stops the session's
    // frames and starts them again, so the session waits here for the next onResume.
    @Override protected void onPause() {
        foreground = false;
        super.onPause();
    }

    @Override protected void onDestroy() {
        leave(false);
        if (registered) getOnBackInvokedDispatcher().unregisterOnBackInvokedCallback(back);
        super.onDestroy();
    }
}

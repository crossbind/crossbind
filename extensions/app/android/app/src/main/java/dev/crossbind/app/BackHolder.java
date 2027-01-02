package dev.crossbind.app;

import android.app.Activity;
import android.os.Build;
import android.window.OnBackInvokedCallback;

import java.util.ArrayList;
import java.util.List;

// Who hears the system's Back in the host's activity: of those that hold it, the newest of the highest priority, as
// Android 13's own dispatcher has it, whose priorities these are. Android 12, which has none, tells the activity. On the
// UI thread.
public final class BackHolder {
    // Android 13's OnBackInvokedDispatcher's, by their values, as Android 12 lacks the class.
    public static final int PRIORITY_DEFAULT = 0;
    public static final int PRIORITY_OVERLAY = 1_000_000;

    private static final List<BackHolder> HOLDERS = new ArrayList<>();
    private static int keys;

    private final Activity activity;
    private final int priority;
    private final Runnable then;
    // An OnBackInvokedCallback on Android 13 and later.
    private Object callback;

    private BackHolder(Activity activity, int priority, Runnable then) {
        this.activity = activity;
        this.priority = priority;
        this.then = then;
    }

    // Holds Back until release().
    public static BackHolder hold(Activity activity, int priority, Runnable then) {
        BackHolder holder = new BackHolder(activity, priority, then);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) holder.callback = Dispatcher.register(activity, priority, then);
        else HOLDERS.add(holder);
        return holder;
    }

    public void release() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) Dispatcher.unregister(activity, callback);
        else HOLDERS.remove(this);
    }

    // How many keys but Back its user has let go of, for a holder that lets go once its user acts: a WebView tells its
    // own listener of none.
    public static int keys() {
        return keys;
    }

    static void keyUp() {
        keys += 1;
    }

    // As the activity goes: Android 13's dispatcher goes with it.
    static void releaseAll(Activity activity) {
        HOLDERS.removeIf((holder) -> holder.activity == activity);
    }

    // Whether one that holds Back took it, on Android 12.
    static boolean isTaken(Activity activity) {
        BackHolder top = null;
        for (BackHolder holder : HOLDERS) {
            if (holder.activity == activity && (top == null || holder.priority >= top.priority)) top = holder;
        }
        if (top == null) return false;
        top.then.run();
        return true;
    }

    // Apart, as Android 12 has none of its classes.
    private static final class Dispatcher {
        static Object register(Activity activity, int priority, Runnable then) {
            OnBackInvokedCallback callback = then::run;
            activity.getOnBackInvokedDispatcher().registerOnBackInvokedCallback(priority, callback);
            return callback;
        }

        static void unregister(Activity activity, Object callback) {
            activity.getOnBackInvokedDispatcher().unregisterOnBackInvokedCallback((OnBackInvokedCallback) callback);
        }
    }
}

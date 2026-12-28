package dev.crossbind.check;

import android.app.Activity;
import android.app.Application;
import android.app.Instrumentation;
import android.content.Context;
import android.content.Intent;
import android.content.pm.ActivityInfo;
import android.os.Binder;
import android.os.Bundle;
import android.os.Parcel;
import java.lang.reflect.Field;
import java.util.concurrent.Callable;
import java.util.concurrent.FutureTask;

// Run Android lifecycle callbacks on the app thread. newActivity creates a test
// instance without launching a task, attaching a window or injecting device input.
abstract class Headless extends Instrumentation {
    final <T> T onMain(Callable<T> action) throws Exception {
        FutureTask<T> task = new FutureTask<>(action);
        runOnMainSync(task);
        return task.get();
    }

    final Activity open(Bundle state) throws Exception {
        return onMain(() -> {
            Context context = getTargetContext();
            Class<?> type = context.getClassLoader().loadClass(context.getPackageName() + ".MainActivity");
            Intent intent = new Intent(context, type);
            ActivityInfo info = context.getPackageManager().getActivityInfo(intent.getComponent(), 0);
            Activity activity = newActivity(type, context, new Binder(), (Application) context.getApplicationContext(),
                intent, info, info.name, null, null, null);
            activity.setTheme(info.getThemeResource());
            callActivityOnCreate(activity, state);
            callActivityOnStart(activity);
            if (state != null) callActivityOnRestoreInstanceState(activity, state);
            callActivityOnResume(activity);
            if (activity.getWindow().getDecorView().isAttachedToWindow()) throw new AssertionError("Attached window");
            return activity;
        });
    }

    final void resume(Activity activity) throws Exception {
        onMain(() -> {
            callActivityOnPause(activity);
            callActivityOnStop(activity);
            callActivityOnRestart(activity);
            callActivityOnStart(activity);
            callActivityOnResume(activity);
            return null;
        });
    }

    final Bundle close(Activity activity) throws Exception {
        return onMain(() -> {
            callActivityOnPause(activity);
            callActivityOnStop(activity);
            Bundle state = new Bundle();
            callActivityOnSaveInstanceState(activity, state);
            callActivityOnDestroy(activity);
            // Restore from a real parcel rather than retaining the original objects.
            Parcel parcel = Parcel.obtain();
            try {
                parcel.writeBundle(state);
                parcel.setDataPosition(0);
                return parcel.readBundle(activity.getClassLoader());
            } finally {
                parcel.recycle();
            }
        });
    }

    final Object field(Activity activity, String name) throws Exception {
        Field member = activity.getClass().getDeclaredField(name);
        member.setAccessible(true);
        return onMain(() -> member.get(activity));
    }
}

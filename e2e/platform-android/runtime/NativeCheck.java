package dev.crossbind.check;

import android.app.Activity;
import android.os.Bundle;
import android.os.Process;
import android.os.SystemClock;
import android.system.Os;
import android.system.OsConstants;
import android.util.Log;
import android.view.KeyEvent;
import android.webkit.WebView;
import java.lang.reflect.InvocationTargetException;
import java.lang.reflect.Method;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.FutureTask;
import java.util.concurrent.TimeUnit;

// Run inside the installed debug package, using its own DEX and ABI-selected libraries.
public final class NativeCheck extends Headless {
    // A cold renderer may start concurrently with the emulator's background services.
    private static final long WEB_TIMEOUT_MS = 45000;

    @Override public void onCreate(Bundle options) {
        super.onCreate(options);
        start();
    }

    @Override public void onStart() {
        Bundle result = new Bundle();
        result.putInt("pid", Process.myPid());
        result.putLong("pages", Os.sysconf(OsConstants._SC_PAGESIZE));
        try {
            String packageName = getTargetContext().getPackageName();
            result.putBoolean("round", getTargetContext().getResources().getConfiguration().isScreenRound());
            ClassLoader loader = getTargetContext().getClassLoader();
            String checks = packageName.equals("dev.crossbind.tv") ? television(loader) : watch(loader);
            result.putString("native", "PASS " + packageName + " " + checks);
            finish(Activity.RESULT_OK, result);
        } catch (Throwable failure) {
            result.putString("native", Log.getStackTraceString(failure));
            finish(Activity.RESULT_CANCELED, result);
        }
    }

    private String television(ClassLoader loader) throws Exception {
        Method reply = loader.loadClass("dev.crossbind.tv.Screenings").getDeclaredMethod("reply", byte[].class);
        reply.setAccessible(true);
        if (!"42".equals(reply.invoke(null, new byte[]{18, 24}))
                || !"510".equals(reply.invoke(null, new byte[]{-1, -1}))) throw new AssertionError("TV JNI");
        for (byte[] frame : new byte[][]{null, new byte[0], new byte[1], new byte[3]}) {
            if (!"Expected two bytes".equals(reply.invoke(null, frame))) throw new AssertionError("Malformed TV frame");
        }
        // The first response must come from the real bridge.js embedded in the APK.
        String ready = """
            window.replies === undefined
                && location.href === 'https://appassets.androidplatform.net/assets/index.html'
                && document.getElementById('features')?.textContent.includes('Native check passed (18 + 24 = 42)')
            """;
        Activity activity = open(null);
        Bundle saved;
        try {
            WebView page = (WebView) field(activity, "page");
            if (page == null) throw new AssertionError("WebView lacks ArrayBuffer or message listener support");
            awaitScript(page, ready, "true");
            navigation(activity, page);
            // Send malformed messages followed by valid bytes through that same listener.
            evaluate(page, """
                window.replies = [];
                screenings.onmessage = event => replies.push(event.data);
                screenings.postMessage('wrong type');
                screenings.postMessage(new Uint8Array([1]).buffer);
                screenings.postMessage(new Uint8Array([255, 255]).buffer);
                screenings.postMessage(new Uint8Array([18, 24]).buffer);
                """);
            awaitScript(page, "window.replies", "[\"Expected two bytes\",\"Expected two bytes\",\"510\",\"42\"]");
            // A fresh document must drop our test callback and rerun its own bridge.js.
            runOnMainSync(page::reload);
            awaitScript(page, ready, "true");
        } finally {
            saved = close(activity);
        }
        Activity reopened = open(saved);
        try {
            awaitScript((WebView) field(reopened, "page"), ready, "true");
        } finally {
            close(reopened);
        }
        return "WebView " + WebView.getCurrentWebViewPackage().versionName
            + " bridge.js → ArrayBuffer → JNI → 42, type and length rejected, recovered 510 and 42, reload 42"
            + ", D-pad, Back, pause/resume, reopen 42";
    }

    private void navigation(Activity activity, WebView page) throws Exception {
        // Test the app's command handler directly. No key event is sent to Android.
        Method navigate = activity.getClass().getDeclaredMethod("navigate", WebView.class, int.class, boolean.class, Runnable.class);
        navigate.setAccessible(true);
        CompletableFuture<Boolean> exited = new CompletableFuture<>();
        Runnable exit = () -> exited.complete(true);
        for (int code : new int[]{KeyEvent.KEYCODE_DPAD_RIGHT, KeyEvent.KEYCODE_DPAD_DOWN, KeyEvent.KEYCODE_DPAD_CENTER}) {
            if (!(boolean) onMain(() -> navigate.invoke(null, page, code, true, exit))) throw new AssertionError("D-pad");
        }
        onMain(() -> navigate.invoke(null, page, KeyEvent.KEYCODE_DPAD_CENTER, false, exit));
        String detail = "document.getElementById('details').hidden ? null : document.getElementById('title').textContent";
        awaitScript(page, detail, "\"First Light\"");
        resume(activity);
        awaitScript(page, detail, "\"First Light\"");
        onMain(() -> navigate.invoke(null, page, KeyEvent.KEYCODE_BACK, true, exit));
        awaitScript(page, detail, "null");
        if (exited.isDone()) throw new AssertionError("Back from details must return to the menu");
        for (int code : new int[]{KeyEvent.KEYCODE_DPAD_LEFT, KeyEvent.KEYCODE_DPAD_UP, KeyEvent.KEYCODE_ENTER}) {
            onMain(() -> navigate.invoke(null, page, code, true, exit));
        }
        awaitScript(page, detail, "\"Last Ferry\"");
        onMain(() -> navigate.invoke(null, page, KeyEvent.KEYCODE_BACK, true, exit));
        awaitScript(page, detail, "null");
        if (exited.isDone()) throw new AssertionError("Second detail closed the app");
        onMain(() -> navigate.invoke(null, page, KeyEvent.KEYCODE_BACK, true, exit));
        exited.get(WEB_TIMEOUT_MS, TimeUnit.MILLISECONDS);
    }

    private String evaluate(WebView page, String script) throws Exception {
        CompletableFuture<String> value = new CompletableFuture<>();
        runOnMainSync(() -> page.evaluateJavascript(script, value::complete));
        return value.get(WEB_TIMEOUT_MS, TimeUnit.MILLISECONDS);
    }

    private void awaitScript(WebView page, String script, String expected) throws Exception {
        long deadline = SystemClock.elapsedRealtime() + WEB_TIMEOUT_MS;
        String actual;
        do {
            actual = evaluate(page, script);
            if (expected.equals(actual)) return;
            Thread.sleep(100);
        } while (SystemClock.elapsedRealtime() < deadline);
        throw new AssertionError("Expected " + expected + ", got " + actual + " from " + script);
    }

    private String watch(ClassLoader loader) throws Exception {
        Method step = loader.loadClass("dev.crossbind.wear.Counter").getDeclaredMethod("step", int.class, int.class);
        step.setAccessible(true);
        for (int start : new int[]{0, 98}) {
            FutureTask<Integer> count = new FutureTask<>(() -> {
                int laps = (int) step.invoke(null, start, 0);
                for (int i = 0; i < 3; i++) laps = (int) step.invoke(null, laps, 1);
                return laps;
            });
            Thread worker = new Thread(count);
            worker.start();
            worker.join();
            if (count.get() != (start + 3) % 100) throw new AssertionError("Wear JNI");
        }
        for (int[] args : new int[][]{{100, 1}, {-1, 0}, {2, -1}, {2, 2}}) {
            try {
                step.invoke(null, args[0], args[1]);
                throw new AssertionError("Bad lap or step accepted");
            } catch (InvocationTargetException expected) {
                if (!(expected.getCause() instanceof IllegalArgumentException)) throw expected;
            }
        }
        Activity activity = open(null);
        Bundle state;
        try {
            increment(activity, 1);
            resume(activity);
            increment(activity, 2);
        } finally {
            state = close(activity);
        }
        if (state.getInt("laps", -1) != 2) throw new AssertionError("Saved laps");
        if (!((ExecutorService) field(activity, "worker")).awaitTermination(5, TimeUnit.SECONDS)) {
            throw new AssertionError("Activity worker did not shut down");
        }
        Activity reopened = open(state);
        try {
            increment(reopened, 3);
        } finally {
            close(reopened);
        }
        return "JNI, Hermes, C++, worker restart, wrap and invalid input, pause/resume, saved 2, reopened 3";
    }

    private void increment(Activity activity, int expected) throws Exception {
        Method count = activity.getClass().getDeclaredMethod("count", int.class);
        count.setAccessible(true);
        onMain(() -> count.invoke(activity, 1));
        long deadline = SystemClock.elapsedRealtime() + 5000;
        do {
            if ((int) field(activity, "laps") == expected) return;
            Thread.sleep(25);
        } while (SystemClock.elapsedRealtime() < deadline);
        throw new AssertionError("Expected " + expected + " laps");
    }
}

package dev.crossbind.benchprobe;

import android.app.Activity;
import android.graphics.Canvas;
import android.graphics.Paint;
import android.graphics.Rect;
import android.os.Handler;
import android.os.Looper;
import android.view.Choreographer;
import android.view.ViewGroup;
import android.widget.EditText;
import android.widget.FrameLayout;
import dev.crossbind.app.Extension;
import dev.crossbind.app.ExtensionHost;
import java.util.HashMap;
import java.util.Map;
import org.json.JSONArray;
import org.json.JSONObject;

// A private editor inside this activity. No input dispatch to other windows.
public final class BenchInput implements Extension {
    private Editor editor;
    private int generation;

    private static final class Editor extends EditText implements Choreographer.FrameCallback {
        private final Paint strip = new Paint();
        private int serial;
        private Handler normalQueue, asyncQueue;
        private boolean trace;
        private boolean queueClock;
        private double normal, asynchronous;
        private String expected;
        private long start;
        private double late, edit, first, answer;
        private Call pending;
        private Choreographer clock;
        private boolean recordPaints;
        private JSONArray paints, signals;
        private String owner;
        private final Activity activity;
        private boolean watching;
        private double cancelled, marked;

        void trackDraw() {
            clock = Choreographer.getInstance();
            clock.postFrameCallback(this);
        }

        @Override public void doFrame(long frameTimeNanos) {
            // Sample actual callback delivery, not the scheduled vsync time.
            if (clock == null) return;
            if (pending != null && edit >= 0) signals.put((Object) elapsed());
            clock.postFrameCallback(this);
        }

        @Override protected void onDetachedFromWindow() {
            if (clock != null) clock.removeFrameCallback(this);
            clock = null;
            super.onDetachedFromWindow();
        }

        Editor(Activity activity) {
            super(activity);
            this.activity = activity;
            setSingleLine(true);
            setShowSoftInputOnFocus(false);
            setCursorVisible(false);
        }

        boolean visible() {
            return isShown() && hasWindowFocus() && getGlobalVisibleRect(new Rect());
        }

        void fail(String reason) {
            if (pending != null) pending.reject(reason);
            pending = null;
        }

        private double elapsed() {
            return (System.nanoTime() - start) / 1e6;
        }

        void begin(Call call, int delay, boolean trace) {
            if (!visible() || pending != null || delay < 3 || (delay > 11 && delay < 27) || delay > 35) {
                call.reject("Invalid input trial");
                return;
            }
            this.trace = trace;
            if (trace && normalQueue == null) {
                normalQueue = new Handler(Looper.getMainLooper());
                asyncQueue = Handler.createAsync(Looper.getMainLooper());
            }
            normal = asynchronous = -1;
            int next = ++serial;
            pending = call;
            expected = String.format(java.util.Locale.ROOT, "Crossbind  ·  %04d", next);
            edit = first = answer = -1;
            if (recordPaints) paints = new JSONArray();
            if (clock != null) signals = new JSONArray();
            call.onCancel(() -> { if (serial == next) pending = null; });
            long requested = System.nanoTime() + delay * 1000000L;
            postDelayed(() -> {
                if (pending == null || serial != next) return;
                if (!visible()) {
                    fail("Hidden during input");
                    return;
                }
                start = System.nanoTime();
                late = (start - requested) / 1e6;
                getText().replace(0, length(), expected);
                if (edit < 0) fail("Missing text change");
            }, delay);
            postDelayed(() -> {
                if (serial == next && pending != null) fail("Input or draw timeout");
            }, 3000);
        }

        @Override protected void onTextChanged(CharSequence value, int start, int before, int count) {
            super.onTextChanged(value, start, before, count);
            if (pending == null) return;
            if (edit >= 0 || !expected.contentEquals(value)) {
                fail("Unexpected edit");
                return;
            }
            edit = elapsed();
            invalidate();
            pending.send(serial);
            if (trace) {
                // Post both markers after the edit invalidates its view. A
                // marker still pending at the final draw stays unmeasured.
                int next = serial;
                normalQueue.post(() -> { if (serial == next) normal = elapsed(); });
                asyncQueue.post(() -> { if (serial == next) asynchronous = elapsed(); });
            }
        }

        @Override protected void onDraw(Canvas canvas) {
            super.onDraw(canvas);
            if (pending == null || edit < 0) return;
            if (!visible() || !expected.contentEquals(getText())) {
                fail("Invalid editor draw");
                return;
            }
            strip.setColor(answer < 0 ? 0xffe87e18 : 0xff16884a);
            canvas.drawRect(0, 0, 5, getHeight(), strip);
            double draw = elapsed();
            if (recordPaints) paints.put((Object) draw);
            if (first < 0) first = draw;
            if (answer < 0) return;
            Map<String, Object> sample = Map.of("id", serial, "late", late, "edit", edit,
                "first", first, "answer", answer, "draw", draw);
            if (trace || queueClock || recordPaints) sample = new HashMap<>(sample);
            if (recordPaints) sample.put("paints", paints);
            if (clock != null) sample.put("signals", signals);
            if (trace || queueClock) sample.put("origin", start / 1e6);
            if (trace) {
                sample.put("normal", normal);
                sample.put("asynchronous", asynchronous);
            }
            pending.resolve(new JSONObject(sample));
            pending = null;
        }
    }

    private void remove() {
        if (editor == null) return;
        editor.fail("Editor removed");
        if (editor.getParent() instanceof ViewGroup) ((ViewGroup) editor.getParent()).removeView(editor);
        editor = null;
    }

    @Override public void onDestroy(ExtensionHost host) {
        if (editor != null && editor.activity == host.activity()) remove();
    }

    @Override public void call(ExtensionHost host, String name, JSONObject options, Call call) {
        String action = options.optString("action");
        // The native binding supplies the window and page, independently of
        // the generation returned when the fixture mounts a new editor.
        String owner = "input".equals(name) ? null : name.substring(name.indexOf(':') + 1);
        // The two clock samples bracket the editor's entire lifetime.
        if ("clock".equals(action)) {
            call.resolve(System.nanoTime() / 1e6);
            return;
        }
        if ("mount".equals(action) && editor == null) {
            Activity activity = host.activity();
            editor = new Editor(activity);
            editor.owner = owner;
            ++generation;
            float density = activity.getResources().getDisplayMetrics().density;
            FrameLayout.LayoutParams params = new FrameLayout.LayoutParams((int)(300 * density), (int)(52 * density));
            params.setMargins((int)(20 * density), (int)(96 * density), 0, 0);
            activity.addContentView(editor, params);
            editor.recordPaints = options.optBoolean("trackDraw");
            if (editor.recordPaints && options.optBoolean("signals")) editor.trackDraw();
            editor.requestFocus();
            call.resolve(owner == null ? null : generation);
            return;
        }
        if (editor == null) {
            call.reject("Missing editor");
            return;
        }
        if (editor.activity != host.activity() || !java.util.Objects.equals(owner, editor.owner) ||
                (owner != null && options.optInt("generation", -1) != generation)) {
            call.reject("Stale editor");
            return;
        }
        switch (action) {
            case "state": {
                Map<String, Object> state = new HashMap<>(Map.of("visible", editor.visible(),
                    "key", editor.hasWindowFocus(), "hz", editor.getDisplay().getRefreshRate()));
                if (owner != null) state.put("watching", editor.watching);
                call.resolve(new JSONObject(state));
                break;
            }
            case "watch": {
                if (owner == null || editor.watching || editor.pending != null) {
                    call.reject("Invalid watch");
                    return;
                }
                Editor target = editor;
                int id = target.serial + 1;
                target.watching = true;
                target.cancelled = target.marked = -1;
                call.onCancel(() -> {
                    if (editor != target) return;
                    target.watching = false;
                    if (target.serial == id && target.pending != null && target.edit >= 0) {
                        target.cancelled = target.elapsed();
                    }
                });
                break;
            }
            case "mark":
                if (owner == null || editor.pending == null || options.optInt("id") != editor.serial ||
                        editor.watching || editor.cancelled < 0 || editor.marked >= 0 || editor.answer >= 0) {
                    call.reject("Mark out of order");
                    return;
                }
                editor.marked = editor.elapsed();
                call.resolve(null);
                break;
            case "follow":
                if (owner == null || options.optInt("id") != editor.serial || editor.answer < 0) {
                    call.reject("Normal command out of order");
                    return;
                }
                call.resolve(new JSONObject(Map.of("cancelled", editor.cancelled, "marked", editor.marked,
                    "followed", editor.elapsed(), "id", editor.serial)));
                break;
            case "start":
                if (owner != null && !editor.watching) {
                    call.reject("Watch not registered");
                    return;
                }
                // The queue diagnostic needs a clock origin but no extra Handler tasks.
                editor.queueClock = owner != null && options.optBoolean("queueClock");
                editor.begin(call, options.optInt("delay"), options.optBoolean("trace"));
                break;
            case "ack":
                if (editor.pending == null || editor.edit < 0 || editor.answer >= 0 || options.optInt("id") != editor.serial ||
                        (owner != null && editor.marked < 0)) {
                    call.reject("Stale acknowledgement");
                    return;
                }
                editor.answer = editor.elapsed();
                editor.invalidate();
                call.resolve(null);
                break;
            case "unmount":
                remove();
                call.resolve(null);
                break;
            default:
                call.reject("Invalid input action");
        }
    }
}

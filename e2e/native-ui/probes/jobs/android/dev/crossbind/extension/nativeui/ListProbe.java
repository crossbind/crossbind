package dev.crossbind.extension.nativeui;

import android.graphics.drawable.BitmapDrawable;
import android.graphics.drawable.Drawable;
import android.os.Debug;
import android.os.Process;
import android.view.View;
import android.view.ViewGroup;
import android.view.ViewTreeObserver;
import android.widget.AbsListView;
import android.widget.ListView;
import dev.crossbind.app.Extension;
import dev.crossbind.app.ExtensionHost;
import java.util.ArrayList;
import java.util.Map;
import org.json.JSONObject;

// Test-only driver for the fixture's own ListView. Observe after layout so a page
// swap has applied its new first position before reading the adapter's global IDs.
public final class ListProbe implements Extension {
    private Motion motion;
    private Opening opening;

    // Observe actual layout independently of WebView's first animation tick.
    // Both native durations start at the baseline resources call.
    private static final class Opening implements ViewTreeObserver.OnPreDrawListener {
        private final View root;
        private final long start = System.nanoTime();
        private double layoutMs = -1, picturesMs = -1;
        private String failure;

        Opening(View root) {
            this.root = root;
            root.getViewTreeObserver().addOnPreDrawListener(this);
        }

        @Override public boolean onPreDraw() {
            double elapsed = (System.nanoTime() - start) / 1e6;
            ListView list = find(root);
            if (list != null && list.getChildCount() >= 2) {
                if (layoutMs < 0) layoutMs = elapsed;
                try {
                    if (missing(list) == 0) {
                        picturesMs = elapsed;
                        stop();
                    }
                } catch (RuntimeException error) {
                    failure = error.toString();
                    stop();
                }
            }
            if (elapsed > 5000) stop();
            return true;
        }

        void stop() {
            ViewTreeObserver observer = root.getViewTreeObserver();
            if (observer.isAlive()) observer.removeOnPreDrawListener(this);
        }
    }

    private static ListView find(View root) {
        if (root instanceof ListView && "Profile records".equals(root.getContentDescription())) return (ListView) root;
        if (root instanceof ViewGroup) {
            ViewGroup group = (ViewGroup) root;
            for (int i = 0; i < group.getChildCount(); i++) {
                ListView found = find(group.getChildAt(i));
                if (found != null) return found;
            }
        }
        return null;
    }

    private static int missing(ListView list) {
        int absent = 0;
        for (int i = 0; i < list.getChildCount(); ++i) {
            ListCell cell = (ListCell) list.getChildAt(i);
            ListCell.Picture image = (ListCell.Picture) cell.getChildAt(0);
            long id = list.getItemIdAtPosition(list.getFirstVisiblePosition() + i);
            if (!("tiles/" + id % 448 + ".png").equals(image.source))
                throw new IllegalStateException("Recycled image source mismatch");
            Drawable drawable = image.getDrawable();
            if (!(drawable instanceof BitmapDrawable) || ((BitmapDrawable) drawable).getBitmap() == null) absent++;
        }
        return absent;
    }

    private static final class Motion implements ViewTreeObserver.OnPreDrawListener {
        final ListView list;
        final int stride;
        final AbsListView.OnScrollListener listener;
        final ArrayList<Double> times = new ArrayList<>(), offsets = new ArrayList<>();
        final ArrayList<Long> bases = new ArrayList<>();
        final ArrayList<Integer> counts = new ArrayList<>(), absent = new ArrayList<>();
        static final int[] STOPS = {0, 160, 80, 260, 130, 410, 175};
        long start, scrollCpuNanos;
        String failure;

        Motion(ListView list) {
            this.list = list;
            stride = list.getChildAt(1).getTop() - list.getChildAt(0).getTop();
            listener = (AbsListView.OnScrollListener) list.getAdapter();
            // scrollListBy alone does not put the adapter in its pagination state.
            listener.onScrollStateChanged(list, AbsListView.OnScrollListener.SCROLL_STATE_TOUCH_SCROLL);
            list.getViewTreeObserver().addOnPreDrawListener(this);
            list.postInvalidateOnAnimation();
        }

        @Override public boolean onPreDraw() {
            long now = System.nanoTime();
            if (start == 0) start = now;
            double elapsed = (now - start) / 1e6;
            try {
                if (list.getChildCount() == 0) throw new IllegalStateException("Empty viewport");
                int first = list.getFirstVisiblePosition();
                int y = (int) list.getItemIdAtPosition(first) * stride + list.getPaddingTop() - list.getChildAt(0).getTop();
                times.add(elapsed);
                // Normalize to the same 58-point reference rows as the iOS trace.
                offsets.add(y * 58.0 / stride);
                bases.add(list.getItemIdAtPosition(0));
                counts.add(list.getCount());
                absent.add(missing(list));
                if (elapsed >= 4350) {
                    stop();
                    return true;
                }
                double phase = Math.max(0, Math.min(6, (elapsed - 150) * .0015));
                int i = Math.min(5, (int) phase);
                int target = (int) Math.round((STOPS[i] + (STOPS[i + 1] - STOPS[i]) * (phase - i)) * stride);
                // ListView limits a single scroll to less than one viewport.
                int step = Math.max(1, list.getHeight() / 2);
                long cpu = Debug.threadCpuTimeNanos();
                for (int delta = target - y; delta != 0;) {
                    int move = Math.max(-step, Math.min(step, delta));
                    list.scrollListBy(move);
                    delta -= move;
                }
                scrollCpuNanos += Debug.threadCpuTimeNanos() - cpu;
                list.postInvalidateOnAnimation();
            } catch (RuntimeException error) {
                failure = error.toString();
                stop();
            }
            return true;
        }

        void stop() {
            if (list.getViewTreeObserver().isAlive()) list.getViewTreeObserver().removeOnPreDrawListener(this);
            listener.onScrollStateChanged(list, AbsListView.OnScrollListener.SCROLL_STATE_IDLE);
        }
    }

    private void stopMotion() {
        if (motion != null) motion.stop();
        motion = null;
    }

    private void stopOpening() {
        if (opening != null) opening.stop();
        opening = null;
    }

    @Override public void onDestroy(ExtensionHost host) {
        stopOpening();
        stopMotion();
    }

    @Override public void call(ExtensionHost host, String name, JSONObject options, Call call) {
        if ("resources".equals(name)) {
            if (options.optBoolean("observeList")) {
                stopOpening();
                opening = new Opening(host.activity().getWindow().getDecorView());
            } else if (opening != null) {
                Opening trace = opening;
                stopOpening();
                if (trace.failure != null) { call.reject(trace.failure); return; }
                if (trace.picturesMs < 0) { call.reject("Incomplete first list draw"); return; }
                call.resolve(new JSONObject(Map.of("cpuMs", Process.getElapsedCpuTime(), "mainCpuMs", Debug.threadCpuTimeNanos() / 1e6,
                    "layoutMs", trace.layoutMs, "picturesMs", trace.picturesMs)));
                return;
            }
            call.resolve(new JSONObject(Map.of("cpuMs", Process.getElapsedCpuTime(), "mainCpuMs", Debug.threadCpuTimeNanos() / 1e6)));
            return;
        }
        if ("endFrames".equals(name)) {
            Motion trace = motion;
            if (trace == null) { call.reject("Missing list trace"); return; }
            stopMotion();
            if (trace.failure != null) { call.reject(trace.failure); return; }
            call.resolve(new JSONObject(Map.of("scrollCpuMs", trace.scrollCpuNanos / 1e6,
                "times", trace.times, "offsets", trace.offsets,
                "bases", trace.bases, "counts", trace.counts, "missing", trace.absent)));
            return;
        }
        ListView list = find(host.activity().getWindow().getDecorView());
        boolean ready = list != null && list.getChildCount() >= 2 && missing(list) == 0;
        if ("imagesReady".equals(name)) { call.resolve(ready); return; }
        if (!ready || !"startFrames".equals(name) || !options.optBoolean("paged")
                || !"table".equals(options.optString("scroll")) || motion != null) {
            call.reject("Expected a ready paged ListView");
            return;
        }
        motion = new Motion(list);
        call.resolve(new JSONObject(Map.of("width", list.getWidth(), "height", list.getHeight(), "stride", motion.stride)));
    }
}

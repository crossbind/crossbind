package dev.crossbind.extension.nativeui;

import android.animation.Animator;
import android.animation.AnimatorListenerAdapter;
import android.animation.ValueAnimator;
import android.app.Activity;
import android.content.res.Configuration;
import android.os.LocaleList;
import android.view.Gravity;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowInsets;
import android.view.WindowManager;
import android.webkit.WebView;
import android.widget.FrameLayout;
import android.widget.ImageView;
import android.window.BackEvent;
import android.window.OnBackAnimationCallback;
import android.window.OnBackInvokedDispatcher;

import dev.crossbind.app.Extension.Call;
import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.function.BooleanSupplier;

// API 34+. Only the newest live preview owns a system back callback.
final class HistoryGesture implements OnBackAnimationCallback {
    private final Activity activity;
    private final View page;
    private final ImageView previous;
    private final ArrayList<View> moving = new ArrayList<>();
    private final Runnable timeout = this::reset;
    private ValueAnimator settling;
    private boolean moved, committing;
    private float direction;
    private Call stream;
    private long captureId;
    private PageSnapshot pendingCover;
    // Of a stack of the page's own, which keeps no entry in the history, and rests while another of its tabs shows.
    private String own;
    private boolean resting;
    private int night;
    private LocaleList locales;

    private int priority() {
        // Beside back.take's, so that of the two the newest hears Back.
        return own == null ? OnBackInvokedDispatcher.PRIORITY_DEFAULT : OnBackInvokedDispatcher.PRIORITY_DEFAULT + 1;
    }

    private static int night(View view) {
        return view.getResources().getConfiguration().uiMode & Configuration.UI_MODE_NIGHT_MASK;
    }

    private static LocaleList locales(View view) {
        return view.getResources().getConfiguration().getLocales();
    }

    // The newest preview that does not rest owns the system's back callback.
    private static HistoryGesture top(ArrayDeque<HistoryGesture> stack) {
        for (HistoryGesture each : stack) if (!each.resting) return each;
        return null;
    }

    private static void handOver(OnBackInvokedDispatcher dispatcher, HistoryGesture from, HistoryGesture to) {
        if (from == to) return;
        if (from != null) {
            dispatcher.unregisterOnBackInvokedCallback(from);
            from.reset();
        }
        if (to != null) dispatcher.registerOnBackInvokedCallback(to.priority(), to);
    }

    static void rest(Activity activity, ArrayDeque<HistoryGesture> stack, String own, boolean resting) {
        HistoryGesture before = top(stack);
        for (HistoryGesture each : stack) if (own.equals(each.own)) each.resting = resting;
        handOver(activity.getOnBackInvokedDispatcher(), before, top(stack));
    }

    // Only the cover immediately paired with this push may share its pixels.
    PageSnapshot takeCover(long id) {
        if (id == 0 || id != captureId) return null;
        mountPreview();
        PageSnapshot result = pendingCover;
        pendingCover = null;
        return result;
    }

    private void mountPreview() {
        if (previous.getParent() != null || !(page.getParent() instanceof ViewGroup)) return;
        ViewGroup parent = (ViewGroup) page.getParent();
        parent.addView(previous, parent.indexOfChild(page));
    }

    private HistoryGesture(Activity activity, View page, ImageView previous) {
        this.activity = activity;
        this.page = page;
        this.previous = previous;
    }

    static void start(Activity activity, WebView web, Call call, ArrayDeque<HistoryGesture> stack,
                      long captureId, boolean reuseOnly, long notifyAt, NativeScreen root, String own, BooleanSupplier current) {
        if (!current.getAsBoolean() || stack.size() >= 3 || (own == null && !web.canGoBack())) {
            call.resolve(null);
            return;
        }
        // Include bridge queueing and the copy itself. Keep the common path
        // to one ready message and send at most one progress message.
        boolean progress = captureId != 0 && notifyAt > 0;
        boolean notified = progress && System.currentTimeMillis() >= notifyAt;
        if (notified) call.send("capturing");
        View area = PageSnapshot.area(web);
        PageSnapshot.capture(activity, area, call, null, false, root, snapshot -> {
            if (!current.getAsBoolean() || stack.size() >= 3 || (own == null && !web.canGoBack())) {
                call.resolve(null);
                return;
            }
            if (progress && !notified && System.currentTimeMillis() >= notifyAt) call.send("capturing");
            // Native-only stack pushes disable progress and claim the matching
            // cover immediately before both visibility updates.
            attach(activity, web, area, snapshot, call, stack, captureId, reuseOnly,
                captureId != 0 && reuseOnly && notifyAt == 0, own);
        });
    }

    private static void attach(Activity activity, View page, View area, PageSnapshot snapshot, Call call,
                               ArrayDeque<HistoryGesture> stack, long captureId, boolean reuseOnly, boolean deferMount, String own) {
        ImageView previous = new ImageView(activity);
        previous.setScaleType(ImageView.ScaleType.FIT_XY);
        previous.setImageBitmap(snapshot.bitmap);
        previous.setImportantForAccessibility(View.IMPORTANT_FOR_ACCESSIBILITY_NO);
        previous.setVisibility(View.INVISIBLE);
        ViewGroup parent = (ViewGroup) page.getParent();
        FrameLayout.LayoutParams bounds = new FrameLayout.LayoutParams(area.getWidth(), area.getHeight());
        // FrameLayout adds the system insets to child margins. The bitmap
        // starts at the parent's origin or the page's physical position.
        bounds.gravity = Gravity.TOP | Gravity.LEFT;
        bounds.leftMargin = (area == page ? page.getLeft() : 0) - parent.getPaddingLeft();
        bounds.topMargin = (area == page ? page.getTop() : 0) - parent.getPaddingTop();
        // For paired native roots, join the cover's layout instead of
        // requesting a traversal while the ready message is in flight.
        if (deferMount) previous.setLayoutParams(bounds);
        else parent.addView(previous, parent.indexOfChild(page), bounds);
        HistoryGesture back = new HistoryGesture(activity, page, previous);
        back.stream = call;
        back.captureId = captureId;
        back.own = own;
        back.night = night(page);
        back.locales = locales(page);
        if (captureId != 0) back.pendingCover = snapshot;
        OnBackInvokedDispatcher dispatcher = activity.getOnBackInvokedDispatcher();
        HistoryGesture covered = top(stack);
        stack.push(back);
        // The host registered its history callback first. back.take and the preview
        // use higher priorities and must still be able to intercept this gesture.
        handOver(dispatcher, covered, back);
        call.onCancel(() -> {
            HistoryGesture before = top(stack);
            stack.remove(back);
            handOver(dispatcher, before, top(stack));
            if (previous.getParent() == parent) parent.removeView(previous);
            previous.setImageDrawable(null);
        });
        call.send(reuseOnly && captureId != 0 ? "reusable" : "ready");
    }

    private boolean keyboard() {
        WindowInsets insets = page.getRootWindowInsets();
        return insets != null && insets.isVisible(WindowInsets.Type.ime());
    }

    @Override public void onBackStarted(BackEvent event) {
        if (committing || previous.getDrawable() == null || !page.isAttachedToWindow()) return;
        reset();
        View area = PageSnapshot.area(page);
        boolean fits = previous.getParent() == null
            ? previous.getLayoutParams().width == area.getWidth() && previous.getLayoutParams().height == area.getHeight()
            : previous.getWidth() == area.getWidth() && previous.getHeight() == area.getHeight();
        if (ValueAnimator.areAnimatorsEnabled() && !keyboard() && night == night(page) && locales.equals(locales(page)) && (activity.getWindow().getAttributes().flags & WindowManager.LayoutParams.FLAG_SECURE) == 0
                && fits) {
            // A gesture may arrive before the matching cover, or without one.
            mountPreview();
            // The host's bars and older previews stay fixed. Embedded controls
            // are siblings above the WebView and travel with its content.
            ViewGroup parent = (ViewGroup) page.getParent();
            for (int i = parent.indexOfChild(page); i < parent.getChildCount(); ++i) {
                View child = parent.getChildAt(i);
                if (child.getVisibility() != View.VISIBLE || (area == page && (child.getBottom() <= page.getTop()
                        || child.getTop() >= page.getBottom()))) continue;
                child.setPivotX(page.getLeft() + page.getWidth() / 2f - child.getLeft());
                child.setPivotY(page.getTop() + page.getHeight() / 2f - child.getTop());
                moving.add(child);
            }
            previous.setAlpha(.7f);
            previous.setVisibility(View.VISIBLE);
        }
    }

    @Override public void onBackProgressed(BackEvent event) {
        if (committing || settling != null || previous.getVisibility() != View.VISIBLE) return;
        float progress = event.getProgress();
        // A held back button comes from no edge.
        direction = event.getSwipeEdge() == BackEvent.EDGE_RIGHT ? -1 : 1;
        moved = true;
        for (View child : moving) {
            child.setTranslationX(direction * page.getWidth() * .32f * progress);
            child.setScaleX(1 - .08f * progress);
            child.setScaleY(1 - .08f * progress);
        }
        previous.setAlpha(.7f + .3f * progress);
    }

    private void reset() {
        pendingCover = null;
        page.removeCallbacks(timeout);
        committing = false;
        if (settling != null) {
            settling.removeAllListeners();
            settling.cancel();
            settling = null;
        }
        for (View child : moving) {
            child.setTranslationX(0);
            child.setScaleX(1);
            child.setScaleY(1);
            child.resetPivot();
        }
        moving.clear();
        previous.setVisibility(View.INVISIBLE);
        moved = false;
    }

    @Override public void onBackCancelled() {
        if (committing) return;
        // Android may already have animated progress back to zero.
        if (!moved || Math.abs(page.getTranslationX()) < 1 || !ValueAnimator.areAnimatorsEnabled()) reset();
        else settle(false);
    }

    @Override public void onBackInvoked() {
        if (committing) return;
        if (keyboard()) {
            reset();
            activity.getWindow().getInsetsController().hide(WindowInsets.Type.ime());
            return;
        }
        if (!moved || settling != null || !ValueAnimator.areAnimatorsEnabled()) {
            reset();
            stream.send("back");
            return;
        }
        settle(true);
    }

    private void settle(boolean commit) {
        // Keep the preview until the outgoing page and its native siblings
        // finish travelling. Popstate releases the preview after commit.
        committing = commit;
        float start = page.getTranslationX();
        float end = commit ? direction * page.getWidth() : 0;
        float scale = page.getScaleX();
        float alpha = previous.getAlpha();
        settling = ValueAnimator.ofFloat(0, 1);
        settling.setDuration(160);
        settling.addUpdateListener(animation -> {
            float t = animation.getAnimatedFraction();
            for (View child : moving) {
                child.setTranslationX(start + (end - start) * t);
                if (!commit) {
                    child.setScaleX(scale + (1 - scale) * t);
                    child.setScaleY(scale + (1 - scale) * t);
                }
            }
            previous.setAlpha(alpha + ((commit ? 1f : .7f) - alpha) * t);
        });
        settling.addListener(new AnimatorListenerAdapter() {
            @Override public void onAnimationEnd(Animator animation) {
                settling = null;
                if (!commit) { reset(); return; }
                // A page ignoring back must not leave a snapshot covering the UI.
                page.postDelayed(timeout, 1000);
                stream.send("commit");
            }
        });
        settling.start();
    }
}

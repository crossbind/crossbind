package dev.crossbind.extension.nativeui;

import android.animation.ValueAnimator;
import android.app.Activity;
import android.graphics.Bitmap;
import android.graphics.BlurMaskFilter;
import android.graphics.Canvas;
import android.graphics.Outline;
import android.graphics.Paint;
import android.graphics.Path;
import android.graphics.Rect;
import android.view.PixelCopy;
import android.view.View;
import android.view.ViewGroup;
import android.view.ViewTreeObserver;
import android.view.WindowManager;
import android.widget.ImageView;

import dev.crossbind.app.Extension.Call;
import java.util.function.Consumer;

// Capture the WebView and its native siblings together, excluding the host bars.
final class PageSnapshot {
    // A bitmap canvas has no elevation lighting. Draw a soft shadow only
    // inside a standard button's insets, leaving its face to the drawable.
    static final class PreviewCanvas extends Canvas {
        PreviewCanvas(Bitmap bitmap) { super(bitmap); }

        void buttonShadow(View button) {
            float z = button.getZ();
            if (z <= 0 || button.getStateListAnimator() == null
                    || button.getOutlineProvider() != android.view.ViewOutlineProvider.BACKGROUND) return;
            Outline outline = new Outline();
            button.getOutlineProvider().getOutline(button, outline);
            Rect rect = new Rect();
            if (!outline.getRect(rect) || outline.getAlpha() <= 0 || rect.isEmpty()
                    || rect.left <= 0 || rect.top <= 0 || rect.right >= button.getWidth()
                    || rect.bottom >= button.getHeight()) return;
            Path shape = new Path();
            shape.addRoundRect(rect.left, rect.top, rect.right, rect.bottom,
                outline.getRadius(), outline.getRadius(), Path.Direction.CW);
            // Approximate the system shadow with a low-opacity blur. Keep
            // its radius and offset proportional to the elevation in pixels.
            Paint paint = new Paint(Paint.ANTI_ALIAS_FLAG);
            paint.setAlpha(Math.round(32 * outline.getAlpha()));
            paint.setMaskFilter(new BlurMaskFilter(z * .75f, BlurMaskFilter.Blur.NORMAL));
            int count = save();
            clipOutPath(shape);
            translate(0, z * .5f);
            drawPath(shape, paint);
            restoreToCount(count);
        }
    }

    final Bitmap bitmap;
    private final View source;
    private final Rect bounds;

    private PageSnapshot(Bitmap bitmap, View source, Rect bounds) {
        this.bitmap = bitmap;
        this.source = source;
        this.bounds = bounds;
    }

    private static Rect bounds(View page) {
        int[] pos = new int[2];
        page.getLocationInWindow(pos);
        return new Rect(pos[0], pos[1], pos[0] + page.getWidth(), pos[1] + page.getHeight());
    }

    static void capture(Activity activity, View page, Call call, PageSnapshot reuse,
                        boolean reuseOnly, NativeScreen root, Consumer<PageSnapshot> ready) {
        int w = page.getWidth(), h = page.getHeight();
        boolean secure = (activity.getWindow().getAttributes().flags & WindowManager.LayoutParams.FLAG_SECURE) != 0;
        if (secure || !ValueAnimator.areAnimatorsEnabled() || !page.isAttachedToWindow() || w <= 0 || h <= 0) {
            call.resolve(null);
            return;
        }
        Rect bounds = bounds(page);
        if (reuse != null && reuse.source == page && reuse.bounds.equals(bounds)) {
            ready.accept(reuse);
            return;
        }
        // With visibility updates already queued, a fresh copy could capture
        // the destination. Decline the animation if the preview is stale.
        if (reuseOnly) {
            call.resolve(null);
            return;
        }
        // Clip the bitmap budget to about 4 MiB even on high-density displays.
        float scale = Math.min(1f, (float) Math.sqrt(1000000d / ((double) w * h)));
        Bitmap bitmap = Bitmap.createBitmap(Math.max(1, Math.round(w * scale)), Math.max(1, Math.round(h * scale)), Bitmap.Config.ARGB_8888);
        if (root != null) {
            // The parent clips its children to the system insets. Match the
            // parent-sized cover without including its fading overlay.
            Canvas canvas = new PreviewCanvas(bitmap);
            canvas.scale((float) bitmap.getWidth() / w, (float) bitmap.getHeight() / h);
            canvas.translate(root.getLeft(), root.getTop());
            canvas.clipRect(0, 0, root.getWidth(), root.getHeight());
            try {
                root.draw(canvas);
            } catch (IllegalArgumentException unsupported) {
                // A platform drawable can still require a hardware canvas.
                // Discard the partial snapshot and allow navigation to finish.
                call.resolve(null);
                return;
            }
            ready.accept(new PageSnapshot(bitmap, page, bounds));
            return;
        }
        // WebView's hardware compositor may leave a software Canvas blank.
        // Copy the last presented frame before JS renders the new route.
        boolean[] cancelled = { false };
        call.onCancel(() -> cancelled[0] = true);
        try {
            PixelCopy.request(activity.getWindow(), new Rect(bounds), bitmap, result -> {
                if (cancelled[0]) return;
                if (result != PixelCopy.SUCCESS || !page.isAttachedToWindow()
                        || (activity.getWindow().getAttributes().flags & WindowManager.LayoutParams.FLAG_SECURE) != 0
                        || !bounds.equals(bounds(page))) {
                    call.resolve(null);
                    return;
                }
                ready.accept(new PageSnapshot(bitmap, page, bounds));
            }, page.getHandler());
        } catch (IllegalArgumentException unavailable) {
            call.resolve(null);
        }
    }

    // Software drawing cannot reproduce outline clips, custom shadows or
    // an active press. In those cases use the composited window as usual.
    private static boolean canDraw(View view) {
        if (view.getClipToOutline() || view.isPressed() || view.getAnimation() != null
                || (view.getZ() != 0 && view.getStateListAnimator() == null)
                || (view instanceof android.widget.EditText && view.isFocused())) return false;
        if (view instanceof ViewGroup) {
            ViewGroup group = (ViewGroup) view;
            for (int i = 0; i < group.getChildCount(); i++) {
                View child = group.getChildAt(i);
                if (child.getVisibility() == View.VISIBLE && !canDraw(child)) return false;
            }
        }
        return true;
    }

    // Only an opaque, settled native root can replace the window copy.
    private static NativeScreen nativeRoot(View page) {
        ViewGroup parent = (ViewGroup) page.getParent();
        if (parent == null || parent.isLayoutRequested()) return null;
        for (int i = parent.getChildCount() - 1; i >= 0; --i) {
            View child = parent.getChildAt(i);
            if (child.getVisibility() != View.VISIBLE) continue;
            if (!(child instanceof NativeScreen) || !child.isOpaque() || child.isLayoutRequested()
                    || !child.getMatrix().isIdentity() || child.getAlpha() != 1f
                    || child.getLeft() != parent.getPaddingLeft() || child.getTop() != parent.getPaddingTop()
                    || child.getRight() != parent.getWidth() - parent.getPaddingRight()
                    || child.getBottom() != parent.getHeight() - parent.getPaddingBottom()) return null;
            return !child.hasTransientState() && canDraw(child) ? (NativeScreen) child : null;
        }
        return null;
    }

    static View area(View page) {
        ViewGroup parent = (ViewGroup) page.getParent();
        for (int i = 0; i < parent.getChildCount(); ++i)
            if (parent.getChildAt(i) instanceof NativeScreen) return parent;
        return page;
    }

    // One outgoing snapshot per host, including the fade after cancellation.
    static final class Covers {
        private Runnable remove;

        void beforePreview(View page, Call call, boolean nativeOnly, Consumer<NativeScreen> preview) {
            NativeScreen root = nativeOnly ? nativeRoot(page) : null;
            if (root != null || !needsFrame(page)) {
                if (remove != null) remove.run();
                preview.accept(root);
                return;
            }
            boolean pendingLayout = nativeOnly && page.getParent() != null && page.getParent().isLayoutRequested();
            afterFrame(page, call, () -> preview.accept(nativeOnly ? nativeRoot(page) : null),
                pendingLayout ? preview : null);
        }

        void beforeCapture(View page, Call call, Runnable capture) {
            if (needsFrame(page)) afterFrame(page, call, capture, null);
            else capture.run();
        }

        private boolean needsFrame(View page) {
            // After a missed cover the new native root can still be waiting
            // for its first layout. PixelCopy would read the outgoing screen.
            return remove != null || (page.getParent() != null && page.getParent().isLayoutRequested()
                && area(page) != page);
        }

        private void afterFrame(View page, Call call, Runnable capture, Consumer<NativeScreen> afterLayout) {
            if (remove != null) remove.run();
            ViewTreeObserver observer = page.isHardwareAccelerated() ? page.getViewTreeObserver() : null;
            class FrameWait implements ViewTreeObserver.OnPreDrawListener, Runnable {
                boolean done;

                void stop() {
                    if (done) return;
                    done = true;
                    if (observer == null || !observer.isAlive()) return;
                    if (afterLayout != null) observer.removeOnPreDrawListener(this);
                    observer.unregisterFrameCommitCallback(this);
                }

                @Override public boolean onPreDraw() {
                    // An opaque native root can be drawn as soon as it has
                    // layout. PixelCopy still needs the clean window frame.
                    if (done) return true;
                    NativeScreen root = page.isAttachedToWindow() ? nativeRoot(page) : null;
                    if (root == null) {
                        // A rejected tree must not be walked on every draw
                        // while the window commit or cancellation is pending.
                        if (observer.isAlive()) observer.removeOnPreDrawListener(this);
                    } else {
                        stop();
                        afterLayout.accept(root);
                    }
                    return true;
                }

                @Override public void run() {
                    if (done) return;
                    stop();
                    if (page.isAttachedToWindow()) capture.run();
                    else call.resolve(null);
                }
            }
            FrameWait wait = new FrameWait();
            if (observer != null) {
                if (afterLayout != null) observer.addOnPreDrawListener(wait);
                observer.registerFrameCommitCallback(wait);
                page.invalidate();
            } else {
                // Software rendering has no frame commit callbacks.
                page.postOnAnimation(() -> page.postOnAnimation(wait));
            }
            call.onCancel(wait::stop);
        }

        void show(Activity activity, View page, Call call, PageSnapshot reuse, boolean reuseOnly) {
            if (reuseOnly && remove != null) {
                call.resolve(null);
                return;
            }
            View area = area(page);
            ViewGroup parent = (ViewGroup) page.getParent();
            capture(activity, area, call, reuse, reuseOnly, null, snapshot -> {
                ImageView cover = new ImageView(page.getContext());
                cover.setScaleType(ImageView.ScaleType.FIT_XY);
                cover.setImageBitmap(snapshot.bitmap);
                cover.setImportantForAccessibility(View.IMPORTANT_FOR_ACCESSIBILITY_NO);
                if (area == page) cover.layout(page.getLeft(), page.getTop(), page.getRight(), page.getBottom());
                else cover.layout(0, 0, area.getWidth(), area.getHeight());
                if (remove != null) remove.run();
                parent.getOverlay().add(cover);
                remove = new Runnable() {
                    @Override public void run() {
                        if (remove != this) return;
                        remove = null;
                        parent.removeCallbacks(this);
                        cover.animate().cancel();
                        parent.getOverlay().remove(cover);
                    }
                };
                Runnable finish = remove;
                parent.postDelayed(finish, 1000);
                call.onCancel(() -> {
                    if (remove == finish) cover.animate().alpha(0).setDuration(180).withEndAction(finish).start();
                });
                call.send("ready");
            });
        }
    }
}

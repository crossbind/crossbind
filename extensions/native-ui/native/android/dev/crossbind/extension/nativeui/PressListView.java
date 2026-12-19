package dev.crossbind.extension.nativeui;

import android.content.Context;
import android.content.res.TypedArray;
import android.graphics.Canvas;
import android.graphics.Paint;
import android.view.MotionEvent;
import android.view.View;
import android.view.ViewConfiguration;
import android.widget.ListView;

// Preview a stationary tap until ListView takes over with its own selector.
// Leave pressed state, click timing and gesture recognition entirely to Android.
final class PressListView extends ListView {
    private final Paint highlight = new Paint();
    private final int slop;
    private View preview;
    private final InlineLists.Records records;
    private float downX, downY;

    PressListView(Context context, InlineLists.Records records) {
        super(context);
        this.records = records;
        slop = ViewConfiguration.get(context).getScaledTouchSlop();
        TypedArray colors = context.obtainStyledAttributes(new int[] {android.R.attr.colorControlHighlight});
        highlight.setColor(colors.getColor(0, 0));
        colors.recycle();
        highlight.setAlpha(highlight.getAlpha() / 2);
    }

    void clearPreview() {
        if (preview == null) return;
        preview = null;
        invalidate();
    }

    @Override public boolean dispatchTouchEvent(MotionEvent event) {
        int action = event.getActionMasked();
        if (action == MotionEvent.ACTION_DOWN) {
            clearPreview();
            if (isEnabled() && event.getToolType(0) == MotionEvent.TOOL_TYPE_FINGER
                    && !records.flinging()) {
                downX = event.getX();
                downY = event.getY();
                int position = pointToPosition((int) downX, (int) downY);
                if (position != INVALID_POSITION) {
                    preview = getChildAt(position - getFirstVisiblePosition());
                    invalidate();
                }
            }
        } else if (preview != null && (action != MotionEvent.ACTION_MOVE || event.getPointerCount() != 1
                || Math.abs(event.getX() - downX) > slop || Math.abs(event.getY() - downY) > slop)) {
            clearPreview();
        }
        boolean handled = super.dispatchTouchEvent(event);
        if (!handled) clearPreview();
        return handled;
    }

    @Override protected void dispatchDraw(Canvas canvas) {
        if (preview != null) {
            if (isPressed() || preview.isPressed() || preview.getParent() != this) preview = null;
            else canvas.drawRect(preview.getLeft(), preview.getTop(), preview.getRight(), preview.getBottom(), highlight);
        }
        super.dispatchDraw(canvas);
    }

    @Override public void onWindowFocusChanged(boolean focused) {
        if (!focused) clearPreview();
        super.onWindowFocusChanged(focused);
    }

    @Override protected void onDetachedFromWindow() {
        clearPreview();
        super.onDetachedFromWindow();
    }
}

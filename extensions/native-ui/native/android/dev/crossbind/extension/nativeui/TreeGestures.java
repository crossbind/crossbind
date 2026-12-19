package dev.crossbind.extension.nativeui;

import android.animation.TimeInterpolator;
import android.animation.ValueAnimator;
import android.view.DragEvent;
import android.view.MotionEvent;
import android.view.View;
import android.view.ViewConfiguration;
import java.util.Map;
import org.json.JSONObject;

// Only terminal actions cross the bridge. Local drag state never leaves this tree.
final class TreeGestures implements View.OnTouchListener {
    static final TimeInterpolator SPRING = t -> {
        if (t == 0 || t == 1) return t;
        // Damped unit step, zero initial velocity.
        return (float) (1 - Math.exp(-7 * t) * (Math.cos(6 * t) + (7.0 / 6) * Math.sin(6 * t)));
    };
    private final NativeTrees.Tree tree;
    private final int event;
    private final int slop;
    private float x, y;
    private int revision;
    private boolean swiping, tracking;

    private TreeGestures(NativeTrees.Tree tree, int event) {
        this.tree = tree;
        this.event = event;
        slop = ViewConfiguration.get(tree.getContext()).getScaledTouchSlop();
    }

    static void bind(NativeTrees.Tree tree, View button, int event, JSONObject props) {
        boolean hold = props.optBoolean("longPress"), drag = props.has("dragId");
        boolean swipe = props.optBoolean("swipe"), drop = props.optBoolean("drop");
        TreeGestures gesture = hold || drag || swipe || drop ? new TreeGestures(tree, event) : null;
        button.animate().cancel();
        button.setTranslationX(0);
        button.setOnTouchListener(swipe ? gesture : null);
        button.setOnLongClickListener(hold || drag ? v -> {
            gesture.tracking = false;
            if (drag) {
                gesture.revision = tree.revision;
                v.startDragAndDrop(null, new View.DragShadowBuilder(v), gesture, 0);
            } else tree.owner.send(new JSONObject(Map.of("kind", "longPress", "event", event, "revision", tree.revision)));
            return true;
        } : null);
        button.setLongClickable(hold || drag);
        button.setOnDragListener(drop ? (v, e) -> {
            if (!(e.getLocalState() instanceof TreeGestures)) return false;
            TreeGestures source = (TreeGestures) e.getLocalState();
            if (source.tree != tree || source.event == event || source.revision != tree.revision || !v.isEnabled()) return false;
            if (e.getAction() == DragEvent.ACTION_DROP)
                tree.owner.send(new JSONObject(Map.of("kind", "drop", "source", source.event, "event", event, "revision", tree.revision)));
            return true;
        } : null);
    }

    @Override public boolean onTouch(View button, MotionEvent e) {
        int action = e.getActionMasked();
        if (action == MotionEvent.ACTION_DOWN) {
            button.animate().cancel();
            button.setTranslationX(0);
            x = e.getRawX();
            y = e.getRawY();
            tracking = true;
            swiping = false;
            revision = tree.revision;
            return false;
        }
        if (!tracking) return false;
        float dx = e.getRawX() - x, dy = e.getRawY() - y;
        boolean cancel = action == MotionEvent.ACTION_CANCEL || e.getPointerCount() != 1 || revision != tree.revision;
        if (!swiping && !cancel && action == MotionEvent.ACTION_MOVE) {
            if (Math.abs(dy) > slop && Math.abs(dy) >= Math.abs(dx)) {
                tracking = false;
                return false;
            }
            if (Math.abs(dx) <= slop) return false;
            MotionEvent stop = MotionEvent.obtain(e);
            stop.setAction(MotionEvent.ACTION_CANCEL);
            button.onTouchEvent(stop);
            stop.recycle();
            button.getParent().requestDisallowInterceptTouchEvent(true);
            swiping = true;
        }
        if (cancel || action == MotionEvent.ACTION_UP) {
            tracking = false;
            if (!swiping) return false;
            button.getParent().requestDisallowInterceptTouchEvent(false);
            if (ValueAnimator.areAnimatorsEnabled()) button.animate().translationX(0).setDuration(230).setInterpolator(SPRING);
            else button.setTranslationX(0);
            if (!cancel && Math.abs(dx) >= 44 * button.getResources().getDisplayMetrics().density && Math.abs(dx) > Math.abs(dy))
                tree.owner.send(new JSONObject(Map.of("kind", "swipe", "event", event,
                    "value", dx < 0 ? "left" : "right", "revision", revision)));
        } else if (swiping && ValueAnimator.areAnimatorsEnabled()) {
            float max = button.getWidth() * .24f;
            button.setTranslationX(Math.max(-max, Math.min(dx, max)));
        }
        return swiping;
    }
}

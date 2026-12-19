package dev.crossbind.extension.nativeui;

import android.os.Bundle;
import android.view.View;
import android.view.accessibility.AccessibilityEvent;
import android.view.accessibility.AccessibilityManager;
import android.view.accessibility.AccessibilityNodeInfo;
import java.util.LinkedHashMap;
import java.util.Map;
import org.json.JSONArray;
import org.json.JSONObject;

// Decorate the platform's node so range values, editable text and checked
// states still come from the widget itself.
final class TreeAccessibility extends View.AccessibilityDelegate {
    private final NativeTrees.Tree tree;
    private final JSONObject info;
    private final int event;
    private final Map<Integer, String> actions = new LinkedHashMap<>();

    private TreeAccessibility(NativeTrees.Tree tree, JSONObject info, int event) {
        this.tree = tree;
        this.info = info;
        this.event = event;
        JSONArray labels = info.optJSONArray("actions");
        if (labels != null) {
            // Never reuse a previous menu item's ID for a different action.
            for (int i = 0; i < labels.length(); i++)
                actions.put(0x7e000000 | View.generateViewId(), labels.optString(i));
        }
    }

    static void bind(NativeTrees.Tree tree, View view, int event, JSONObject info) {
        TreeAccessibility old = view.getAccessibilityDelegate() instanceof TreeAccessibility
            ? (TreeAccessibility) view.getAccessibilityDelegate() : null;
        boolean empty = info == null || info.length() == 0;
        if (empty && old == null) return;
        TreeAccessibility next = empty ? null : new TreeAccessibility(tree, info, event);
        view.setAccessibilityDelegate(next);
        if (view.isAttachedToWindow()) view.sendAccessibilityEvent(AccessibilityEvent.TYPE_WINDOW_CONTENT_CHANGED);
        if (next != null && info.optBoolean("focus") && (old == null || !old.info.optBoolean("focus"))) {
            tree.post(() -> {
                AccessibilityManager manager = view.getContext().getSystemService(AccessibilityManager.class);
                if (view.getAccessibilityDelegate() == next && view.isShown() && manager.isTouchExplorationEnabled())
                    view.performAccessibilityAction(AccessibilityNodeInfo.ACTION_ACCESSIBILITY_FOCUS, null);
            });
        }
    }

    @Override public void onInitializeAccessibilityNodeInfo(View view, AccessibilityNodeInfo node) {
        super.onInitializeAccessibilityNodeInfo(view, node);
        if (info.has("label")) node.setContentDescription(info.optString("label"));
        if (info.has("hint")) node.setHintText(info.optString("hint"));
        if (info.has("role")) node.setHeading(true);
        if (info.optBoolean("selected")) node.setSelected(true);
        if (view.isEnabled()) actions.forEach((id, name) ->
            node.addAction(new AccessibilityNodeInfo.AccessibilityAction(id, name)));
    }

    @Override public boolean performAccessibilityAction(View view, int action, Bundle args) {
        String name = actions.get(action);
        if (name == null) return super.performAccessibilityAction(view, action, args);
        if (view.getAccessibilityDelegate() != this || !view.isEnabled() || !view.isShown()) return false;
        tree.owner.send(new JSONObject(Map.of("kind", "accessibilityAction", "event", event,
            "value", name, "revision", tree.revision)));
        return true;
    }
}

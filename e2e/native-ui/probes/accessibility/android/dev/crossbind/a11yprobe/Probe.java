package dev.crossbind.a11yprobe;

import android.view.View;
import android.view.ViewGroup;
import android.view.accessibility.AccessibilityNodeInfo;
import android.widget.Button;
import android.widget.ImageView;
import android.widget.ListView;
import android.widget.TextView;
import dev.crossbind.app.Extension;
import dev.crossbind.app.ExtensionHost;
import org.json.JSONArray;
import org.json.JSONObject;

public final class Probe implements Extension {
    private View find(View root, String label) {
        if (root instanceof ListView && label.equals(root.getContentDescription())) return root;
        if (root instanceof TextView && label.contentEquals(((TextView) root).getText())) return root;
        if (root instanceof ViewGroup) {
            ViewGroup group = (ViewGroup) root;
            for (int i = 0; i < group.getChildCount(); i++) {
                View result = find(group.getChildAt(i), label);
                if (result != null) return result;
            }
        }
        return null;
    }

    private boolean loadedImage(View root) {
        if (root instanceof ImageView && ((ImageView) root).getDrawable() != null) return true;
        if (root instanceof ViewGroup) {
            ViewGroup group = (ViewGroup) root;
            for (int i = 0; i < group.getChildCount(); ++i)
                if (loadedImage(group.getChildAt(i))) return true;
        }
        return false;
    }

    @Override public void call(ExtensionHost host, String name, JSONObject options, Call call) {
        View root = host.activity().getWindow().getDecorView();
        JSONArray rows = options.optJSONArray("rows");
        if (rows != null) {
            ListView list = (ListView) find(root, "Bench rows");
            for (int i = 0; i < rows.length(); ++i) {
                JSONObject row = rows.optJSONObject(i);
                View cell = list == null ? null : list.getChildAt(i - list.getFirstVisiblePosition());
                if (cell == null || find(cell, row.optString("title")) == null) {
                    call.reject("Missing visible title " + i);
                    return;
                }
                if (row.has("image") && loadedImage(cell) != row.optBoolean("image")) {
                    call.reject("Wrong image " + i);
                    return;
                }
                if (row.has("subtitle")) {
                    TextView detail = cell.findViewById(android.R.id.text2);
                    if (detail == null || !row.optString("subtitle").contentEquals(detail.getText())) {
                        call.reject("Wrong subtitle " + i);
                        return;
                    }
                }
            }
            call.resolve(null);
            return;
        }
        View title = find(root, "Trail access"), button = find(root, "Map");
        if (title == null || !(button instanceof Button)) { call.reject("Missing controls"); return; }
        AccessibilityNodeInfo heading = title.createAccessibilityNodeInfo();
        AccessibilityNodeInfo info = button.createAccessibilityNodeInfo();
        if (!heading.isHeading() || !"Trail heading".equals(heading.getContentDescription())
                || !info.isSelected() || !"Trail map".equals(info.getContentDescription())
                || !"Opens the map".equals(info.getHintText())) {
            call.reject("Missing accessibility metadata");
            return;
        }
        for (AccessibilityNodeInfo.AccessibilityAction action : info.getActionList()) {
            if ("Save trail".equals(action.getLabel()) && button.performAccessibilityAction(action.getId(), null)) {
                call.resolve(null);
                return;
            }
        }
        call.reject("Missing native action");
    }
}

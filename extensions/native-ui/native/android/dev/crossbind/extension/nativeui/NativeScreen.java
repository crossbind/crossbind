package dev.crossbind.extension.nativeui;

import android.util.TypedValue;
import android.view.View;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.RadioGroup;
import android.widget.Toolbar;
import android.webkit.WebView;
import dev.crossbind.app.Extension.Call;
import org.json.JSONObject;

// The activity already insets this parent for the IME and system bars.
final class NativeScreen extends LinearLayout {
    private final FrameLayout parent;
    private final Toolbar toolbar;
    private final RadioGroup tabs;
    private final Call owner;
    private final boolean hasList;
    private View content, list;
    private final java.util.Map<View, Integer> covered;

    NativeScreen(WebView page, JSONObject options, Call call, java.util.Map<View, Integer> covered) {
        super(page.getContext());
        this.covered = covered;
        parent = (FrameLayout) page.getParent();
        owner = call;
        hasList = options.optBoolean("hasList");
        setOrientation(VERTICAL);
        setVisibility(GONE);
        setClickable(true);
        TypedValue background = new TypedValue();
        getContext().getTheme().resolveAttribute(android.R.attr.colorBackground, background, true);
        setBackgroundColor(background.data);
        toolbar = new Toolbar(getContext());
        tabs = new RadioGroup(getContext());
        int height = Math.round(56 * getResources().getDisplayMetrics().density);
        addView(toolbar, new LayoutParams(-1, height));
        addView(tabs, new LayoutParams(-1, height));
        update(options);
        parent.addView(this, new FrameLayout.LayoutParams(-1, -1));
    }

    boolean attach(View view, boolean rows) {
        if (rows) {
            if (!hasList || list != null) return false;
            list = view;
        } else {
            if (content != null) return false;
            content = view;
        }
        boolean fill = rows || !hasList;
        addView(view, rows ? getChildCount() - 1 : 1, new LayoutParams(-1, fill ? 0 : -2, fill ? 1 : 0));
        return true;
    }

    void update(JSONObject options) {
        if (options.has("visible")) {
            boolean visible = options.optBoolean("visible");
            if (visible) {
                for (int i = 0; i < parent.getChildCount(); ++i) {
                    View view = parent.getChildAt(i);
                    if (view instanceof NativeScreen) continue;
                    covered.putIfAbsent(view, view.getImportantForAccessibility());
                    view.setImportantForAccessibility(IMPORTANT_FOR_ACCESSIBILITY_NO_HIDE_DESCENDANTS);
                }
            } else uncover();
            setVisibility(visible ? VISIBLE : GONE);
            if (visible) bringToFront();
            return;
        }
        NativeUI.configureBars(this, toolbar, tabs, options, owner);
        tabs.setVisibility(options.optJSONArray("tabs").length() == 0 ? GONE : VISIBLE);
    }

    private void uncover() {
        clearFocus();
        for (int i = 0; i < parent.getChildCount(); ++i) {
            View other = parent.getChildAt(i);
            if (other != this && other instanceof NativeScreen && other.getVisibility() == VISIBLE) return;
        }
        covered.forEach(View::setImportantForAccessibility);
        covered.clear();
    }

    void remove() { uncover(); parent.removeView(this); }
}

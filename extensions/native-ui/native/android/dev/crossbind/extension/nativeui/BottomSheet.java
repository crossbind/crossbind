package dev.crossbind.extension.nativeui;

import android.animation.ValueAnimator;
import android.app.Activity;
import android.app.Dialog;
import android.graphics.Color;
import android.graphics.Insets;
import android.graphics.drawable.ColorDrawable;
import android.graphics.drawable.GradientDrawable;
import android.text.Editable;
import android.text.TextWatcher;
import android.util.TypedValue;
import android.view.Gravity;
import android.view.MotionEvent;
import android.view.View;
import android.view.ViewConfiguration;
import android.view.Window;
import android.view.WindowInsets;
import android.view.WindowManager;
import android.view.inputmethod.EditorInfo;
import android.widget.ArrayAdapter;
import android.widget.EditText;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.ListView;
import android.widget.Toolbar;

import dev.crossbind.app.Extension.Call;
import java.util.Locale;
import org.json.JSONArray;
import org.json.JSONObject;

final class BottomSheet extends FrameLayout {
    private final Dialog dialog;
    private final LinearLayout panel;
    private final View body;
    private final int slop;
    private final boolean medium, large;
    private boolean expanded, keyboard, dragging, fromBody;
    private int available, height, startHeight;
    private float startX, startY;
    private ValueAnimator animation;

    static Dialog create(Activity activity, JSONObject options, String[] labels, Call call) {
        Dialog dialog = new Dialog(activity, android.R.style.Theme_DeviceDefault_DayNight);
        dialog.requestWindowFeature(Window.FEATURE_NO_TITLE);
        Window window = dialog.getWindow();
        window.setBackgroundDrawable(new ColorDrawable(Color.TRANSPARENT));
        window.setDecorFitsSystemWindows(false);
        window.setSoftInputMode(WindowManager.LayoutParams.SOFT_INPUT_ADJUST_RESIZE
            | WindowManager.LayoutParams.SOFT_INPUT_STATE_ALWAYS_HIDDEN);
        dialog.setContentView(new BottomSheet(activity, dialog, options, labels, call));
        return dialog;
    }

    private int dp(int value) {
        return Math.round(value * getResources().getDisplayMetrics().density);
    }

    private BottomSheet(Activity activity, Dialog dialog, JSONObject options, String[] labels, Call call) {
        super(activity);
        this.dialog = dialog;
        slop = ViewConfiguration.get(activity).getScaledTouchSlop();
        JSONArray steps = options.optJSONArray("detents");
        medium = steps == null || "medium".equals(steps.optString(0));
        large = steps == null || "large".equals(steps.optString(steps.length() - 1));
        expanded = !medium || "large".equals(options.optString("initialDetent"));

        setBackgroundColor(0x66000000);
        setOnClickListener(v -> dialog.cancel());
        panel = new LinearLayout(activity);
        panel.setOrientation(LinearLayout.VERTICAL);
        panel.setClickable(true);
        panel.setFocusableInTouchMode(true);
        TypedValue color = new TypedValue();
        activity.getTheme().resolveAttribute(android.R.attr.colorBackground, color, true);
        GradientDrawable background = new GradientDrawable();
        background.setColor(color.data);
        float r = dp(24);
        background.setCornerRadii(new float[] {r, r, r, r, 0, 0, 0, 0});
        panel.setBackground(background);
        addView(panel, new LayoutParams(-1, -1, Gravity.BOTTOM));

        View handle = new View(activity);
        GradientDrawable pill = new GradientDrawable();
        pill.setCornerRadius(dp(2));
        pill.setColor(0x88888888);
        handle.setBackground(pill);
        LinearLayout.LayoutParams grip = new LinearLayout.LayoutParams(dp(36), dp(4));
        grip.gravity = Gravity.CENTER_HORIZONTAL;
        grip.topMargin = dp(10);
        panel.addView(handle, grip);

        Toolbar heading = new Toolbar(activity);
        heading.setTitle(options.optString("title"));
        heading.setNavigationIcon(android.R.drawable.ic_menu_close_clear_cancel);
        heading.setNavigationContentDescription(android.R.string.cancel);
        heading.setNavigationOnClickListener(v -> dialog.cancel());
        if (medium && large) heading.setOnClickListener(v -> settle(!expanded));
        panel.addView(heading, -1, dp(56));

        JSONArray content = options.optJSONArray("content");
        body = content == null ? choices(activity, options, labels, call)
            : new SheetForm(activity, options, dialog, call);
        panel.addView(body, new LinearLayout.LayoutParams(-1, 0, 1));
        setOnApplyWindowInsetsListener((v, insets) -> {
            Insets safe = insets.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout()
                | WindowInsets.Type.ime());
            keyboard = insets.isVisible(WindowInsets.Type.ime());
            setPadding(safe.left, safe.top, safe.right, safe.bottom);
            return WindowInsets.CONSUMED;
        });
    }

    private ListView choices(Activity activity, JSONObject options, String[] labels, Call call) {
        Rows rows = new Rows(activity, labels);
        ListView list = new ListView(activity);
        list.setAdapter(rows);
        list.setOnItemClickListener((parent, view, position, id) -> {
            call.resolve(options.optJSONArray("items").optJSONObject((int) id).optString("id"));
            dialog.dismiss();
        });
        if (!options.isNull("searchPlaceholder")) {
            EditText search = new EditText(activity);
            search.setSingleLine();
            search.setHint(options.optString("searchPlaceholder"));
            search.setImeOptions(EditorInfo.IME_ACTION_SEARCH | EditorInfo.IME_FLAG_NO_EXTRACT_UI);
            search.addTextChangedListener(new TextWatcher() {
                @Override public void beforeTextChanged(CharSequence s, int start, int count, int after) {}
                @Override public void onTextChanged(CharSequence s, int start, int before, int count) {}
                @Override public void afterTextChanged(Editable s) {
                    rows.filterTitles(s.toString());
                    list.setSelection(0);
                }
            });
            LinearLayout.LayoutParams field = new LinearLayout.LayoutParams(-1, -2);
            field.setMargins(dp(16), 0, dp(16), dp(4));
            panel.addView(search, field);
        }
        return list;
    }

    // The keyboard temporarily uses all remaining space without changing the user's detent.
    private int target() {
        return keyboard || expanded ? available : Math.min(available, Math.max(dp(220), available / 2));
    }

    @Override protected void onMeasure(int widthSpec, int heightSpec) {
        int space = Math.max(0, MeasureSpec.getSize(heightSpec) - getPaddingTop() - getPaddingBottom());
        if (available != space) {
            available = space;
            dragging = false;
            stopAnimation();
            height = target();
        }
        panel.getLayoutParams().height = height;
        super.onMeasure(widthSpec, heightSpec);
    }

    private void stopAnimation() {
        if (animation != null) animation.cancel();
        animation = null;
    }

    private void settle(boolean next) {
        stopAnimation();
        expanded = next;
        if (!ValueAnimator.areAnimatorsEnabled()) {
            height = target();
            requestLayout();
            return;
        }
        animation = ValueAnimator.ofInt(height, target());
        animation.setDuration(210);
        animation.addUpdateListener(frame -> {
            height = (int) frame.getAnimatedValue();
            requestLayout();
        });
        animation.start();
    }

    @Override protected void onDetachedFromWindow() {
        stopAnimation();
        super.onDetachedFromWindow();
    }

    // Intercept only vertical drags the list cannot consume at its current edge.
    @Override public boolean onInterceptTouchEvent(MotionEvent event) {
        switch (event.getActionMasked()) {
            case MotionEvent.ACTION_DOWN:
                startY = event.getY();
                startX = event.getX();
                fromBody = startY >= panel.getTop() + body.getTop();
                dragging = false;
                break;
            case MotionEvent.ACTION_MOVE:
                float dy = event.getY() - startY;
                if (keyboard || event.getPointerCount() != 1 || startY < panel.getTop()
                        || Math.abs(dy) <= slop || Math.abs(dy) < Math.abs(event.getX() - startX)) break;
                if (dy < 0 ? !large || expanded : fromBody && body.canScrollVertically(-1)) break;
                stopAnimation();
                startHeight = height;
                dragging = true;
                return true;
        }
        return false;
    }

    @Override public boolean onTouchEvent(MotionEvent event) {
        if (!dragging) return super.onTouchEvent(event);
        float dy = event.getY() - startY;
        switch (event.getActionMasked()) {
            case MotionEvent.ACTION_MOVE:
                height = Math.max(0, Math.min(available, startHeight - Math.round(dy)));
                requestLayout();
                break;
            case MotionEvent.ACTION_UP:
                dragging = false;
                if (dy > dp(72) && (!expanded || !medium)) dialog.cancel();
                else if (dy > dp(72)) settle(false);
                else if (dy < -dp(48) && large) settle(true);
                else settle(expanded);
                break;
            case MotionEvent.ACTION_POINTER_DOWN:
            case MotionEvent.ACTION_CANCEL:
                dragging = false;
                settle(expanded);
                break;
        }
        return true;
    }

    private static final class Rows extends ArrayAdapter<String> {
        private final String[] labels;
        private final int[] indices;
        private int count;

        Rows(Activity activity, String[] labels) {
            super(activity, android.R.layout.simple_list_item_1);
            this.labels = labels;
            indices = new int[labels.length];
            filterTitles("");
        }

        void filterTitles(String query) {
            String needle = query.toLowerCase(Locale.getDefault());
            count = 0;
            for (int i = 0; i < labels.length; i++) {
                if (needle.isEmpty() || labels[i].toLowerCase(Locale.getDefault()).contains(needle))
                    indices[count++] = i;
            }
            notifyDataSetChanged();
        }

        @Override public int getCount() { return count; }
        @Override public String getItem(int position) { return labels[indices[position]]; }
        @Override public long getItemId(int position) { return indices[position]; }
    }
}

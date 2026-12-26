package dev.crossbind.extension.nativeui;

import android.app.Activity;
import android.app.AlertDialog;
import android.app.Dialog;
import android.content.res.ColorStateList;
import android.content.res.Configuration;
import android.util.TypedValue;
import android.graphics.Insets;
import android.view.Gravity;
import android.view.HapticFeedbackConstants;
import android.view.MotionEvent;
import android.view.View;
import android.view.ViewGroup;
import android.view.ViewTreeObserver;
import android.view.Window;
import android.view.WindowInsets;
import android.webkit.WebView;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.ListView;
import android.widget.ProgressBar;
import android.widget.RadioButton;
import android.widget.RadioGroup;
import android.widget.Toolbar;

import dev.crossbind.app.Extension;
import dev.crossbind.app.ExtensionHost;
import org.json.JSONArray;
import org.json.JSONObject;

import java.util.ArrayDeque;
import java.util.Map;

// The activity and its WebView belong to the host. Keep state on this instance
// only for the lifetime of the page's calls.
public final class NativeUI implements Extension {
    private final TextFields fields = new TextFields();
    private final NativeTrees trees = new NativeTrees();
    private final InlineLists lists = new InlineLists();
    private final PageSnapshot.Covers covers = new PageSnapshot.Covers();
    private final java.util.HashMap<String, NativeScreen> screens = new java.util.HashMap<>();
    private final java.util.Map<View, Integer> covered = new java.util.WeakHashMap<>();
    private final ArrayDeque<HistoryGesture> previews = new ArrayDeque<>();
    private long pendingPreview;
    private ScreenChange pendingChange;
    private boolean bars, observing, refreshing;
    private RadioGroup tabBar;
    private boolean hidesBars;
    private Runnable fitBars;
    private Dialog presented;
    private ProgressBar progress;

    private static int dp(View view, int value) {
        return Math.round(value * view.getResources().getDisplayMetrics().density);
    }

    private static void press(Call call, String kind, JSONObject entry) {
        call.send(new JSONObject(Map.of("kind", kind, "id", entry.optString("id"))));
    }

    private void controls(WebView view, JSONObject options, Call call) {
        if (bars) {
            call.reject("native-ui: controls already mounted");
            return;
        }
        FrameLayout parent = (FrameLayout) view.getParent();
        Toolbar toolbar = new Toolbar(view.getContext());
        RadioGroup tabs = new RadioGroup(view.getContext()) {
            // The host keeps its activity as the system turns dark or light, and the widgets their first colours.
            @Override protected void onConfigurationChanged(Configuration configuration) {
                super.onConfigurationChanged(configuration);
                View chosen = findViewById(getCheckedRadioButtonId());
                configureBars(view, toolbar, this, options, call);
                if (chosen != null) select(this, (String) chosen.getTag());
            }
        };
        configureBars(view, toolbar, tabs, options, call);
        JSONArray rows = options.optJSONArray("tabs");
        ViewGroup.LayoutParams original = view.getLayoutParams();
        FrameLayout.LayoutParams layout = new FrameLayout.LayoutParams(-1, -1);
        int top = options.optString("title").isEmpty() ? 0 : dp(view, 56);
        int bottom = rows.length() == 0 ? 0 : dp(view, 56);
        layout.setMargins(0, top, 0, bottom);
        view.setLayoutParams(layout);
        if (top > 0) parent.addView(toolbar, new FrameLayout.LayoutParams(-1, top, Gravity.TOP));
        parent.addView(tabs, new FrameLayout.LayoutParams(-1, bottom, Gravity.BOTTOM));
        fitBars = () -> {
            WindowInsets insets = view.getRootWindowInsets();
            // The host ends its views above the keyboard, where the tabs would take the page's room.
            boolean typing = insets != null && insets.isVisible(WindowInsets.Type.ime());
            toolbar.setVisibility(hidesBars ? View.GONE : View.VISIBLE);
            tabs.setVisibility(hidesBars || typing ? View.GONE : View.VISIBLE);
            int head = hidesBars ? 0 : top, foot = hidesBars || typing ? 0 : bottom;
            if (layout.topMargin == head && layout.bottomMargin == foot) return;
            layout.topMargin = head;
            layout.bottomMargin = foot;
            view.setLayoutParams(layout);
        };
        ViewTreeObserver.OnGlobalLayoutListener room = fitBars::run;
        view.getViewTreeObserver().addOnGlobalLayoutListener(room);
        bars = true;
        tabBar = tabs;
        call.onCancel(() -> {
            view.getViewTreeObserver().removeOnGlobalLayoutListener(room);
            hidesBars = false;
            parent.removeView(toolbar);
            parent.removeView(tabs);
            view.setLayoutParams(original);
            bars = false;
            tabBar = null;
        });
        call.send(null);
    }

    private static boolean select(RadioGroup tabs, String id) {
        RadioButton item = tabs.findViewWithTag(id);
        if (item == null) return false;
        item.setChecked(true);
        return true;
    }

    // The bars' own colour in light and in dark, or the theme's.
    private static int accent(View view, JSONObject colours) {
        if (colours != null) return TreeAppearance.color(colours, "color", view.getResources().getConfiguration());
        TypedValue accent = new TypedValue();
        view.getContext().getTheme().resolveAttribute(android.R.attr.colorAccent, accent, true);
        return accent.data;
    }

    static void configureBars(View view, Toolbar toolbar, RadioGroup tabs, JSONObject options, Call call) {
        toolbar.getMenu().clear();
        toolbar.setTitle(options.optString("title"));
        JSONArray actions = options.optJSONArray("actions");
        for (int i = 0; i < actions.length(); i++) {
            JSONObject action = actions.optJSONObject(i);
            toolbar.getMenu().add(action.optString("title")).setOnMenuItemClickListener(item -> {
                press(call, "action", action);
                return true;
            }).setShowAsAction(android.view.MenuItem.SHOW_AS_ACTION_IF_ROOM);
        }
        tabs.removeAllViews();
        tabs.clearCheck();
        tabs.setOrientation(LinearLayout.HORIZONTAL);
        JSONArray rows = options.optJSONArray("tabs");
        for (int i = 0; i < rows.length(); i++) {
            JSONObject row = rows.optJSONObject(i);
            RadioButton item = new RadioButton(view.getContext());
            item.setButtonDrawable(null);
            item.setGravity(Gravity.CENTER);
            item.setMaxLines(1);
            item.setPadding(dp(view, 4), 0, dp(view, 4), 0);
            // A long title gets smaller instead of losing its end.
            int size = Math.round(item.getTextSize());
            item.setAutoSizeTextTypeUniformWithConfiguration(size / 2, size, 1, TypedValue.COMPLEX_UNIT_PX);
            item.setTextColor(new ColorStateList(new int[][] { { android.R.attr.state_checked }, {} },
                new int[] { accent(view, options.optJSONObject("accent")), item.getCurrentTextColor() }));
            item.setOnCheckedChangeListener((button, checked) -> button.setTypeface(null,
                checked ? android.graphics.Typeface.BOLD : android.graphics.Typeface.NORMAL));
            item.setId(View.generateViewId());
            item.setTag(row.optString("id"));
            item.setText(row.optString("title"));
            item.setChecked(row.optString("id").equals(options.optString("selected")));
            item.setOnClickListener(button -> press(call, "tab", row));
            tabs.addView(item, new RadioGroup.LayoutParams(0, -1, 1));
        }
    }

    private void keyboard(WebView view, Call call) {
        if (observing) {
            call.reject("native-ui: keyboard already observed");
            return;
        }
        observing = true;
        ViewTreeObserver.OnGlobalLayoutListener listener = new ViewTreeObserver.OnGlobalLayoutListener() {
            int last = -1;
            @Override public void onGlobalLayout() {
                WindowInsets insets = view.getRootWindowInsets();
                if (insets == null) return;
                Insets ime = insets.getInsets(WindowInsets.Type.ime());
                if (last == ime.bottom) return;
                last = ime.bottom;
                call.send(new JSONObject(Map.of("height", last / view.getResources().getDisplayMetrics().density, "visible", last > 0)));
            }
        };
        view.getViewTreeObserver().addOnGlobalLayoutListener(listener);
        call.onCancel(() -> {
            view.getViewTreeObserver().removeOnGlobalLayoutListener(listener);
            observing = false;
        });
        call.send(null);
        listener.onGlobalLayout();
    }

    private void refresh(WebView view, Call call) {
        if (progress != null) {
            call.reject("native-ui: refresh already mounted");
            return;
        }
        FrameLayout parent = (FrameLayout) view.getParent();
        ProgressBar spinner = new ProgressBar(view.getContext());
        spinner.setVisibility(View.GONE);
        int size = dp(view, 36);
        parent.addView(spinner, new FrameLayout.LayoutParams(size, size, Gravity.TOP | Gravity.CENTER_HORIZONTAL));
        progress = spinner;
        // Observe the page's root scroll only. Never consume WebView's touch events.
        view.setOnTouchListener(new View.OnTouchListener() {
            float x, y;
            boolean tracking;
            @Override public boolean onTouch(View target, MotionEvent event) {
                switch (event.getActionMasked()) {
                    case MotionEvent.ACTION_DOWN:
                        tracking = !refreshing && !view.canScrollVertically(-1);
                        x = event.getX();
                        y = event.getY();
                        break;
                    case MotionEvent.ACTION_POINTER_DOWN:
                    case MotionEvent.ACTION_CANCEL:
                        tracking = false;
                        break;
                    case MotionEvent.ACTION_UP:
                        float dy = event.getY() - y;
                        if (tracking && !view.canScrollVertically(-1) && dy > dp(view, 80) && dy > Math.abs(event.getX() - x)) {
                            refreshing = true;
                            spinner.setTranslationY(view.getTop() - parent.getPaddingTop());
                            // A page that has nothing to read answers at once, and shows no spinner.
                            spinner.postDelayed(() -> {
                                if (refreshing && progress == spinner) spinner.setVisibility(View.VISIBLE);
                            }, 80);
                            call.send("pull");
                        }
                        tracking = false;
                        break;
                }
                return false;
            }
        });
        call.onCancel(() -> {
            view.setOnTouchListener(null);
            parent.removeView(spinner);
            progress = null;
            refreshing = false;
        });
        call.send(null);
    }

    private void choose(Activity activity, String method, JSONObject options, Call call) {
        if (presented != null) {
            call.reject("native-ui: another screen is open");
            return;
        }
        JSONArray items = options.optJSONArray("items");
        String title = options.optString("title");
        Dialog dialog;
        if ("actions".equals(method)) {
            String[] labels = new String[items.length()];
            for (int i = 0; i < labels.length; i++) labels[i] = items.optJSONObject(i).optString("title");
            dialog = new AlertDialog.Builder(activity).setTitle(title)
                .setItems(labels, (result, i) -> call.resolve(items.optJSONObject(i).optString("id")))
                .setNegativeButton(android.R.string.cancel, null).create();
        } else if ("sheet".equals(method)) {
            dialog = BottomSheet.create(activity, options, call);
        } else {
            Dialog picker = new Dialog(activity, android.R.style.Theme_DeviceDefault_DayNight);
            picker.requestWindowFeature(Window.FEATURE_NO_TITLE);
            LinearLayout content = new LinearLayout(activity);
            content.setOrientation(LinearLayout.VERTICAL);
            Toolbar heading = new Toolbar(activity);
            heading.setTitle(title);
            heading.setNavigationIcon(android.R.drawable.ic_menu_close_clear_cancel);
            heading.setNavigationContentDescription(android.R.string.cancel);
            heading.setNavigationOnClickListener(v -> picker.cancel());
            content.addView(heading);
            ListView list = new ListView(activity);
            list.setAdapter(new ChoiceRows(items));
            list.setOnItemClickListener((parent, v, i, id) -> {
                call.resolve(items.optJSONObject(i).optString("id"));
                picker.dismiss();
            });
            content.addView(list, new LinearLayout.LayoutParams(-1, 0, 1));
            content.setOnApplyWindowInsetsListener((v, insets) -> {
                Insets bars = insets.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout());
                v.setPadding(bars.left, bars.top, bars.right, bars.bottom);
                return WindowInsets.CONSUMED;
            });
            picker.getWindow().setDecorFitsSystemWindows(false);
            BottomSheet.clearBars(picker.getWindow());
            picker.setContentView(content);
            dialog = picker;
        }
        dialog.setOnDismissListener(ignored -> {
            if (presented == dialog) presented = null;
            call.resolve(null);
        });
        dialog.show();
        if (!"actions".equals(method)) dialog.getWindow().setLayout(-1, -1);
        presented = dialog;
        call.onCancel(dialog::dismiss);
    }

    private static int feedback(String kind) {
        switch (kind) {
            case "success": return HapticFeedbackConstants.CONFIRM;
            case "warning":
            case "error": return HapticFeedbackConstants.REJECT;
            case "selection": return HapticFeedbackConstants.CLOCK_TICK;
            case "light": return HapticFeedbackConstants.KEYBOARD_TAP;
            case "heavy": return HapticFeedbackConstants.LONG_PRESS;
            default: return HapticFeedbackConstants.VIRTUAL_KEY;
        }
    }

    // Applying the cover or the first visibility change alone can schedule
    // layout before the other root's update. Hold at most one update and
    // flush in order on the next call or animation frame, whichever is first.
    private final class ScreenChange implements Runnable {
        final WebView view;
        Runnable cover, first;

        ScreenChange(WebView view, Call call, Runnable show) {
            this.view = view;
            cover = show;
            pendingChange = this;
            view.postOnAnimation(this);
            call.onCancel(() -> {
                if (pendingChange != this) return;
                cover = null;
                run(); // Cancelling the cover must not lose a visibility update.
            });
        }

        @Override public void run() {
            if (pendingChange != this) return;
            pendingChange = null;
            view.removeCallbacks(this);
            if (cover != null) cover.run();
            if (first != null) first.run();
        }
    }

    @Override public void call(ExtensionHost host, String function, JSONObject options, Call call) {
        ScreenChange change = pendingChange;
        if (change != null) {
            if (change.first == null && "update".equals(function)
                    && "screen".equals(options.optString("type")) && options.has("visible")) {
                change.first = () -> dispatch(host, function, options, call);
                call.onCancel(() -> change.first = null);
                return;
            }
            change.run();
        }
        dispatch(host, function, options, call);
    }

    private void dispatch(ExtensionHost host, String function, JSONObject options, Call call) {
        WebView view = host.webView();
        if (view == null) {
            call.reject("native-ui: missing WebView");
            return;
        }
        switch (function) {
            case "cover":
                boolean reuseOnly = options.optBoolean("reuseOnly");
                Runnable show = () -> {
                    PageSnapshot reuse = android.os.Build.VERSION.SDK_INT >= 34 && !previews.isEmpty()
                        ? previews.peek().takeCover(options.optLong("captureId")) : null;
                    covers.show(host.activity(), view, call, reuse, reuseOnly);
                };
                if (reuseOnly) {
                    // Visibility updates follow immediately. An unfinished copy
                    // can no longer become the preview for this transition.
                    if (pendingPreview == options.optLong("captureId")) pendingPreview = 0;
                    new ScreenChange(view, call, show);
                } else covers.beforeCapture(view, call, show);
                return;
            case "bars":
                if (!bars) { call.reject("native-ui: controls not mounted"); return; }
                if (options.has("selected") && !select(tabBar, options.optString("selected"))) {
                    call.reject("native-ui: unknown tab");
                    return;
                }
                hidesBars = options.optBoolean("hidden", hidesBars);
                fitBars.run();
                break;
            case "predictive":
                if (options.has("resting")) {
                    if (android.os.Build.VERSION.SDK_INT >= 34)
                        HistoryGesture.rest(host.activity(), previews, options.optString("id"), options.optBoolean("resting"));
                    call.resolve(null);
                    return;
                }
                if (android.os.Build.VERSION.SDK_INT >= 34) {
                    long notifyAt = options.optLong("notifyAt", System.currentTimeMillis() + 150);
                    long id = options.optLong("captureId");
                    if (id != 0) pendingPreview = id;
                    boolean paired = options.optBoolean("reuseOnly");
                    String own = options.optBoolean("own") ? options.optString("id") : null;
                    covers.beforePreview(view, call, id != 0 && paired && notifyAt == 0,
                        root -> HistoryGesture.start(host.activity(), view, call, previews, id, paired,
                            notifyAt, root, own, () -> id == 0 || pendingPreview == id));
                } else call.resolve(null);
                return;
            case "mount":
            case "resize":
            case "update":
                if ("screen".equals(options.optString("type"))) {
                    String id = options.optString("id");
                    NativeScreen current = screens.get(id);
                    if ("mount".equals(function)) {
                        if (current != null) { call.reject("native-ui: duplicate screen"); return; }
                        NativeScreen created = new NativeScreen(view, options, call, covered);
                        screens.put(id, created);
                        call.onCancel(() -> {
                            if (screens.remove(id, created)) created.remove();
                        });
                        call.send("ready");
                    } else if (current == null) call.reject("native-ui: missing screen");
                    else {
                        current.update(options);
                        call.resolve(null);
                    }
                    return;
                }
                NativeScreen screen = screens.get(options.optString("screenId"));
                if (options.has("screenId") && screen == null) { call.reject("native-ui: missing screen"); return; }
                if ("tree".equals(options.optString("type"))) {
                    trees.handle(view, function, options, call, screen);
                    return;
                }
                if ("update".equals(function) && "sheet".equals(options.optString("type"))) {
                    SheetForm form = presented == null ? null : presented.getWindow().getDecorView().findViewWithTag(SheetForm.class);
                    if (form == null) call.resolve(false);
                    else form.update(options, call);
                    return;
                }
                if ("list".equals(options.optString("type"))) lists.handle(view, function, options, call, screen);
                else fields.handle(host.activity(), view, function, options, call);
                return;
            case "controls": controls(view, options, call); return;
            case "keyboard": keyboard(view, call); return;
            case "refresh": refresh(view, call); return;
            case "refreshed":
                refreshing = false;
                if (progress != null) progress.setVisibility(View.GONE);
                break;
            case "dismiss": host.activity().getWindow().getInsetsController().hide(WindowInsets.Type.ime()); break;
            case "feedback": view.performHapticFeedback(feedback(options.optString("kind"))); break;
            case "actions":
            case "list":
            case "sheet": choose(host.activity(), function, options, call); return;
            default: call.reject("native-ui: unknown function"); return;
        }
        call.resolve(null);
    }
}

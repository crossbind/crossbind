package dev.crossbind.extension.nativeui;

import android.animation.ValueAnimator;
import android.app.DatePickerDialog;
import android.transition.ChangeBounds;
import android.transition.TransitionManager;
import android.content.Context;
import android.content.res.Configuration;
import android.graphics.Typeface;
import android.text.Editable;
import android.text.TextWatcher;
import android.view.Gravity;
import android.view.View;
import android.view.ViewGroup;
import android.webkit.WebView;
import android.widget.Button;
import android.widget.EditText;
import android.widget.FrameLayout;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.PopupMenu;
import android.widget.ProgressBar;
import android.widget.ScrollView;
import android.widget.SeekBar;
import android.widget.Switch;
import android.widget.TextView;

import dev.crossbind.app.Extension.Call;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.GregorianCalendar;
import java.util.LinkedHashMap;
import java.util.Locale;
import java.util.Map;
import org.json.JSONArray;
import org.json.JSONObject;

final class NativeTrees {
    private final Map<String, Tree> mounted = new HashMap<>();

    void handle(WebView page, String method, JSONObject options, Call call, NativeScreen screen) {
        String id = options.optString("id");
        Tree tree = mounted.get(id);
        if ("mount".equals(method)) {
            if (tree != null) { call.reject("native-ui: duplicate tree"); return; }
            Tree created = new Tree(page.getContext(), call);
            created.render(options);
            if (screen != null) {
                if (!screen.attach(created, false)) { call.reject("native-ui: occupied content"); return; }
            } else {
                created.place(page, options);
                ((FrameLayout) page.getParent()).addView(created);
            }
            mounted.put(id, created);
            call.onCancel(() -> {
                if (!mounted.remove(id, created)) return;
                TransitionManager.endTransitions(created);
                if (created.getParent() instanceof ViewGroup) ((ViewGroup) created.getParent()).removeView(created);
            });
            call.send("ready");
            return;
        }
        if (tree == null || tree.getParent() != (screen == null ? page.getParent() : screen)) {
            call.reject("native-ui: missing tree"); return;
        }
        if ("resize".equals(method)) tree.place(page, options);
        else if (tree.revision >= options.optInt("revision")) { call.reject("native-ui: stale tree"); return; }
        else if (options.optJSONArray("changes") != null) {
            if (tree.revision != options.optInt("base")) { call.resolve("resync"); return; }
            if (!tree.patch(options)) { call.reject("native-ui: invalid tree target"); return; }
        } else tree.render(options);
        call.resolve(null);
    }

    // LinearLayout handles intrinsic measurement, weighted children and RTL.
    // Distribute only the space left after minimum gaps and padding.
    private static final class StackLayout extends LinearLayout {
        boolean between;
        StackLayout(Context context) {
            super(context);
            setBaselineAligned(false);
        }

        @Override protected void onLayout(boolean changed, int l, int t, int r, int b) {
            super.onLayout(changed, l, t, r, b);
            int last = getChildCount() - 1;
            if (!between || last < 1) return;
            boolean row = getOrientation() == HORIZONTAL;
            boolean rtl = row && getLayoutDirection() == LAYOUT_DIRECTION_RTL;
            View end = getChildAt(last);
            int free = row ? (rtl ? end.getLeft() - getPaddingLeft() : getWidth() - getPaddingRight() - end.getRight())
                : getHeight() - getPaddingBottom() - end.getBottom();
            if (free <= 0) return;
            for (int i = 1; i <= last; ++i) {
                int shift = Math.round((float) free * i / last);
                if (row) getChildAt(i).offsetLeftAndRight(rtl ? -shift : shift);
                else getChildAt(i).offsetTopAndBottom(shift);
            }
        }
    }

    static final class Node {
        final View view;
        final String type;
        Node parent;
        JSONObject layout = new JSONObject();
        TreeAppearance appearance;
        int gap;
        int scrollHeight;
        int event;
        boolean writing;
        JSONArray items;
        boolean isFormControl() {
            if (TreeWidgets.supports(type)) return true;
            return view instanceof ProgressBar || view instanceof EditText || "picker".equals(type) || "date".equals(type);
        }
        StackLayout stack() {
            return (StackLayout) (view instanceof ScrollView ? ((ScrollView) view).getChildAt(0) : view);
        }
        Map<String, Node> children = new HashMap<>();
        Node(String type, View view) {
            this.type = type;
            this.view = view;
        }
    }

    static final class Tree extends FrameLayout {
        final Call owner;
        final Node root;
        final ArrayList<Node> nodes = new ArrayList<>();
        boolean updatingSwitch;
        int revision;

        Tree(Context context, Call owner) {
            super(context);
            this.owner = owner;
            root = new Node("stack", new StackLayout(context));
            if (android.os.Build.VERSION.SDK_INT >= 29) setForceDarkAllowed(false);
            addView(root.view, -1, -1);
        }

        @Override protected void onConfigurationChanged(Configuration configuration) {
            super.onConfigurationChanged(configuration);
            for (Node node : nodes) if (node.appearance != null) node.appearance.apply(configuration);
        }

        int dp(double n) { return (int) Math.round(n * getResources().getDisplayMetrics().density); }

        void place(WebView page, JSONObject options) {
            int width = dp(options.optDouble("width")), height = dp(options.optDouble("height"));
            setVisibility(width > 0 && height > 0 ? VISIBLE : GONE);
            FrameLayout.LayoutParams frame = new FrameLayout.LayoutParams(Math.max(0, width), Math.max(0, height));
            FrameLayout.LayoutParams base = (FrameLayout.LayoutParams) page.getLayoutParams();
            frame.leftMargin = base.leftMargin + dp(options.optDouble("x"));
            frame.topMargin = base.topMargin + dp(options.optDouble("y"));
            setLayoutParams(frame);
        }

        void animateLayout(JSONObject options) {
            int duration = options.optInt("animationDuration", 0);
            if (duration > 0 && isLaidOut() && ValueAnimator.areAnimatorsEnabled()) {
                ChangeBounds bounds = new ChangeBounds();
                if ("spring".equals(options.optString("animationCurve"))) bounds.setInterpolator(TreeGestures.SPRING);
                TransitionManager.beginDelayedTransition(this, bounds.setDuration(duration));
            }
        }

        void render(JSONObject options) {
            animateLayout(options);
            revision = options.optInt("revision");
            nodes.clear();
            bind(root, options.optJSONObject("tree"));
        }

        boolean patch(JSONObject options) {
            JSONArray changes = options.optJSONArray("changes");
            // Validate the complete batch before touching any view.
            for (int i = 0; i < changes.length(); ++i) {
                JSONObject change = changes.optJSONObject(i);
                int index = change.optInt("index") - 1;
                if (index < 0 || index >= nodes.size() || !nodes.get(index).type.equals(change.optString("type"))) return false;
                Node node = nodes.get(index);
                if (node.view instanceof TreeWidgets.Stepper && change.has("value")
                        && !((TreeWidgets.Stepper) node.view).contains(change.optInt("value"))) return false;
                if (("picker".equals(node.type) || "segments".equals(node.type)) && change.has("value")) {
                    boolean found = false;
                    for (int j = 0; j < node.items.length(); ++j)
                        if (node.items.optString(j).equals(change.optString("value"))) found = true;
                    if (!found) return false;
                }
            }
            animateLayout(options);
            for (int i = 0; i < changes.length(); ++i) {
                JSONObject change = changes.optJSONObject(i);
                Node node = nodes.get(change.optInt("index") - 1);
                if (change.has("layout")) node.layout = change.optJSONObject("layout");
                apply(node, change);
                if ((change.has("layout") || change.has("height")) && node.parent != null) arrange(node.parent);
            }
            revision = options.optInt("revision");
            return true;
        }

        View create(String type) {
            Context context = getContext();
            if (TreeWidgets.supports(type)) return TreeWidgets.create(context, type);
            switch (type) {
                case "stack": return new StackLayout(context);
                case "scroll":
                    ScrollView scroll = new ScrollView(context);
                    scroll.setFillViewport(true);
                    scroll.addView(new StackLayout(context), -1, -2);
                    return scroll;
                case "input": return new EditText(context);
                case "slider": return new SeekBar(context);
                case "progress": return new ProgressBar(context, null, android.R.attr.progressBarStyleHorizontal);
                case "picker":
                case "date": return new TreeWidgets.TreeButton(context);
                case "image":
                    ListCell.Picture picture = new ListCell.Picture(context);
                    picture.setClipToOutline(true);
                    picture.setScaleType(ImageView.ScaleType.CENTER_CROP);
                    return picture;
                case "text":
                    TextView text = new TextView(context);
                    text.setTextAlignment(View.TEXT_ALIGNMENT_VIEW_START);
                    return text;
                case "switch": return new Switch(context);
                case "button": return new TreeWidgets.TreeButton(context);
                default: throw new IllegalArgumentException("native-ui: unknown node");
            }
        }

        void bind(Node node, JSONObject props) {
            nodes.add(node);
            node.layout = props.optJSONObject("layout");
            if (node.layout == null) node.layout = new JSONObject();
            if ("stack".equals(node.type) || "scroll".equals(node.type)) reconcile(node, props);
            apply(node, props);
        }

        void changed(Node node, Object value) {
            sendValue(node, "change", value);
        }

        void sendValue(Node node, String kind, Object value) {
            if (node.writing || !node.view.isEnabled() || !node.view.isAttachedToWindow()) return;
            owner.send(new JSONObject(Map.of("kind", kind, "event", node.event, "value", value, "revision", revision)));
        }

        void setupControl(Node node) {
            View view = node.view;
            if (TreeWidgets.supports(node.type)) {
                TreeWidgets.setup(this, node);
                return;
            }
            if (view instanceof ProgressBar) {
                ProgressBar bar = (ProgressBar) view;
                bar.setMax(10000);
                if (!(bar instanceof SeekBar)) return;
                bar.setMinimumHeight(dp(48));
                ((SeekBar) bar).setOnSeekBarChangeListener(new SeekBar.OnSeekBarChangeListener() {
                    boolean dragging;
                    public void onStartTrackingTouch(SeekBar v) { dragging = true; }
                    public void onStopTrackingTouch(SeekBar v) {
                        dragging = false;
                        changed(node, v.getProgress() / 10000.0);
                    }
                    public void onProgressChanged(SeekBar v, int progress, boolean user) {
                        if (user && !dragging) changed(node, progress / 10000.0);
                    }
                });
                return;
            }
            view.setMinimumHeight(dp(48));
            if (view instanceof EditText) {
                EditText input = (EditText) view;
                input.setSingleLine(true);
                input.setImeOptions(android.view.inputmethod.EditorInfo.IME_ACTION_DONE);
                input.addTextChangedListener(new TextWatcher() {
                    public void beforeTextChanged(CharSequence s, int start, int count, int after) {}
                    public void onTextChanged(CharSequence s, int start, int before, int count) {}
                    public void afterTextChanged(Editable s) { changed(node, s.toString()); }
                });
            } else {
                Button button = (Button) view;
                button.setAllCaps(false);
                button.setOnClickListener(v -> choose(node, button));
            }
        }

        void choose(Node node, Button button) {
            String value = button.getText().toString();
            if ("picker".equals(node.type)) {
                PopupMenu menu = new PopupMenu(getContext(), button);
                JSONArray items = node.items;
                for (int i = 0; i < items.length(); ++i) {
                    String item = items.optString(i);
                    menu.getMenu().add(item).setCheckable(true).setChecked(item.equals(value));
                }
                menu.setOnMenuItemClickListener(item -> {
                    if (node.items == items) changed(node, item.getTitle().toString());
                    return true;
                });
                menu.show();
                return;
            }
            DatePickerDialog dialog = new DatePickerDialog(getContext(), (picker, year, month, day) ->
                changed(node, String.format(Locale.ROOT, "%04d-%02d-%02d", year, month + 1, day)),
                Integer.parseInt(value.substring(0, 4)), Integer.parseInt(value.substring(5, 7)) - 1,
                Integer.parseInt(value.substring(8)));
            dialog.getDatePicker().setMinDate(new GregorianCalendar(1900, 0, 1).getTimeInMillis());
            dialog.getDatePicker().setMaxDate(new GregorianCalendar(2100, 11, 31).getTimeInMillis());
            View.OnAttachStateChangeListener listener = new View.OnAttachStateChangeListener() {
                public void onViewAttachedToWindow(View v) {}
                public void onViewDetachedFromWindow(View v) { dialog.dismiss(); }
            };
            button.addOnAttachStateChangeListener(listener);
            dialog.setOnDismissListener(ignored -> button.removeOnAttachStateChangeListener(listener));
            dialog.show();
        }

        void applyControl(Node node, JSONObject props) {
            View view = node.view;
            if (props.has("label")) view.setContentDescription(props.optString("label"));
            if (props.has("disabled")) view.setEnabled(!props.optBoolean("disabled"));
            if (props.has("items")) node.items = props.optJSONArray("items");
            if (TreeWidgets.supports(node.type)) {
                node.writing = true;
                try { TreeWidgets.apply(this, node, props); }
                finally { node.writing = false; }
                return;
            }
            if (view instanceof EditText) {
                EditText input = (EditText) view;
                if (props.has("placeholder")) input.setHint(props.optString("placeholder"));
                String old = input.getText().toString();
                if (!props.has("value") || old.equals(props.optString("value"))
                    || (props.has("expected") && !old.equals(props.optString("expected")))) return;
                node.writing = true;
                try {
                    int cursor = input.getSelectionStart();
                    input.setText(props.optString("value"));
                    input.setSelection(input.isFocused() && cursor >= 0 ? Math.min(cursor, input.length()) : input.length());
                } finally { node.writing = false; }
            } else if (props.has("value")) {
                if (view instanceof ProgressBar) {
                    ProgressBar bar = (ProgressBar) view;
                    if (!bar.isPressed()) bar.setProgress((int) Math.round(props.optDouble("value") * bar.getMax()));
                } else ((Button) view).setText(props.optString("value"));
            }
        }

        void apply(Node node, JSONObject props) {
            if (props.has("event")) node.event = props.optInt("event");
            applyProperties(node, props);
            if (props.has("accessibility") || props.has("key"))
                TreeAccessibility.bind(this, node.view, node.event, props.optJSONObject("accessibility"));
            if (props.has("key") || props.has("appearance") || props.has("bold") || props.has("radius")) {
                JSONObject appearance = props.optJSONObject("appearance");
                if (node.appearance == null && appearance != null && appearance.length() > 0)
                    node.appearance = new TreeAppearance(node.view);
                if (node.appearance != null) node.appearance.bind(props);
            }
        }

        void applyProperties(Node node, JSONObject props) {
            if ("stack".equals(node.type) || "scroll".equals(node.type)) {
                layoutStack(node, props);
                return;
            }
            if (node.isFormControl()) {
                applyControl(node, props);
                return;
            }
            if ("image".equals(node.type)) {
                ListCell.bindImage((ListCell.Picture) node.view, props);
                if (props.has("label")) {
                    String label = props.optString("label");
                    node.view.setContentDescription(label.isEmpty() ? null : label);
                }
                return;
            }
            TextView view = (TextView) node.view;
            if ("text".equals(node.type)) {
                if (props.has("text")) view.setText(props.optString("text"));
                if (props.has("bold")) view.setTypeface(Typeface.DEFAULT, props.optBoolean("bold") ? Typeface.BOLD : Typeface.NORMAL);
                if (props.has("key")) view.setTextSize(17);
                return;
            }
            if (props.has("label")) view.setText(props.optString("label"));
            if (props.has("disabled")) view.setEnabled(!props.optBoolean("disabled"));
            if (props.has("value") && view instanceof Switch) {
                updatingSwitch = true;
                try { ((Switch) view).setChecked(props.optBoolean("value")); }
                finally { updatingSwitch = false; }
            }
            if (!props.has("event")) return;
            int event = props.optInt("event");
            view.setMinimumHeight(dp(48));
            if (view instanceof Switch) {
                Switch toggle = (Switch) view;
                toggle.setTextSize(16);
                toggle.setOnCheckedChangeListener((v, value) -> {
                    if (!updatingSwitch) owner.send(new JSONObject(Map.of(
                        "kind", "change", "event", event, "value", value, "revision", revision)));
                });
            } else {
                view.setAllCaps(false);
                TreeGestures.bind(this, view, event, props);
                view.setOnClickListener(v -> owner.send(new JSONObject(Map.of(
                    "kind", "press", "event", event, "revision", revision))));
            }
        }

        void reconcile(Node parent, JSONObject props) {
            LinearLayout stack = parent.stack();
            JSONArray children = props.optJSONArray("children");
            Map<String, Node> next = new LinkedHashMap<>();
            for (int i = 0; i < children.length(); i++) {
                JSONObject child = children.optJSONObject(i);
                String key = child.optString("key"), type = child.optString("type");
                Node node = parent.children.remove(key);
                if (node != null && !type.equals(node.type)) {
                    stack.removeView(node.view);
                    node = null;
                }
                if (node == null) {
                    node = new Node(type, create(type));
                    if (node.isFormControl()) setupControl(node);
                }
                node.parent = parent;
                next.put(key, node);
                if (stack.getChildAt(i) != node.view) {
                    stack.removeView(node.view);
                    stack.addView(node.view, i);
                }
                bind(node, child);
            }
            for (Node removed : parent.children.values()) stack.removeView(removed.view);
            parent.children = next;
        }

        void layoutStack(Node parent, JSONObject props) {
            LinearLayout stack = parent.stack();
            if (parent.view instanceof ScrollView) {
                stack.setOrientation(LinearLayout.VERTICAL);
                if (props.has("height") || props.has("key")) parent.scrollHeight = dp(props.optDouble("height", 0));
            }
            if (props.has("padding")) {
                int pad = dp(props.optDouble("padding"));
                stack.setPadding(pad, pad, pad, pad);
            }
            if (props.has("direction")) {
                stack.setOrientation("horizontal".equals(props.optString("direction")) ? LinearLayout.HORIZONTAL : LinearLayout.VERTICAL);
            }
            if (props.has("spacing")) parent.gap = dp(props.optDouble("spacing"));
            arrange(parent);
        }

        void arrange(Node parent) {
            StackLayout stack = parent.stack();
            boolean row = stack.getOrientation() == LinearLayout.HORIZONTAL;
            String align = parent.layout.optString("alignItems", row ? "center" : "stretch");
            String justify = parent.layout.optString("justifyContent", "start");
            String horizontal = row ? justify : align, vertical = row ? align : justify;
            int x = "center".equals(horizontal) ? Gravity.CENTER_HORIZONTAL : "end".equals(horizontal) ? Gravity.END : Gravity.START;
            int y = "center".equals(vertical) ? Gravity.CENTER_VERTICAL : "end".equals(vertical) ? Gravity.BOTTOM : Gravity.TOP;
            stack.between = "space-between".equals(justify);
            stack.setGravity(x | y);
            boolean stretch = "stretch".equals(align);
            // Existing rows share width equally until an explicit distribution is requested.
            boolean equal = row && !parent.layout.has("justifyContent");
            for (Node child : parent.children.values()) if (child.layout.has("flex")) equal = false;
            int i = 0;
            for (Node child : parent.children.values()) {
                JSONObject box = child.layout;
                boolean picture = child.view instanceof ListCell.Picture;
                int width = box.has("width") ? dp(box.optDouble("width")) : picture ? dp(48) : !row && stretch ? -1 : -2;
                int height = child.scrollHeight > 0 ? child.scrollHeight
                    : box.has("height") ? dp(box.optDouble("height")) : picture ? dp(48) : row && stretch ? -1 : -2;
                float weight = (float) box.optDouble("flex", equal && !picture ? 1 : 0);
                if ((row ? width : height) > 0 && (!picture || box.has(row ? "width" : "height"))) weight = 0;
                if (weight > 0) {
                    if (row) width = 0;
                    else height = 0;
                }
                LinearLayout.LayoutParams size = new LinearLayout.LayoutParams(width, height, weight);
                if (i++ > 0) {
                    if (row) size.setMarginStart(parent.gap);
                    else size.topMargin = parent.gap;
                }
                child.view.setLayoutParams(size);
            }
            stack.requestLayout();
        }
    }
}

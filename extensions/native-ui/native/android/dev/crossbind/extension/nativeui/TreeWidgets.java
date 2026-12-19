package dev.crossbind.extension.nativeui;

import android.content.Context;
import android.graphics.Canvas;
import android.view.Gravity;
import android.view.View;
import android.view.ViewGroup;
import android.widget.Button;
import android.widget.LinearLayout;
import android.widget.PopupMenu;
import android.widget.ProgressBar;
import android.widget.RadioButton;
import android.widget.RadioGroup;
import android.widget.SearchView;
import android.widget.TextView;
import dev.crossbind.extension.nativeui.NativeTrees.Node;
import dev.crossbind.extension.nativeui.NativeTrees.Tree;
import java.util.Set;
import org.json.JSONArray;
import org.json.JSONObject;

final class TreeWidgets {
    private static final Set<String> types = Set.of("segments", "stepper", "search", "menu", "contextMenu", "activity");
    static boolean supports(String type) { return types.contains(type); }

    static View create(Context context, String type) {
        switch (type) {
            case "segments":
                RadioGroup group = new RadioGroup(context);
                group.setOrientation(LinearLayout.HORIZONTAL);
                return group;
            case "stepper": return new Stepper(context);
            case "search": return new SearchView(context);
            case "activity": return new ProgressBar(context);
            default: return new TreeButton(context);
        }
    }

    static final class TreeButton extends Button {
        TreeButton(Context context) { super(context); }

        @Override public void draw(Canvas canvas) {
            if (canvas instanceof PageSnapshot.PreviewCanvas)
                ((PageSnapshot.PreviewCanvas) canvas).buttonShadow(this);
            super.draw(canvas);
        }
    }

    static final class Stepper extends LinearLayout {
        final Button less, more;
        final TextView number;
        int min, max, step, value;
        Stepper(Context context) {
            super(context);
            setGravity(Gravity.CENTER);
            less = new TreeButton(context);
            more = new TreeButton(context);
            less.setText("−");
            more.setText("+");
            number = new TextView(context);
            number.setGravity(Gravity.CENTER);
            addView(less);
            addView(number, new LayoutParams(0, -2, 1));
            addView(more);
        }
        boolean contains(int n) { return n >= min && n <= max && (n - min) % step == 0; }
        void display(int n) {
            value = n;
            number.setText(Integer.toString(n));
            less.setEnabled(isEnabled() && value > min);
            more.setEnabled(isEnabled() && value < max);
        }
        void advance(Tree tree, Node node, int direction) {
            if (!isEnabled() || !contains(value + direction * step)) return;
            display(value + direction * step);
            tree.changed(node, value);
        }
    }

    static void setup(Tree tree, Node node) {
        View view = node.view;
        if (view instanceof ProgressBar) return;
        view.setMinimumHeight(tree.dp(48));
        if (view instanceof RadioGroup) {
            RadioGroup group = (RadioGroup) view;
            group.setOnCheckedChangeListener((g, id) -> {
                RadioButton selected = g.findViewById(id);
                if (selected != null) tree.changed(node, selected.getText().toString());
            });
        } else if (view instanceof Stepper) {
            Stepper counter = (Stepper) view;
            counter.less.setOnClickListener(v -> counter.advance(tree, node, -1));
            counter.more.setOnClickListener(v -> counter.advance(tree, node, 1));
        } else if (view instanceof SearchView) {
            SearchView search = (SearchView) view;
            search.setIconifiedByDefault(false);
            search.setOnQueryTextListener(new SearchView.OnQueryTextListener() {
                public boolean onQueryTextChange(String query) { tree.changed(node, query); return true; }
                public boolean onQueryTextSubmit(String query) {
                    tree.sendValue(node, "submit", query);
                    search.clearFocus();
                    return true;
                }
            });
        } else {
            Button button = (Button) view;
            button.setAllCaps(false);
            if ("contextMenu".equals(node.type)) {
                button.setOnLongClickListener(v -> { open(tree, node, button); return true; });
                button.setOnClickListener(v -> tree.sendValue(node, "press", ""));
            } else button.setOnClickListener(v -> open(tree, node, button));
        }
    }

    private static void open(Tree tree, Node node, Button button) {
        JSONArray items = node.items;
        PopupMenu popup = new PopupMenu(button.getContext(), button);
        for (int i = 0; i < items.length(); ++i) popup.getMenu().add(items.optString(i));
        popup.setOnMenuItemClickListener(action -> {
            if (node.items == items) tree.sendValue(node, "select", action.getTitle().toString());
            return true;
        });
        popup.show();
    }

    private static void enable(View view, boolean enabled) {
        view.setEnabled(enabled);
        if (view instanceof ViewGroup) {
            ViewGroup group = (ViewGroup) view;
            for (int i = 0; i < group.getChildCount(); ++i) enable(group.getChildAt(i), enabled);
        }
    }

    static void apply(Tree tree, Node node, JSONObject props) {
        View view = node.view;
        if (view instanceof RadioGroup) {
            RadioGroup group = (RadioGroup) view;
            if (props.has("items")) {
                group.clearCheck();
                group.removeAllViews();
                for (int i = 0; i < node.items.length(); ++i) {
                    RadioButton choice = new RadioButton(group.getContext());
                    choice.setId(View.generateViewId());
                    choice.setText(node.items.optString(i));
                    choice.setMinimumHeight(tree.dp(48));
                    group.addView(choice, new RadioGroup.LayoutParams(0, -2, 1));
                }
            }
            if (props.has("disabled")) enable(group, group.isEnabled());
            if (props.has("value")) {
                for (int i = 0; i < node.items.length(); ++i)
                    if (node.items.optString(i).equals(props.optString("value"))) group.check(group.getChildAt(i).getId());
            }
        } else if (view instanceof Stepper) {
            Stepper counter = (Stepper) view;
            if (props.has("min")) {
                counter.min = props.optInt("min");
                counter.max = props.optInt("max");
                counter.step = props.optInt("step");
            }
            if (props.has("label")) {
                counter.less.setContentDescription(props.optString("label") + " −");
                counter.more.setContentDescription(props.optString("label") + " +");
            }
            counter.display(props.optInt("value", counter.value));
        } else if (view instanceof SearchView) {
            SearchView search = (SearchView) view;
            if (props.has("disabled")) enable(search, search.isEnabled());
            if (props.has("placeholder")) search.setQueryHint(props.optString("placeholder"));
            String old = search.getQuery().toString();
            if (props.has("value") && !old.equals(props.optString("value"))
                    && (!props.has("expected") || old.equals(props.optString("expected"))))
                search.setQuery(props.optString("value"), false);
        } else if (view instanceof ProgressBar) {
            if (props.has("value")) view.setVisibility(props.optBoolean("value") ? View.VISIBLE : View.INVISIBLE);
        } else if (props.has("label")) ((Button) view).setText(props.optString("label"));
    }
}

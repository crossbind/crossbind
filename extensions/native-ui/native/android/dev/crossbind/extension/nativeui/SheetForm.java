package dev.crossbind.extension.nativeui;

import android.app.Activity;
import android.app.Dialog;
import android.graphics.Typeface;
import android.text.Editable;
import android.text.TextWatcher;
import android.view.View;
import android.view.inputmethod.EditorInfo;
import android.widget.Button;
import android.widget.EditText;
import android.widget.LinearLayout;
import android.widget.ProgressBar;
import android.widget.ScrollView;
import android.widget.Switch;
import android.widget.TextView;

import dev.crossbind.app.Extension.Call;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.Map;
import org.json.JSONArray;
import org.json.JSONObject;

// The dialog owns one form. Changes and validation are independently opt-in.
final class SheetForm extends ScrollView {
    private final Map<String, View> fields = new LinkedHashMap<>();
    private final ArrayList<EditText> required = new ArrayList<>();
    private final ArrayList<Button> buttons = new ArrayList<>();
    private final Dialog dialog;
    private final Call owner;
    private final String session;
    private final boolean observe, checkSubmit;
    private final TextView error;
    private final ProgressBar progress;
    private int revision;
    private boolean applying, awaiting;
    private JSONObject submission;

    SheetForm(Activity activity, JSONObject options, Dialog dialog, Call call) {
        super(activity);
        setTag(SheetForm.class);
        this.dialog = dialog;
        owner = call;
        session = options.optString("id");
        observe = options.optBoolean("observe");
        checkSubmit = options.optBoolean("validate");
        JSONArray content = options.optJSONArray("content");
        LinearLayout stack = new LinearLayout(activity);
        stack.setOrientation(LinearLayout.VERTICAL);
        stack.setPadding(dp(16), 0, dp(16), dp(16));
        addView(stack, -1, -2);
        progress = new ProgressBar(activity, null, android.R.attr.progressBarStyleHorizontal);
        progress.setIndeterminate(true);
        progress.setVisibility(GONE);
        stack.addView(progress, -1, -2);
        error = new TextView(activity);
        error.setAccessibilityLiveRegion(ACCESSIBILITY_LIVE_REGION_POLITE);
        error.setVisibility(GONE);
        stack.addView(error, -1, -2);
        for (int i = 0; i < content.length(); i++) {
            JSONObject part = content.optJSONObject(i);
            String id = part.optString("id");
            String label = part.optString("label");
            View view;
            switch (part.optString("type")) {
                case "row":
                    ListCell row = new ListCell(activity);
                    row.bind(part.optJSONArray("parts"));
                    view = row;
                    break;
                case "text":
                    TextView text = new TextView(activity);
                    text.setTextAlignment(View.TEXT_ALIGNMENT_VIEW_START);
                    text.setText(part.optString("text"));
                    text.setTextSize(16);
                    if (part.optBoolean("bold")) text.setTypeface(null, Typeface.BOLD);
                    text.setPadding(0, dp(6), 0, dp(6));
                    view = text;
                    break;
                case "input":
                    EditText input = new EditText(activity);
                    input.setSingleLine();
                    input.setHint(label);
                    input.setImeOptions(EditorInfo.IME_ACTION_DONE | EditorInfo.IME_FLAG_NO_EXTRACT_UI);
                    input.setText(part.optString("value"));
                    if (part.optBoolean("required")) required.add(input);
                    if (observe || checkSubmit || part.optBoolean("required")) {
                        input.addTextChangedListener(new TextWatcher() {
                            @Override public void beforeTextChanged(CharSequence s, int start, int count, int after) {}
                            @Override public void onTextChanged(CharSequence s, int start, int before, int count) {}
                            @Override public void afterTextChanged(Editable s) { changed(id); }
                        });
                    }
                    fields.put(id, input);
                    view = input;
                    break;
                case "toggle":
                    Switch toggle = new Switch(activity);
                    toggle.setText(label);
                    toggle.setTextSize(16);
                    toggle.setChecked(part.optBoolean("value"));
                    toggle.setOnCheckedChangeListener((v, checked) -> changed(id));
                    fields.put(id, toggle);
                    view = toggle;
                    break;
                case "button":
                    // One button stands out, the first.
                    Button button = new Button(activity, null, 0, buttons.isEmpty()
                        ? android.R.style.Widget_DeviceDefault_Button_Colored
                        : android.R.style.Widget_DeviceDefault_Button_Borderless_Colored);
                    button.setText(label);
                    button.setAllCaps(false);
                    button.setOnClickListener(v -> submit(id));
                    buttons.add(button);
                    view = button;
                    break;
                default: throw new IllegalArgumentException("native-ui: invalid sheet part");
            }
            if (!(view instanceof ListCell) && !"text".equals(part.optString("type"))) view.setMinimumHeight(dp(48));
            LinearLayout.LayoutParams place = new LinearLayout.LayoutParams(-1, -2);
            if (buttons.contains(view)) place.topMargin = dp(8);
            stack.addView(view, place);
        }
        changed(null);
    }

    private int dp(int value) {
        return Math.round(value * getResources().getDisplayMetrics().density);
    }

    private boolean validate() {
        boolean valid = !awaiting;
        for (EditText field : required) {
            if (field.getVisibility() == VISIBLE && field.getText().toString().trim().isEmpty()) valid = false;
        }
        for (Button button : buttons) button.setEnabled(valid);
        return valid;
    }

    private JSONObject values() {
        Map<String, Object> values = new LinkedHashMap<>();
        fields.forEach((key, field) -> values.put(key, field instanceof Switch
            ? ((Switch) field).isChecked() : ((EditText) field).getText().toString()));
        return new JSONObject(values);
    }

    private void changed(String id) {
        if (applying || submission != null) return;
        error.setVisibility(GONE);
        awaiting = observe;
        validate();
        if (observe) owner.send(new JSONObject(Map.of("kind", "change", "revision", ++revision,
            "field", id == null ? JSONObject.NULL : id, "values", values())));
    }

    private void submit(String id) {
        if (!dialog.isShowing() || !validate()) return;
        JSONObject snapshot = values();
        JSONObject result = new JSONObject(Map.of("action", id, "values", snapshot));
        if (!checkSubmit) {
            owner.resolve(result);
            dialog.dismiss();
            return;
        }
        submission = result;
        awaiting = true;
        validate();
        error.setVisibility(GONE);
        progress.setVisibility(VISIBLE);
        for (View field : fields.values()) field.setEnabled(false);
        scrollTo(0, 0);
        owner.send(new JSONObject(Map.of("kind", "validate", "revision", ++revision, "action", id, "values", snapshot)));
    }

    void update(JSONObject options, Call reply) {
        if (!dialog.isShowing() || !session.equals(options.optString("id")) || !awaiting
                || revision != options.optInt("revision") || (submission != null) != "validate".equals(options.optString("kind"))) {
            reply.resolve(false);
            return;
        }
        if (submission != null) {
            if (options.isNull("error")) {
                reply.resolve(true);
                owner.resolve(submission);
                dialog.dismiss();
                return;
            }
            submission = null;
            progress.setVisibility(GONE);
            for (View field : fields.values()) field.setEnabled(true);
            error.setText(options.optString("error"));
            error.setVisibility(VISIBLE);
            scrollTo(0, 0);
        } else {
            applying = true;
            try {
                applyChanges(options);
            } finally {
                applying = false;
            }
        }
        awaiting = false;
        validate();
        reply.resolve(true);
    }

    private void applyChanges(JSONObject options) {
        JSONArray edits = options.optJSONArray("edits");
        for (int i = 0; edits != null && i < edits.length(); i++) {
            JSONObject edit = edits.optJSONObject(i);
            View field = fields.get(edit.optString("id"));
            Object value = edit.opt("value");
            if (field instanceof Switch && value instanceof Boolean) ((Switch) field).setChecked((Boolean) value);
            if (field instanceof EditText && value instanceof String) {
                EditText input = (EditText) field;
                if (!value.equals(input.getText().toString())) {
                    input.setText((String) value);
                    input.setSelection(input.length());
                }
            }
        }
        JSONArray hidden = options.optJSONArray("hidden");
        if (hidden == null) return;
        java.util.Set<String> ids = new java.util.HashSet<>();
        for (int i = 0; i < hidden.length(); i++) ids.add(hidden.optString(i));
        fields.forEach((id, field) -> field.setVisibility(ids.contains(id) ? GONE : VISIBLE));
    }
}

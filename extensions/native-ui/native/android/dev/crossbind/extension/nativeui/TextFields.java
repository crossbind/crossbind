package dev.crossbind.extension.nativeui;

import android.app.Activity;
import android.graphics.drawable.GradientDrawable;
import android.text.Editable;
import android.text.InputType;
import android.text.TextWatcher;
import android.view.Gravity;
import android.view.KeyEvent;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowInsets;
import android.view.inputmethod.EditorInfo;
import android.webkit.WebView;
import android.widget.EditText;
import android.widget.FrameLayout;

import dev.crossbind.app.Extension.Call;
import org.json.JSONObject;
import java.util.HashMap;
import java.util.Map;

final class TextFields {
    private final Map<String, Field> fields = new HashMap<>();

    private static final class Field extends EditText {
        final Call stream;
        final Activity activity;
        final float density;

        Field(Activity host, JSONObject opts, Call call) {
            super(host);
            activity = host;
            stream = call;
            density = getResources().getDisplayMetrics().density;
            setSingleLine(true);
            setInputType(InputType.TYPE_CLASS_TEXT | InputType.TYPE_TEXT_FLAG_CAP_SENTENCES);
            setImeOptions(EditorInfo.IME_ACTION_SEND | EditorInfo.IME_FLAG_NO_EXTRACT_UI);
            setContentDescription(opts.optString("label"));
            setHint(opts.optString("placeholder"));
            setText(opts.optString("value"));
            setTextSize(16);
            setGravity(Gravity.CENTER_VERTICAL | Gravity.START);
            setPadding(dp(12), 0, dp(12), 0);
            GradientDrawable background = new GradientDrawable();
            background.setCornerRadius(dp(18));
            background.setStroke(Math.max(1, dp(1)), 0xffc3c8cc);
            background.setColor(getCurrentTextColor() < 0xff808080 ? 0xffffffff : 0xff222222);
            setBackground(background);
            setOnFocusChangeListener((v, focused) -> emit(focused ? "focus" : "blur"));
            addTextChangedListener(new TextWatcher() {
                @Override public void beforeTextChanged(CharSequence s, int start, int count, int after) {}
                @Override public void onTextChanged(CharSequence s, int start, int before, int count) {}
                @Override public void afterTextChanged(Editable s) { emit("change"); }
            });
            setOnEditorActionListener((v, action, event) -> {
                if (action == EditorInfo.IME_ACTION_SEND || (event != null && event.getKeyCode() == KeyEvent.KEYCODE_ENTER)) {
                    if (event == null || (event.getAction() == KeyEvent.ACTION_DOWN && event.getRepeatCount() == 0)) submit();
                    return true;
                }
                return false;
            });
        }

        int dp(double value) { return (int) Math.round(value * density); }

        void emit(String kind) {
            stream.send(new JSONObject(Map.of("kind", kind, "value", getText().toString())));
        }

        void submit() {
            if (getText().toString().trim().isEmpty()) return;
            emit("submit");
            getText().clear();
        }

        void blur() {
            if (hasFocus()) {
                activity.getWindow().getInsetsController().hide(WindowInsets.Type.ime());
                clearFocus();
            }
        }

        void place(WebView view, JSONObject opts) {
            int width = dp(opts.optDouble("width")), height = dp(opts.optDouble("height"));
            if (width <= 0 || height <= 0) {
                blur();
                setVisibility(GONE);
                return;
            }
            FrameLayout.LayoutParams layout = new FrameLayout.LayoutParams(width, height);
            FrameLayout.LayoutParams page = (FrameLayout.LayoutParams) view.getLayoutParams();
            layout.leftMargin = page.leftMargin + dp(opts.optDouble("x"));
            layout.topMargin = page.topMargin + dp(opts.optDouble("y"));
            setLayoutParams(layout);
            setVisibility(VISIBLE);
        }
    }

    void handle(Activity activity, WebView view, String function, JSONObject opts, Call call) {
        String id = opts.optString("id");
        Field field = fields.get(id);
        if ("mount".equals(function)) {
            if (field != null) { call.reject("native-ui: duplicate field"); return; }
            Field created = new Field(activity, opts, call);
            created.place(view, opts);
            ((FrameLayout) view.getParent()).addView(created);
            fields.put(id, created);
            call.onCancel(() -> {
                if (!fields.remove(id, created)) return;
                created.blur();
                if (created.getParent() instanceof ViewGroup) ((ViewGroup) created.getParent()).removeView(created);
            });
            call.send("ready");
            return;
        }
        if (field == null) { call.reject("native-ui: missing field"); return; }
        if ("resize".equals(function)) field.place(view, opts);
        else switch (opts.optString("action")) {
            case "set":
                field.setText(opts.optString("text"));
                field.setSelection(field.length());
                break;
            case "focus":
                if (field.requestFocus()) activity.getWindow().getInsetsController().show(WindowInsets.Type.ime());
                break;
            case "blur": field.blur(); break;
            case "submit": field.submit(); break;
            default: call.reject("native-ui: invalid command"); return;
        }
        call.resolve(null);
    }
}

package dev.crossbind.extension.nativeui;

import android.animation.StateListAnimator;
import android.content.res.ColorStateList;
import android.content.res.Configuration;
import android.graphics.Color;
import android.graphics.Typeface;
import android.graphics.drawable.Drawable;
import android.graphics.drawable.GradientDrawable;
import android.graphics.drawable.RippleDrawable;
import android.util.TypedValue;
import android.view.View;
import android.widget.Button;
import android.widget.TextView;
import org.json.JSONObject;

// Snapshot the actual widget defaults once, after its initial native binding.
// Removing a style must also restore stateful colours, padding and press feedback.
final class TreeAppearance {
    private final View view;
    private final Drawable background;
    private final float elevation;
    private final StateListAnimator animator;
    private final ColorStateList textColors;
    private final float textSize;
    private Typeface font;
    private float imageRadius;
    private JSONObject style = new JSONObject();
    private boolean customBackground;

    TreeAppearance(View view) {
        this.view = view;
        background = view.getBackground();
        elevation = view.getElevation();
        animator = view.getStateListAnimator();
        TextView text = view instanceof TextView ? (TextView) view : null;
        textColors = text == null ? null : text.getTextColors();
        // Store the unscaled size, so resetting a style honours the current
        // font scale even when the host handled the configuration change.
        android.util.DisplayMetrics metrics = view.getResources().getDisplayMetrics();
        textSize = text == null ? 0 : android.os.Build.VERSION.SDK_INT >= 34
            ? TypedValue.deriveDimension(TypedValue.COMPLEX_UNIT_SP, text.getTextSize(), metrics)
            : text.getTextSize() / metrics.scaledDensity;
        font = text == null ? null : text.getTypeface();
        if (view instanceof ListCell.Picture) imageRadius = ((GradientDrawable) background).getCornerRadius();
    }

    void bind(JSONObject props) {
        if (props.has("key") || props.has("appearance")) {
            style = props.optJSONObject("appearance");
            if (style == null) style = new JSONObject();
        }
        if (props.has("bold") && view instanceof TextView) font = ((TextView) view).getTypeface();
        if (props.has("radius") && view instanceof ListCell.Picture)
            imageRadius = (float) props.optDouble("radius") * view.getResources().getDisplayMetrics().density;
        apply(view.getResources().getConfiguration());
    }

    private int color(String name, boolean dark) {
        return color(style, name, dark);
    }

    static int color(JSONObject style, String name, Configuration configuration) {
        return color(style, name, (configuration.uiMode & Configuration.UI_MODE_NIGHT_MASK) == Configuration.UI_MODE_NIGHT_YES);
    }

    private static int color(JSONObject style, String name, boolean dark) {
        String hex = style.optString(dark ? name + "Dark" : name, style.optString(name));
        // Wire colours are RGB or RGBA. Android packs alpha first.
        int value = (int) Long.parseLong(hex.substring(1), 16);
        return hex.length() == 7 ? value | 0xff000000 : Integer.rotateRight(value, 8);
    }

    void apply(Configuration configuration) {
        boolean dark = (configuration.uiMode & Configuration.UI_MODE_NIGHT_MASK) == Configuration.UI_MODE_NIGHT_YES;
        float density = view.getResources().getDisplayMetrics().density;
        view.setAlpha((float) style.optDouble("opacity", 1));
        boolean custom = style.has("backgroundColor") || style.has("borderWidth") || style.has("borderRadius");
        // A layout patch may have changed the padding since the initial bind.
        int left = view.getPaddingLeft(), top = view.getPaddingTop();
        int right = view.getPaddingRight(), bottom = view.getPaddingBottom();
        if (custom) {
            GradientDrawable shape = new GradientDrawable();
            shape.setColor(style.has("backgroundColor") ? color("backgroundColor", dark) : Color.TRANSPARENT);
            shape.setCornerRadius(style.has("borderRadius") ? (float) style.optDouble("borderRadius") * density : imageRadius);
            if (style.has("borderWidth"))
                shape.setStroke(Math.round((float) style.optDouble("borderWidth") * density), color("borderColor", dark));
            if (view instanceof Button) {
                int ripple = dark ? 0x33ffffff : 0x22000000;
                view.setBackground(new RippleDrawable(ColorStateList.valueOf(ripple), shape, null));
            } else view.setBackground(shape);
        } else if (customBackground) {
            if (view instanceof ListCell.Picture) ((GradientDrawable) background).setCornerRadius(imageRadius);
            view.setBackground(background);
        }
        if (custom || customBackground) view.setPadding(left, top, right, bottom);
        customBackground = custom;
        if (view.getStateListAnimator() != (style.has("shadow") ? null : animator))
            view.setStateListAnimator(style.has("shadow") ? null : animator);
        view.setElevation(style.has("shadow") ? (float) style.optDouble("shadow") * density : elevation);
        if (view instanceof TextView) {
            TextView text = (TextView) view;
            if (style.has("color")) {
                int foreground = color("color", dark);
                int disabled = (foreground & 0xffffff) | (Math.round(Color.alpha(foreground) * 0.38f) << 24);
                text.setTextColor(new ColorStateList(new int[][] { {-android.R.attr.state_enabled}, {} },
                    new int[] {disabled, foreground}));
            } else text.setTextColor(textColors);
            text.setTextSize(TypedValue.COMPLEX_UNIT_SP, (float) style.optDouble("fontSize", textSize));
            text.setTypeface(style.has("fontWeight") ? Typeface.create(font, style.optInt("fontWeight"), false) : font);
        }
    }
}

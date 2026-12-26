package dev.crossbind.extension.nativeui;

import android.content.Context;
import android.content.res.AssetManager;
import android.content.res.TypedArray;
import android.graphics.Bitmap;
import android.graphics.Color;
import android.graphics.ImageDecoder;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.text.TextUtils;
import android.util.LruCache;
import android.view.Gravity;
import android.view.View;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.TextView;

import java.io.IOException;
import java.lang.ref.WeakReference;
import java.util.ArrayList;
import java.util.concurrent.Executor;
import java.util.concurrent.Executors;
import org.json.JSONArray;
import org.json.JSONObject;

// ListView recycles whole rows. Rebind compatible children in place, including
// optional second lines and badges that disappear when the data changes.
final class ListCell extends LinearLayout {
    static final int MIN_HEIGHT_DP = 64;
    private static final int WRAP = LayoutParams.WRAP_CONTENT;
    private static final Executor decoder = Executors.newSingleThreadExecutor();
    // Retain at most 64 thumbnails. Charge larger pixel formats at their actual size.
    private static final int THUMBNAIL_BYTES = 144 * 144 * 4;
    private static final LruCache<String, Bitmap> images = new LruCache<String, Bitmap>(64 * THUMBNAIL_BYTES) {
        @Override protected int sizeOf(String key, Bitmap bitmap) {
            return Math.max(THUMBNAIL_BYTES, bitmap.getAllocationByteCount());
        }
    };
    // On a reversal the decoder can revisit evicted rows before GC reclaims
    // their pixels. Keep only weak references across one 450-row list window.
    private static final LruCache<String, WeakReference<Bitmap>> recent = new LruCache<>(450);
    private final float density;
    private final int foreground;
    static final class Picture extends ImageView {
        // The worker checks this token without accessing View state.
        volatile String source;
        Picture(Context context) { super(context); }
    }

    ListCell(Context context) {
        super(context);
        density = getResources().getDisplayMetrics().density;
        TypedArray colors = context.obtainStyledAttributes(new int[] {android.R.attr.textColorPrimary});
        foreground = colors.getColor(0, Color.BLACK);
        colors.recycle();
        setGravity(Gravity.CENTER_VERTICAL);
        setMinimumHeight(dp(MIN_HEIGHT_DP));
        setPaddingRelative(dp(11), dp(8), dp(11), dp(8));
    }

    private int dp(double value) { return (int) Math.round(value * density); }

    private TextView label(int size) {
        TextView label = new TextView(getContext());
        // Its row's side, as on iOS: a name in Latin letters would stand at the left of a right-to-left row.
        label.setTextAlignment(TEXT_ALIGNMENT_VIEW_START);
        label.setTextColor(foreground);
        label.setTextSize(size);
        label.setSingleLine();
        label.setEllipsize(TextUtils.TruncateAt.END);
        return label;
    }

    private View create(String type) {
        View child;
        LayoutParams layout;
        if ("image".equals(type)) {
            Picture picture = new Picture(getContext());
            picture.setScaleType(ImageView.ScaleType.CENTER_CROP);
            picture.setClipToOutline(true);
            picture.setImportantForAccessibility(IMPORTANT_FOR_ACCESSIBILITY_NO);
            child = picture;
            layout = new LayoutParams(dp(48), dp(48));
        } else if ("badge".equals(type)) {
            TextView badge = label(13);
            badge.setMinWidth(dp(24));
            badge.setMinHeight(dp(24));
            badge.setMaxWidth(dp(80));
            badge.setPadding(dp(6), 0, dp(6), 0);
            badge.setGravity(Gravity.CENTER);
            badge.setTextColor(Color.WHITE);
            GradientDrawable fill = new GradientDrawable();
            fill.setColor(0xff1565c0);
            fill.setCornerRadius(dp(12));
            badge.setBackground(fill);
            child = badge;
            layout = new LayoutParams(WRAP, WRAP);
        } else {
            LinearLayout column = new LinearLayout(getContext());
            column.setOrientation(VERTICAL);
            column.addView(label(17));
            TextView detail = label(14);
            detail.setAlpha(0.75f);
            column.addView(detail);
            child = column;
            layout = new LayoutParams(0, WRAP, 1);
        }
        layout.setMarginStart(dp(5));
        layout.setMarginEnd(dp(5));
        child.setLayoutParams(layout);
        child.setTag(type);
        return child;
    }

    void bind(JSONArray parts) {
        for (int i = 0; i < parts.length(); ++i) {
            JSONObject part = parts.optJSONObject(i);
            String type = part.optString("type");
            View child = getChildAt(i);
            if (child == null || !type.equals(child.getTag())) {
                if (child != null) removeViewAt(i);
                child = create(type);
                addView(child, i);
            }
            if ("image".equals(type)) {
                bindImage((Picture) child, part);
            } else if ("badge".equals(type)) {
                ((TextView) child).setText(part.optString("value"));
            } else {
                JSONArray lines = part.optJSONArray("lines");
                for (int j = 0; j < 2; ++j) {
                    TextView label = (TextView) ((LinearLayout) child).getChildAt(j);
                    JSONObject line = lines.optJSONObject(j);
                    label.setVisibility(line == null ? GONE : VISIBLE);
                    if (line == null) continue;
                    label.setTypeface(Typeface.DEFAULT, line.optBoolean("bold") ? Typeface.BOLD : Typeface.NORMAL);
                    label.setText(line.optString("text"));
                }
            }
        }
        while (getChildCount() > parts.length()) removeViewAt(getChildCount() - 1);
    }

    // Visible and speculative reads use the same serial decoder. Only this
    // worker consults the weak index, so a cleared entry is just a cache miss.
    private static Bitmap thumbnail(AssetManager assets, String name) {
        Bitmap cached = images.get(name);
        if (cached != null) return cached;
        WeakReference<Bitmap> previous = recent.get(name);
        Bitmap reusable = previous == null ? null : previous.get();
        if (reusable != null) {
            images.put(name, reusable);
            return reusable;
        }
        ImageDecoder.Source src = ImageDecoder.createSource(assets, "app/page/" + name);
        try {
            Bitmap bitmap = ImageDecoder.decodeBitmap(src, (decoder, info, unused) -> {
                decoder.setAllocator(ImageDecoder.ALLOCATOR_SOFTWARE);
                int width = info.getSize().getWidth(), height = info.getSize().getHeight();
                double scale = Math.min(1.0, 144.0 / Math.max(width, height));
                decoder.setTargetSize(Math.max(1, (int) (width * scale)), Math.max(1, (int) (height * scale)));
            });
            images.put(name, bitmap);
            recent.put(name, new WeakReference<>(bitmap));
            return bitmap;
        } catch (IOException ignored) { return null; }
    }

    // Snapshot names on the UI thread. Never retain the list, its rows or its
    // activity on the worker. Yield between images to any waiting visible cells.
    static final class Prefetch implements Runnable {
        private final AssetManager assets;
        private final ArrayList<String> names = new ArrayList<>();
        private volatile boolean cancelled;
        private int next;

        Prefetch(AssetManager assets) { this.assets = assets; }

        void add(String name) {
            if (images.get(name) == null && !names.contains(name)) names.add(name);
        }

        void start() { if (!names.isEmpty()) decoder.execute(this); }
        void cancel() { cancelled = true; }

        @Override public void run() {
            if (cancelled) return;
            thumbnail(assets, names.get(next++));
            if (!cancelled && next < names.size()) decoder.execute(this);
        }
    }

    static void bindImage(Picture picture, JSONObject part) {
        String name = part.optString("src");
        GradientDrawable shape = (GradientDrawable) picture.getBackground();
        if (shape == null) {
            shape = new GradientDrawable();
            shape.setColor(Color.TRANSPARENT);
            picture.setBackground(shape);
        }
        if (part.has("radius")) shape.setCornerRadius((float) part.optDouble("radius") * picture.getResources().getDisplayMetrics().density);
        if (!part.has("src")) return;
        if (name.equals(picture.source)) return;
        picture.source = name;
        Bitmap cached = images.get(name);
        picture.setImageBitmap(cached);
        if (cached != null) return;
        AssetManager assets = picture.getResources().getAssets();
        decoder.execute(() -> {
            // Flinging may recycle the cell before its queued decode starts.
            if (!name.equals(picture.source)) return;
            Bitmap ready = thumbnail(assets, name);
            if (ready == null || !name.equals(picture.source)) return;
            picture.post(() -> {
                if (name.equals(picture.source)) picture.setImageBitmap(ready);
            });
        });
    }
}

package dev.crossbind.chat;

import android.content.Context;
import android.graphics.Bitmap;
import android.graphics.ImageDecoder;
import android.graphics.Canvas;
import android.graphics.Paint;
import android.graphics.drawable.GradientDrawable;
import android.util.LruCache;
import android.view.Gravity;
import android.view.View;
import android.view.ViewGroup;
import android.webkit.WebView;
import android.widget.AbsListView;
import android.widget.BaseAdapter;
import android.widget.FrameLayout;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.ListView;
import android.widget.TextView;

import dev.crossbind.app.Extension;
import dev.crossbind.app.ExtensionHost;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.io.IOException;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

// The page places the transcript between its header and composer.
public final class Transcript implements Extension {
    private static final int WRAP = ViewGroup.LayoutParams.WRAP_CONTENT;
    private static final int FILL = ViewGroup.LayoutParams.MATCH_PARENT;
    private final ArrayList<JSONObject> rows = new ArrayList<>();
    private final ExecutorService decoder = Executors.newSingleThreadExecutor();
    private final LruCache<String, Bitmap> photos = new LruCache<String, Bitmap>(16 * 1024 * 1024) {
        @Override protected int sizeOf(String key, Bitmap value) { return value.getAllocationByteCount(); }
    };
    private ListView list;
    private Call owner;
    private float density;
    private boolean more, newer, loading, reading, scrolling;
    private int dp(double value) { return (int) Math.round(value * density); }

    private GradientDrawable rounded(int color) {
        GradientDrawable shape = new GradientDrawable();
        shape.setColor(color);
        shape.setCornerRadius(dp(8));
        return shape;
    }

    private final class Wave extends View {
        final Paint paint = new Paint(Paint.ANTI_ALIAS_FLAG);
        int seed;
        Wave(Context context) {
            super(context);
            paint.setColor(0xff879ca1);
        }
        @Override protected void onDraw(Canvas canvas) {
            float step = getWidth() / 30f;
            for (int i = 0; i < 30; i++) {
                int h = dp(3 + Math.abs(Math.sin((seed + 1) * (i + 2) * 1.7)) * 17);
                int y = (getHeight() - h) / 2;
                canvas.drawRect(i * step, y, i * step + step * .6f, y + h, paint);
            }
        }
    }

    private final class Cell extends LinearLayout {
        final TextView day, body, time;
        final ImageView photo;
        final Wave wave;
        final LinearLayout bubble;
        volatile String filename = "";

        TextView label(int size, int color) {
            TextView label = new TextView(getContext());
            label.setTextColor(color);
            label.setTextSize(size);
            label.setIncludeFontPadding(false);
            return label;
        }

        Cell(Context context) {
            super(context);
            setScreenReaderFocusable(true);
            setImportantForAccessibility(IMPORTANT_FOR_ACCESSIBILITY_YES);
            setOrientation(VERTICAL);
            day = label(12, 0xff54656f);
            day.setImportantForAccessibility(IMPORTANT_FOR_ACCESSIBILITY_NO);
            day.setBackground(rounded(0xeeffffff));
            day.setPadding(dp(10), dp(4), dp(10), dp(4));
            LayoutParams centered = new LayoutParams(WRAP, WRAP);
            centered.gravity = Gravity.CENTER_HORIZONTAL;
            centered.bottomMargin = dp(6);
            addView(day, centered);
            bubble = new LinearLayout(context);
            bubble.setImportantForAccessibility(IMPORTANT_FOR_ACCESSIBILITY_NO_HIDE_DESCENDANTS);
            bubble.setOrientation(VERTICAL);
            bubble.setPadding(dp(8), dp(6), dp(8), dp(4));
            addView(bubble, new LayoutParams(WRAP, WRAP));
            photo = new ImageView(context);
            photo.setScaleType(ImageView.ScaleType.CENTER_CROP);
            photo.setContentDescription("Photo");
            photo.setBackground(rounded(0xffe0e5e4));
            photo.setClipToOutline(true);
            bubble.addView(photo);
            body = label(16, 0xff111b21);
            bubble.addView(body, new LayoutParams(WRAP, WRAP));
            wave = new Wave(context);
            bubble.addView(wave, new LayoutParams(dp(160), dp(24)));
            time = label(11, 0xff54656f);
            LayoutParams stamp = new LayoutParams(WRAP, WRAP);
            stamp.gravity = Gravity.END;
            bubble.addView(time, stamp);
        }

        void bind(JSONObject row, int width) {
            setContentDescription(row.optString("spoken"));
            boolean mine = row.optBoolean("mine");
            boolean voice = row.optBoolean("voice");
            int available = Math.max(dp(48), (int) (width * .78) - dp(16));
            setPadding(dp(14), dp(row.optBoolean("first") ? 8 : 2), dp(14), 0);
            day.setText(row.optString("day"));
            day.setVisibility(day.length() == 0 ? GONE : VISIBLE);
            ((LayoutParams) bubble.getLayoutParams()).gravity = mine ? Gravity.END : Gravity.START;
            bubble.setBackground(rounded(mine ? 0xffd9fdd3 : 0xffffffff));
            body.setMaxWidth(available);
            body.setText((voice ? "▶  " : "") + row.optString("text"));
            body.setVisibility(body.length() == 0 ? GONE : VISIBLE);
            wave.setVisibility(voice ? VISIBLE : GONE);
            wave.seed = row.optInt("seed");
            wave.invalidate();
            time.setText(row.optString("time") + (mine ? "  ✓✓" : ""));
            filename = row.optString("photo");
            photo.setVisibility(filename.isEmpty() ? GONE : VISIBLE);
            photo.setImageBitmap(null);
            if (!filename.isEmpty()) {
                int w = Math.min(dp(252), available);
                int h = (int) Math.min(dp(336), w * row.optDouble("ratio", 1));
                photo.setLayoutParams(new LayoutParams(w, h));
                loadPhoto(filename, w);
            }
        }

        void loadPhoto(String name, int width) {
            String key = name + ":" + width;
            Bitmap cached = photos.get(key);
            if (cached != null) {
                photo.setImageBitmap(cached);
                return;
            }
            decoder.execute(() -> {
                if (!name.equals(filename)) return;
                Bitmap image = photos.get(key);
                if (image == null) {
                    try {
                        ImageDecoder.Source source = ImageDecoder.createSource(getContext().getAssets(), "app/page/photos/" + name);
                        image = ImageDecoder.decodeBitmap(source, (decoder, info, unused) -> {
                            int original = info.getSize().getWidth();
                            if (width < original) decoder.setTargetSize(width,
                                Math.max(1, Math.round(info.getSize().getHeight() * (float) width / original)));
                        });
                    } catch (IOException ignored) { return; }
                    photos.put(key, image);
                }
                Bitmap ready = image;
                post(() -> {
                    if (name.equals(filename) && photo.getLayoutParams().width == width) photo.setImageBitmap(ready);
                });
            });
        }
    }

    private final BaseAdapter adapter = new BaseAdapter() {
        @Override public int getCount() { return rows.size(); }
        @Override public JSONObject getItem(int index) { return rows.get(index); }
        @Override public long getItemId(int index) { return index; }
        @Override public boolean isEnabled(int index) { return false; }
        @Override public boolean areAllItemsEnabled() { return false; }
        @Override public View getView(int index, View recycled, ViewGroup parent) {
            Cell cell = recycled == null ? new Cell(parent.getContext()) : (Cell) recycled;
            cell.bind(getItem(index), parent.getWidth());
            return cell;
        }
    };

    private List<JSONObject> read(JSONArray input) {
        if (input == null || input.length() > 200) throw new IllegalArgumentException("Invalid batch");
        List<JSONObject> batch = new ArrayList<>();
        for (int i = 0; i < input.length(); i++) {
            JSONObject item = input.optJSONObject(i);
            if (item == null) throw new IllegalArgumentException("Invalid row");
            String name = item.optString("photo");
            double ratio = item.optDouble("ratio", 0);
            if (!name.isEmpty() && (!name.matches("photo_[0-9]{2}\\.jpg") || !(ratio > 0 && ratio <= 3)))
                throw new IllegalArgumentException("Invalid photo");
            batch.add(item);
        }
        return batch;
    }

    private boolean newest() {
        int count = list.getChildCount();
        return count == 0 || (list.getLastVisiblePosition() == rows.size() - 1
            && list.getChildAt(count - 1).getBottom() <= list.getHeight() - list.getPaddingBottom() + 1);
    }

    // A layout following notifyDataSetChanged or an IME resize can restore the
    // previous adapter index. Recheck the anchor after layout, unless touched.
    private void pin() {
        ListView view = list;
        reading = false;
        // In non-touch mode there is no selectable row. Let ListView keep
        // the bottom anchored even if setSelection is ignored after a key.
        view.setTranscriptMode(AbsListView.TRANSCRIPT_MODE_ALWAYS_SCROLL);
        view.setSelection(rows.size() - 1);
        view.post(() -> {
            if (view == list && !reading && !scrolling && !newest()) view.setSelection(rows.size() - 1);
        });
    }

    private void update(JSONObject opts) {
        List<JSONObject> batch = read(opts.optJSONArray("rows"));
        boolean older = opts.optBoolean("older");
        int trim = opts.optBoolean("replace") ? rows.size() : opts.optInt("trim");
        if (trim < 0 || trim > rows.size() || rows.size() - trim + batch.size() > 450)
            throw new IllegalArgumentException("Invalid transcript window");
        int anchor = list.getFirstVisiblePosition() + (older ? batch.size() : -trim);
        int top = list.getChildCount() > 0 ? list.getChildAt(0).getTop() : 0;
        if (older) {
            rows.subList(rows.size() - trim, rows.size()).clear();
            rows.addAll(0, batch);
        } else {
            rows.subList(0, trim).clear();
            rows.addAll(batch);
        }
        more = opts.optBoolean("more");
        newer = opts.optBoolean("newer");
        boolean follow = opts.optBoolean("sent") || (opts.optBoolean("pin") && !scrolling);
        reading = !follow;
        list.setTranscriptMode(follow ? AbsListView.TRANSCRIPT_MODE_ALWAYS_SCROLL : AbsListView.TRANSCRIPT_MODE_DISABLED);
        adapter.notifyDataSetChanged();
        if (follow) pin();
        else list.setSelectionFromTop(Math.max(0, anchor), top);
        ListView current = list;
        current.postOnAnimation(() -> { if (current == list) loading = false; });
    }

    private void create(WebView page) {
        density = page.getResources().getDisplayMetrics().density;
        ListView view = new ListView(page.getContext());
        list = view;
        view.setContentDescription("Conversation");
        view.setDivider(null);
        view.setStackFromBottom(true);
        view.setTranscriptMode(AbsListView.TRANSCRIPT_MODE_ALWAYS_SCROLL);
        view.setPadding(0, 0, 0, dp(8));
        view.setAdapter(adapter);
        view.setOnScrollListener(new AbsListView.OnScrollListener() {
            @Override public void onScrollStateChanged(AbsListView v, int state) {
                if (list != view) return;
                scrolling = state != SCROLL_STATE_IDLE;
                boolean previous = reading;
                reading = scrolling || newer || !newest();
                view.setTranscriptMode(reading ? AbsListView.TRANSCRIPT_MODE_DISABLED : AbsListView.TRANSCRIPT_MODE_ALWAYS_SCROLL);
                if (owner != null && previous != reading) owner.send(reading ? "reading" : "live");
            }
            @Override public void onScroll(AbsListView v, int first, int count, int total) {
                if (owner == null || count == 0 || list != view) return;
                // Re-layout during an IME change or prepend can briefly report
                // position zero. Only a reader approaching the top needs history.
                if (!scrolling || loading) return;
                if (first < 50 && more) {
                    loading = true;
                    owner.send("older");
                } else if (first + count >= total - 50 && newer) {
                    loading = true;
                    owner.send("newer");
                }
            }
        });
        FrameLayout.LayoutParams layout = new FrameLayout.LayoutParams(FILL, FILL);
        layout.topMargin = dp(55);
        layout.bottomMargin = dp(49);
        ((FrameLayout) page.getParent()).addView(view, layout);
    }

    private void resize(JSONObject opts) {
        int width = dp(opts.optDouble("width")), height = dp(opts.optDouble("height"));
        if (width <= 0 || height <= 0) {
            list.setVisibility(View.GONE);
            return;
        }
        list.setVisibility(View.VISIBLE);
        FrameLayout.LayoutParams layout = new FrameLayout.LayoutParams(width, height);
        layout.leftMargin = dp(opts.optDouble("x", 0));
        layout.topMargin = dp(opts.optDouble("y", 0));
        list.setLayoutParams(layout);
        if (!reading) pin();
    }

    private void release() {
        if (list != null && list.getParent() instanceof ViewGroup) ((ViewGroup) list.getParent()).removeView(list);
        owner = null;
        list = null;
        more = newer = loading = reading = scrolling = false;
        rows.clear();
    }

    @Override public void onCreate(ExtensionHost host) {
        // The same optional snapshot as the iOS build, bundled in this fixture only.
        try (InputStream stream = host.activity().getAssets().open("app/page/opening-rows.json")) {
            if (stream.available() > 128 * 1024) return;
            List<JSONObject> initial = read(new JSONArray(new String(stream.readAllBytes(), StandardCharsets.UTF_8)));
            if (initial.isEmpty() || initial.size() > 24) return;
            rows.addAll(initial);
            create(host.webView());
            ListView pending = list;
            pending.postDelayed(() -> { if (list == pending && owner == null) release(); }, 5000);
        } catch (IOException | JSONException | IllegalArgumentException ignored) {
            // Fall back to the normal mount when no usable opening asset was bundled.
        }
    }

    @Override public void onDestroy(ExtensionHost host) {
        release();
        decoder.shutdownNow();
        photos.evictAll();
    }

    @Override public void call(ExtensionHost host, String function, JSONObject opts, Call call) {
        if ("mount".equals(function)) {
            if (owner != null) { call.reject("transcript already mounted"); return; }
            List<JSONObject> initial = read(opts.optJSONArray("rows"));
            if (list == null) create(host.webView());
            int anchor = initial.size() - rows.size() + list.getFirstVisiblePosition();
            int top = list.getChildCount() > 0 ? list.getChildAt(0).getTop() : 0;
            rows.clear();
            rows.addAll(initial);
            more = opts.optBoolean("more");
            owner = call;
            adapter.notifyDataSetChanged();
            resize(opts);
            if (reading) list.setSelectionFromTop(Math.max(0, anchor), top);
            call.onCancel(() -> { if (owner == call) release(); });
            call.send("ready");
            if (reading) call.send("reading");
            return;
        }
        if (owner == null) { call.reject("transcript not mounted"); return; }
        switch (function) {
            case "resize":
                resize(opts);
                break;
            case "update":
                update(opts);
                break;
            default: call.reject("unknown transcript function"); return;
        }
        call.resolve(null);
    }
}

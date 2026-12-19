package dev.crossbind.extension.nativeui;

import android.animation.ValueAnimator;
import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;
import android.view.ViewTreeObserver;
import android.webkit.WebView;
import android.widget.AbsListView;
import android.widget.BaseAdapter;
import android.widget.FrameLayout;
import android.widget.TextView;

import dev.crossbind.app.Extension.Call;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.Map;
import org.json.JSONArray;
import org.json.JSONObject;

final class InlineLists {
    private final Map<String, Records> lists = new HashMap<>();

    static final class Records extends BaseAdapter implements AbsListView.OnScrollListener {
        final Call stream;
        final PressListView list;
        final ListActions actions;
        final ArrayList<JSONObject> rows = new ArrayList<>();
        int first, revision;
        boolean before, after, loading;
        private int scrollState = SCROLL_STATE_IDLE;
        private int lastStart = -1, lastEnd = -1;
        private ListCell.Prefetch prefetch;

        Records(WebView web, JSONObject opts, Call call) {
            stream = call;
            list = new PressListView(web.getContext(), this);
            list.setContentDescription(opts.optString("label"));
            list.setAdapter(this);
            list.setOnScrollListener(this);
            JSONArray commands = opts.optJSONArray("actions");
            actions = commands == null || commands.length() == 0 ? null : new ListActions(this, commands);
            list.setOnItemClickListener((parent, view, position, id) -> {
                if (position < 0 || position >= rows.size()) return;
                stream.send(new JSONObject(Map.of("kind", "select", "id", rows.get(position).optString("id"),
                    "index", first + position, "revision", revision)));
            });
        }

        @Override public int getCount() { return rows.size(); }
        @Override public JSONObject getItem(int position) { return rows.get(position); }
        @Override public long getItemId(int position) { return first + position; }
        @Override public int getViewTypeCount() { return 2; }
        @Override public int getItemViewType(int position) { return getItem(position).isNull("parts") ? 0 : 1; }

        @Override public View getView(int position, View recycled, ViewGroup parent) {
            if (recycled != null) {
                recycled.animate().cancel();
                recycled.setTranslationY(0);
                recycled.setAlpha(1);
            }
            JSONObject row = getItem(position);
            JSONArray parts = row.optJSONArray("parts");
            if (parts != null) {
                ListCell cell = recycled == null ? new ListCell(parent.getContext()) : (ListCell) recycled;
                cell.bind(parts);
                return cell;
            }
            View view = recycled != null ? recycled : LayoutInflater.from(parent.getContext())
                .inflate(android.R.layout.simple_list_item_2, parent, false);
            TextView title = view.findViewById(android.R.id.text1);
            TextView subtitle = view.findViewById(android.R.id.text2);
            title.setText(row.optString("title"));
            subtitle.setText(row.optString("subtitle"));
            subtitle.setVisibility(subtitle.length() == 0 ? View.GONE : View.VISIBLE);
            return view;
        }

        @Override public void onScrollStateChanged(AbsListView view, int state) {
            scrollState = state;
            if (state != SCROLL_STATE_IDLE) list.clearPreview();
        }

        // A cancelled drag can leave the last reported state at TOUCH_SCROLL.
        // Only a fling needs the next down to stop motion.
        boolean flinging() { return scrollState == SCROLL_STATE_FLING; }

        @Override public void onScroll(AbsListView view, int start, int count, int total) {
            if (count > 0 && total == rows.size() && view.isAttachedToWindow()) preparePictures(start, start + count);
            if (scrollState == SCROLL_STATE_IDLE || loading || count == 0) return;
            if (before && start < 50) request("older");
            else if (after && start + count >= total - 50) request("newer");
        }

        private void cancelPictures() {
            if (prefetch != null) prefetch.cancel();
            prefetch = null;
        }

        private void preparePictures(int start, int end) {
            // Compare global positions. Evicting a page moves local indices by 150.
            if (first + start == lastStart && first + end == lastEnd) return;
            // On first layout, including a jump to the tail, warm the useful edge.
            boolean up = lastStart < 0 ? end >= rows.size()
                : first + start < lastStart || (first + start == lastStart && first + end < lastEnd);
            lastStart = first + start;
            lastEnd = first + end;
            queuePictures(up ? start - 1 : end, up ? -1 : 1, 8);
        }

        // Give the decoder the time between attaching the list and its first
        // layout. The first real viewport takes over onScroll as usual.
        void primePictures(int target) {
            if (list.getVisibility() != View.VISIBLE || rows.isEmpty()) return;
            int height = list.getLayoutParams().height;
            int count = height > 0 ? Math.min(24, (int) Math.ceil(height /
                (ListCell.MIN_HEIGHT_DP * list.getResources().getDisplayMetrics().density))) : 8;
            queuePictures(Math.max(0, Math.min(target, rows.size() - count)), 1, count);
        }

        private void queuePictures(int index, int step, int count) {
            cancelPictures();
            for (int i = 0; i < count && index >= 0 && index < rows.size(); ++i, index += step) {
                JSONArray parts = rows.get(index).optJSONArray("parts");
                if (parts == null) continue;
                for (int j = 0; j < parts.length(); ++j) {
                    JSONObject part = parts.optJSONObject(j);
                    if (!"image".equals(part.optString("type"))) continue;
                    if (prefetch == null) prefetch = new ListCell.Prefetch(list.getResources().getAssets());
                    prefetch.add(part.optString("src"));
                    break;
                }
            }
            if (prefetch != null) prefetch.start();
        }

        void request(String kind) {
            loading = true;
            stream.send(new JSONObject(Map.of("kind", kind, "revision", revision)));
        }

        void place(WebView web, JSONObject opts) {
            float density = web.getResources().getDisplayMetrics().density;
            int width = Math.round((float) opts.optDouble("width") * density);
            int height = Math.round((float) opts.optDouble("height") * density);
            list.setVisibility(width > 0 && height > 0 ? View.VISIBLE : View.GONE);
            FrameLayout.LayoutParams layout = new FrameLayout.LayoutParams(Math.max(0, width), Math.max(0, height));
            FrameLayout.LayoutParams page = (FrameLayout.LayoutParams) web.getLayoutParams();
            layout.leftMargin = page.leftMargin + Math.round((float) opts.optDouble("x") * density);
            layout.topMargin = page.topMargin + Math.round((float) opts.optDouble("y") * density);
            list.setLayoutParams(layout);
        }

        // Capture visible positions by identity before ListView recycles its children.
        void animateChange(JSONObject edit, int version) {
            if (!list.isAttachedToWindow() || !ValueAnimator.areAnimatorsEnabled()) return;
            Map<String, Integer> tops = new HashMap<>();
            for (int i = 0; i < list.getChildCount(); ++i) {
                int index = list.getFirstVisiblePosition() + i;
                if (index >= rows.size()) break;
                View child = list.getChildAt(i);
                tops.put(getItem(index).optString("id"), child.getTop());
                if (first + index == edit.optInt("index") && "remove".equals(edit.optString("type"))) {
                    // A separate view lets ListView immediately reuse the original.
                    View ghost = getView(index, null, list);
                    ghost.measure(View.MeasureSpec.makeMeasureSpec(child.getWidth(), View.MeasureSpec.EXACTLY),
                        View.MeasureSpec.makeMeasureSpec(child.getHeight(), View.MeasureSpec.EXACTLY));
                    ghost.layout(child.getLeft(), child.getTop(), child.getRight(), child.getBottom());
                    list.getOverlay().add(ghost);
                    ghost.animate().alpha(0).setDuration(140).withEndAction(() -> list.getOverlay().remove(ghost));
                }
            }
            list.getViewTreeObserver().addOnPreDrawListener(new ViewTreeObserver.OnPreDrawListener() {
                @Override public boolean onPreDraw() {
                    list.getViewTreeObserver().removeOnPreDrawListener(this);
                    if (revision != version) return true;
                    for (int i = 0; i < list.getChildCount(); ++i) {
                        int index = list.getFirstVisiblePosition() + i;
                        if (index >= rows.size()) break;
                        View child = list.getChildAt(i);
                        Integer top = tops.get(getItem(index).optString("id"));
                        if (top == null) child.setAlpha(0);
                        else if (top != child.getTop()) child.setTranslationY(top - child.getTop());
                        else continue;
                        child.animate().translationY(0).alpha(1).setDuration(200);
                    }
                    return true;
                }
            });
        }

        private static String imageName(JSONArray parts) {
            for (int i = 0; i < parts.length(); ++i) {
                JSONObject part = parts.optJSONObject(i);
                if ("image".equals(part.optString("type"))) return part.optString("src");
            }
            return "";
        }

        boolean apply(JSONObject opts, boolean initial) {
            list.clearPreview();
            JSONArray batch = opts.optJSONArray("rows");
            if (!initial && "rows".equals(opts.optString("action"))) {
                if (opts.optInt("revision") != revision) return false;
                ArrayList<JSONObject> changed = new ArrayList<>(batch.length());
                boolean imagesChanged = false;
                for (int i = 0; i < batch.length(); ++i) {
                    JSONObject patch = batch.optJSONObject(i);
                    int index = patch.optInt("index") - first;
                    if (index < 0 || index >= rows.size()) return false;
                    JSONObject old = getItem(index);
                    JSONArray parts = patch.optJSONArray("parts");
                    if (!old.optString("id").equals(patch.optString("id"))
                            || (old.optJSONArray("parts") == null) != (parts == null)) return false;
                    if (parts != null) {
                        if (!imageName(parts).equals(imageName(old.optJSONArray("parts")))) imagesChanged = true;
                        changed.add(new JSONObject(Map.of("id", old.optString("id"), "parts", parts)));
                    } else {
                        changed.add(new JSONObject(Map.of("id", old.optString("id"),
                            "title", patch.isNull("title") ? old.optString("title") : patch.optString("title"),
                            "subtitle", patch.isNull("subtitle") ? old.optString("subtitle") : patch.optString("subtitle"))));
                    }
                }
                if (imagesChanged) cancelPictures();
                for (int i = 0; i < batch.length(); ++i) {
                    int index = batch.optJSONObject(i).optInt("index") - first;
                    rows.set(index, changed.get(i));
                    View child = list.getChildAt(index - list.getFirstVisiblePosition());
                    if (child != null) getView(index, child, list);
                }
                return true;
            }
            if (!initial && "row".equals(opts.optString("action"))) {
                int index = opts.optInt("index") - first;
                JSONObject row = batch.optJSONObject(0);
                if (opts.optInt("revision") != revision || index < 0 || index >= rows.size()
                        || !row.optString("id").equals(getItem(index).optString("id"))) return false;
                int type = getItemViewType(index);
                rows.set(index, row);
                cancelPictures();
                View child = list.getChildAt(index - list.getFirstVisiblePosition());
                if (child != null) {
                    if (type == getItemViewType(index)) getView(index, child, list);
                    else notifyDataSetChanged();
                }
                return true;
            }
            boolean replace = initial || opts.optBoolean("replace");
            boolean older = opts.optBoolean("older");
            int trim = replace ? rows.size() : opts.optInt("trim");
            int target = opts.optInt("target");
            if (trim > rows.size() || rows.size() - trim + batch.length() > 450) return false;
            cancelPictures();
            if (replace) lastStart = lastEnd = -1;
            int anchor = list.getFirstVisiblePosition() + (older ? batch.length() : -trim);
            int offset = list.getChildCount() == 0 ? 0 : list.getChildAt(0).getTop();
            if (actions != null) actions.reset();
            JSONObject edit = opts.optJSONObject("edit");
            if (edit != null) {
                int visible = first + list.getFirstVisiblePosition();
                if (edit.optInt("index") < visible) visible += "insert".equals(edit.optString("type")) ? 1 : -1;
                anchor = visible - opts.optInt("first");
                animateChange(edit, opts.optInt("revision"));
            }
            if (older) rows.subList(rows.size() - trim, rows.size()).clear();
            else rows.subList(0, trim).clear();
            int start = older ? 0 : rows.size();
            for (int i = 0; i < batch.length(); i++) rows.add(start + i, batch.optJSONObject(i));
            before = opts.optBoolean("more");
            after = opts.optBoolean("newer");
            first = opts.optInt("first");
            revision = opts.optInt("revision");
            loading = true;
            notifyDataSetChanged();
            boolean jump = replace && edit == null;
            if (!rows.isEmpty()) list.setSelectionFromTop(jump ? target : Math.max(0, Math.min(rows.size() - 1, anchor)), jump ? 0 : offset);
            list.postOnAnimation(() -> loading = false);
            return true;
        }
    }

    void handle(WebView web, String method, JSONObject opts, Call call, NativeScreen screen) {
        String id = opts.optString("id");
        Records records = lists.get(id);
        if ("mount".equals(method)) {
            if (records != null) { call.reject("native-ui: duplicate list"); return; }
            Records created = new Records(web, opts, call);
            created.apply(opts, true);
            if (screen != null) {
                if (!screen.attach(created.list, true)) { call.reject("native-ui: occupied list"); return; }
            } else {
                created.place(web, opts);
                ((FrameLayout) web.getParent()).addView(created.list);
            }
            created.primePictures(opts.optInt("target"));
            lists.put(id, created);
            call.onCancel(() -> {
                if (!lists.remove(id, created)) return;
                if (created.actions != null) created.actions.reset();
                created.cancelPictures();
                created.list.setOnScrollListener(null);
                if (created.list.getParent() instanceof ViewGroup) ((ViewGroup) created.list.getParent()).removeView(created.list);
            });
            call.send("ready");
            return;
        }
        if (records == null || records.list.getParent() != (screen == null ? web.getParent() : screen)) {
            call.reject("native-ui: missing list"); return;
        }
        if ("resize".equals(method)) records.place(web, opts);
        else if (!records.apply(opts, false)) { call.reject("native-ui: invalid list range"); return; }
        call.resolve(null);
    }
}

package dev.crossbind.extension.nativeui;

import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;
import android.widget.BaseAdapter;
import android.widget.TextView;

import java.util.Locale;
import org.json.JSONArray;
import org.json.JSONObject;

/** The rows of a sheet or a list, of one line or two, and those its filter leaves. */
final class ChoiceRows extends BaseAdapter {
    private final JSONArray items;
    private final int[] indices;
    private int count;

    ChoiceRows(JSONArray items) {
        this.items = items;
        indices = new int[items.length()];
        filter("");
    }

    void filter(String query) {
        String needle = query.toLowerCase(Locale.getDefault());
        count = 0;
        for (int i = 0; i < indices.length; i++) {
            JSONObject item = items.optJSONObject(i);
            String lines = item.optString("title") + '\n' + item.optString("subtitle");
            if (needle.isEmpty() || lines.toLowerCase(Locale.getDefault()).contains(needle)) indices[count++] = i;
        }
        notifyDataSetChanged();
    }

    @Override public int getCount() { return count; }
    @Override public JSONObject getItem(int position) { return items.optJSONObject(indices[position]); }
    @Override public long getItemId(int position) { return indices[position]; }
    @Override public int getViewTypeCount() { return 2; }
    @Override public int getItemViewType(int position) { return getItem(position).isNull("subtitle") ? 0 : 1; }

    @Override public View getView(int position, View recycled, ViewGroup parent) {
        JSONObject item = getItem(position);
        boolean two = !item.isNull("subtitle");
        View row = recycled != null ? recycled : LayoutInflater.from(parent.getContext())
            .inflate(two ? android.R.layout.simple_list_item_2 : android.R.layout.simple_list_item_1, parent, false);
        // Android's own layout leaves no room under a second line that wraps.
        if (two) row.setPadding(row.getPaddingLeft(), 0, row.getPaddingRight(),
            Math.round(8 * parent.getResources().getDisplayMetrics().density));
        TextView title = row.findViewById(android.R.id.text1);
        title.setText(item.optString("title"));
        if (two) {
            TextView subtitle = row.findViewById(android.R.id.text2);
            subtitle.setText(item.optString("subtitle"));
        }
        return row;
    }
}

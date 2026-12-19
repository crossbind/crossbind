package dev.crossbind.extension.nativeui;

import android.view.Gravity;
import android.view.MotionEvent;
import android.view.View;
import android.view.ViewConfiguration;
import android.widget.ListView;
import android.widget.PopupMenu;

import java.util.Map;
import org.json.JSONArray;
import org.json.JSONObject;

// A trailing swipe or a long press opens the same native menu. Releasing
// the swipe never executes an action without an explicit menu selection.
final class ListActions implements View.OnTouchListener {
    private final InlineLists.Records records;
    private final ListView list;
    private final JSONArray commands;
    private final int slop;
    private PopupMenu menu;
    private int position = ListView.INVALID_POSITION;
    private float startX, startY;
    private boolean dragging;

    ListActions(InlineLists.Records records, JSONArray commands) {
        this.records = records;
        this.list = records.list;
        this.commands = commands;
        slop = ViewConfiguration.get(list.getContext()).getScaledTouchSlop();
        list.setOnItemLongClickListener((parent, row, index, id) -> {
            position = ListView.INVALID_POSITION;
            return show(row, index);
        });
        list.setOnTouchListener(this);
    }

    private boolean show(View row, int index) {
        if (row == null || index < 0 || index >= records.getCount()) return false;
        JSONObject item = records.getItem(index);
        int version = records.revision;
        PopupMenu popup = new PopupMenu(list.getContext(), row, Gravity.END);
        for (int i = 0; i < commands.length(); ++i)
            popup.getMenu().add(0, i, i, commands.optJSONObject(i).optString("title"));
        popup.setOnMenuItemClickListener(choice -> {
            if (menu != popup || records.revision != version || !list.isAttachedToWindow()) return false;
            JSONObject action = commands.optJSONObject(choice.getItemId());
            records.stream.send(new JSONObject(Map.of("kind", "action", "action", action.optString("id"),
                "id", item.optString("id"), "index", records.first + index, "revision", version)));
            return true;
        });
        popup.setOnDismissListener(closed -> { if (menu == closed) menu = null; });
        menu = popup;
        popup.show();
        return true;
    }

    void reset() {
        if (menu != null) menu.dismiss();
        if (dragging) {
            View row = list.getChildAt(position - list.getFirstVisiblePosition());
            if (row != null) row.setTranslationX(0);
        }
        dragging = false;
        position = ListView.INVALID_POSITION;
    }

    @Override public boolean onTouch(View view, MotionEvent event) {
        int action = event.getActionMasked();
        if (action == MotionEvent.ACTION_DOWN) {
            startX = event.getX();
            startY = event.getY();
            position = records.flinging() ? ListView.INVALID_POSITION : list.pointToPosition((int) startX, (int) startY);
            return false;
        }
        if (position == ListView.INVALID_POSITION) return false;
        View row = list.getChildAt(position - list.getFirstVisiblePosition());
        if (row == null || event.getPointerCount() != 1 || action == MotionEvent.ACTION_CANCEL) {
            boolean consumed = dragging;
            reset();
            return consumed;
        }
        int sign = list.getLayoutDirection() == View.LAYOUT_DIRECTION_RTL ? 1 : -1;
        float distance = sign * (event.getX() - startX);
        if (!dragging && action == MotionEvent.ACTION_MOVE) {
            float vertical = Math.abs(event.getY() - startY);
            if (vertical > slop || distance < -slop) {
                position = ListView.INVALID_POSITION;
                return false;
            }
            if (distance <= slop) return false;
            MotionEvent cancel = MotionEvent.obtain(event);
            cancel.setAction(MotionEvent.ACTION_CANCEL);
            list.onTouchEvent(cancel);
            cancel.recycle();
            dragging = true;
        }
        if (!dragging) return false;
        if (action == MotionEvent.ACTION_UP) {
            int index = position;
            reset();
            if (distance >= Math.max(3 * slop, row.getWidth() * 0.18f)) show(row, index);
        } else {
            row.setTranslationX(sign * Math.min(Math.max(0, distance), row.getWidth() * 0.25f));
        }
        return true;
    }
}

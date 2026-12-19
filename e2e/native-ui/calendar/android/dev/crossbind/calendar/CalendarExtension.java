package dev.crossbind.calendar;

import android.app.DatePickerDialog;
import dev.crossbind.app.Extension;
import dev.crossbind.app.ExtensionHost;
import java.util.Calendar;
import java.util.Locale;
import org.json.JSONObject;

public final class CalendarExtension implements Extension {
    @Override public void call(ExtensionHost host, String name, JSONObject options, Call call) {
        Calendar now = Calendar.getInstance();
        DatePickerDialog picker = new DatePickerDialog(host.activity(),
            (view, year, month, day) -> call.resolve(String.format(Locale.ROOT, "%04d-%02d-%02d", year, month + 1, day)),
            now.get(Calendar.YEAR), now.get(Calendar.MONTH), now.get(Calendar.DAY_OF_MONTH));
        picker.setOnDismissListener(dialog -> call.resolve(null));
        picker.show();
        call.onCancel(picker::dismiss);
    }
}

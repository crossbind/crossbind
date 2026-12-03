package dev.crossbind.extension.pagedialogs;

import android.app.Activity;
import android.app.AlertDialog;
import android.widget.EditText;

import org.json.JSONObject;

import dev.crossbind.app.Extension;
import dev.crossbind.app.ExtensionHost;

// The host's page-dialogs on Android: the page's alert(), confirm() and prompt() as the system's dialog in the activity,
// titled with its page's label, the app's name for the app's own pages. A dialog its user dismisses answers as cancelled,
// and one whose page goes first closes, as does one whose activity ends.
public final class PageDialogsExtension implements Extension {
    private AlertDialog shown;

    @Override
    public void call(ExtensionHost host, String function, JSONObject options, Call call) {
        call.reject("crossbind: page-dialogs has no function " + function);
    }

    @Override
    public void onPageDialog(ExtensionHost host, PageDialog dialog) {
        Activity activity = host.activity();
        if (activity.isFinishing() || activity.isDestroyed()) {
            dialog.useDefault();
            return;
        }
        EditText field = dialog.kind() == PageDialog.Kind.PROMPT ? new EditText(activity) : null;
        if (field != null) {
            field.setText(dialog.defaultText());
            field.setSingleLine(true);
            field.selectAll();
        }
        AlertDialog.Builder builder = new AlertDialog.Builder(activity)
                .setTitle(dialog.label())
                .setMessage(dialog.message())
                .setPositiveButton(android.R.string.ok, (shown, which) -> dialog.accept(field == null ? "" : field.getText().toString()))
                .setOnCancelListener((shown) -> dialog.cancel());
        if (field != null) builder.setView(field);
        if (dialog.kind() != PageDialog.Kind.ALERT) builder.setNegativeButton(android.R.string.cancel, (shown, which) -> dialog.cancel());
        AlertDialog up = builder.show();
        shown = up;
        up.setOnDismissListener((gone) -> {
            if (shown == up) shown = null;
        });
        dialog.onCancel(up::dismiss);
    }

    @Override
    public void onDestroy(ExtensionHost host) {
        if (shown != null) shown.dismiss();
    }
}

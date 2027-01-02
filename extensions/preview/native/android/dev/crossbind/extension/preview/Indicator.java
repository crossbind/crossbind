package dev.crossbind.extension.preview;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.DialogInterface;
import android.graphics.Color;
import android.graphics.Insets;
import android.graphics.drawable.GradientDrawable;
import android.net.Uri;
import android.util.TypedValue;
import android.view.Gravity;
import android.view.MotionEvent;
import android.view.ViewGroup;
import android.view.Window;
import android.view.WindowInsets;
import android.webkit.WebBackForwardList;
import android.webkit.WebView;
import android.widget.FrameLayout;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.TextView;

import dev.crossbind.app.BackHolder;
import dev.crossbind.app.Extension.Call;
import dev.crossbind.app.ExtensionHost;

import java.util.ArrayDeque;
import java.util.Map;

// What shows that a preview is one on Android: a pill above the WebView, inside the system bars, which opens the
// preview's menu; and Back, which takes the keyboard down while it shows, once until its user touches the page, else
// goes back within the project's own history and at its first entry closes the preview. What its user asks for, Reload,
// Close preview or the clearing its question's Clear asks for, answers the native code's call it holds; Permissions
// changes the answers Consents keeps. On the UI thread.
final class Indicator {
    private static final int PILL_DP = 28;
    private static final int MARK_DP = 16;
    private static final int MARGIN_DP = 8;

    private final Consents consents;
    private ExtensionHost host;
    private LinearLayout pill;
    private AlertDialog menu;
    private AlertDialog permissions;
    private AlertDialog clearQuestion;
    // Whether the WebView shows the clearing's page, which Back leaves to it.
    private boolean isClearing;
    private BackHolder back;
    // Whether the last Back took the keyboard down and no touch or key of its user's came to the page since: the next
    // Back is then the preview's own, so that a page that brings its keyboard back holds no Back by it.
    private boolean isKeyboardTaken;
    private final BackRun backs = new BackRun();
    // BackHolder's count as its user last acted.
    private int keys;
    // The page's WebView, whose touches the preview hears while it shows.
    private WebView touched;
    private Activity shownOn;
    // The host whose WebView shows the page on its own background while the pill shows, as a browser's does.
    private ExtensionHost shownBy;
    private String project = "";
    private String line = "";
    private String origin = "";
    // The native code's call for what its user asks next, and what was asked while it held none.
    private Call waiting;
    private final ArrayDeque<String> asked = new ArrayDeque<>();

    Indicator(Consents consents) {
        this.consents = consents;
    }

    void mark(ExtensionHost host, String project, String line, String origin) {
        this.host = host;
        this.project = project;
        this.line = line;
        this.origin = origin;
        Activity activity = host.activity();
        if (pill != null && shownOn != activity) unmark();
        if (pill == null) show(host, activity);
        pill.setContentDescription(project + " – crossbind Lab");
    }

    // Permissions closes with it, and reloads no page.
    void unmark() {
        ended();
        isClearing = false;
        dropMenus();
        if (back != null) back.release();
        back = null;
        if (touched != null) touched.setOnTouchListener(null);
        touched = null;
        userActed();
        if (pill != null && pill.getParent() instanceof ViewGroup parent) parent.removeView(pill);
        pill = null;
        shownOn = null;
        if (shownBy != null) shownBy.setOwnBackground(false);
        shownBy = null;
    }

    // The end of the activity they show over: the menu, Permissions and the clearing's question go with it, none answered,
    // and the preview's end does the rest.
    void dropDialogs() {
        ended();
        dropMenus();
    }

    private void dropMenus() {
        if (menu != null) menu.dismiss();
        menu = null;
        if (permissions != null) {
            permissions.setOnDismissListener(null);
            permissions.dismiss();
        }
        permissions = null;
    }

    // Whether the WebView shows a page of the preview's origin: the page its history holds as current, which a load the
    // host began at the preview's end replaces only once it commits, where getUrl() names the coming one at once.
    boolean showsPreview(ExtensionHost host) {
        WebView view = host.webView();
        WebBackForwardList history = view == null ? null : view.copyBackForwardList();
        return history != null && history.getCurrentItem() != null && isPreviews(history.getCurrentItem().getUrl());
    }

    void reload(ExtensionHost host) {
        WebView view = host.webView();
        if (view != null) view.reload();
    }

    // The preview's end closes Clear this project's data…'s question, and nothing is cleared.
    void ended() {
        AlertDialog shown = clearQuestion;
        clearQuestion = null;
        if (shown != null) shown.dismiss();
    }

    // The clearing's page, where the preview's mark is up until the app's page comes, with Back held.
    void load(ExtensionHost host, String url) {
        if (pill != null) isClearing = true;
        WebView view = host.webView();
        if (view != null) view.loadUrl(url);
    }

    void next(Call call) {
        if (asked.isEmpty()) waiting = call;
        else call.resolve(asked.poll());
    }

    private void ask(String action) {
        Call call = waiting;
        waiting = null;
        if (call != null) call.resolve(action);
        else asked.add(action);
    }

    // The app's mark and "Preview" in its language, 28 dp high at the top trailing corner, clear of the system bars and the cutout.
    private void show(ExtensionHost host, Activity activity) {
        pill = new LinearLayout(activity);
        pill.setOrientation(LinearLayout.HORIZONTAL);
        pill.setGravity(Gravity.CENTER_VERTICAL);
        pill.setPaddingRelative(dp(activity, 10), 0, dp(activity, 12), 0);
        GradientDrawable shape = new GradientDrawable();
        shape.setColor(Color.argb(230, 32, 33, 36));
        shape.setCornerRadius(dp(activity, PILL_DP / 2));
        pill.setBackground(shape);
        ImageView mark = new ImageView(activity);
        mark.setImageDrawable(activity.getApplicationInfo().loadIcon(activity.getPackageManager()));
        pill.addView(mark, new LinearLayout.LayoutParams(dp(activity, MARK_DP), dp(activity, MARK_DP)));
        TextView text = new TextView(activity);
        text.setText(Words.said("Preview"));
        text.setTextColor(Color.WHITE);
        text.setTextSize(TypedValue.COMPLEX_UNIT_SP, 13);
        text.setPaddingRelative(dp(activity, 6), 0, 0, 0);
        pill.addView(text);
        pill.setOnClickListener((view) -> openMenu(activity));
        FrameLayout.LayoutParams place = new FrameLayout.LayoutParams(ViewGroup.LayoutParams.WRAP_CONTENT, dp(activity, PILL_DP), Gravity.TOP | Gravity.END);
        pill.setOnApplyWindowInsetsListener((view, insets) -> {
            Insets bars = insets.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout());
            place.topMargin = bars.top + dp(activity, MARGIN_DP / 2);
            place.leftMargin = bars.left + dp(activity, MARGIN_DP);
            place.rightMargin = bars.right + dp(activity, MARGIN_DP);
            view.setLayoutParams(place);
            return insets;
        });
        activity.addContentView(pill, place);
        pill.requestApplyInsets();
        shownOn = activity;
        shownBy = host;
        host.setOwnBackground(true);
        Window window = activity.getWindow();
        back = BackHolder.hold(activity, BackHolder.PRIORITY_OVERLAY, () -> goBack(host, window));
        // A touch counts where it ends on the page: one the system cancels, as the Back gesture's at the screen's edge, is
        // none. The page keeps every touch.
        touched = host.webView();
        if (touched != null) {
            touched.setOnTouchListener((view, event) -> {
                if (event.getActionMasked() == MotionEvent.ACTION_UP) userActed();
                return false;
            });
        }
    }

    // The project's name over its line, which does nothing, then Reload, Permissions…, Clear this project's data… and
    // Close preview.
    private void openMenu(Activity activity) {
        if (menu != null && menu.isShowing()) return;
        LinearLayout title = new LinearLayout(activity);
        title.setOrientation(LinearLayout.VERTICAL);
        title.setPadding(dp(activity, 24), dp(activity, 20), dp(activity, 24), dp(activity, 4));
        TextView name = new TextView(activity);
        name.setText(project);
        name.setTextSize(TypedValue.COMPLEX_UNIT_SP, 18);
        TextView below = new TextView(activity);
        below.setText(line);
        below.setTextSize(TypedValue.COMPLEX_UNIT_SP, 14);
        title.addView(name);
        title.addView(below);
        menu = new AlertDialog.Builder(activity)
                .setCustomTitle(title)
                .setItems(new CharSequence[] {Words.said("Reload"), Words.said("Permissions…"), Words.said("Clear this project's data…"), Words.said("Close preview")}, (dialog, which) -> {
                    if (which == 1) openPermissions(activity);
                    else if (which == 2) askToClear(activity);
                    else ask(which == 0 ? "reload" : "close");
                })
                .setNegativeButton(Words.said("Cancel"), null)
                .create();
        menu.show();
    }

    // Permissions: the project's name, then a check box for each kind its user answered, on where Allow is kept, whose
    // change is kept at once; or that nothing was asked yet. The page reloads once the dialog closes, where one changed.
    private void openPermissions(Activity activity) {
        Map<String, Boolean> answers = consents.answers(host);
        String[] kinds = answers.keySet().toArray(new String[0]);
        CharSequence[] words = new CharSequence[kinds.length];
        boolean[] states = new boolean[kinds.length];
        for (int at = 0; at < kinds.length; at += 1) {
            words[at] = Consents.controlWordOf(kinds[at]);
            states[at] = answers.get(kinds[at]);
        }
        boolean[] isChanged = {false};
        AlertDialog.Builder builder = new AlertDialog.Builder(activity).setTitle(project).setPositiveButton(Words.said("Done"), null);
        if (kinds.length == 0) {
            builder.setMessage(Words.said("Nothing asked yet."));
        } else {
            builder.setMultiChoiceItems(words, states, (dialog, which, isChecked) -> {
                if (consents.change(host, origin, kinds[which], isChecked)) isChanged[0] = true;
                else ((AlertDialog) dialog).getListView().setItemChecked(which, !isChecked);
            });
        }
        permissions = builder.create();
        permissions.setOnDismissListener((dialog) -> {
            permissions = null;
            if (isChanged[0]) ask("reload");
        });
        permissions.show();
    }

    // Clear this project's data…'s question, of the preview it was asked for, in its message, which wraps whole: Cancel
    // its first focus, and Back, Escape and a touch outside Cancel's; Clear asks for that preview's clearing.
    private void askToClear(Activity activity) {
        if (clearQuestion != null && clearQuestion.isShowing()) return;
        String asked = origin;
        AlertDialog[] shown = new AlertDialog[1];
        shown[0] = new AlertDialog.Builder(activity)
                .setMessage(Words.said("Remove what “{project}” keeps on this device: its storage and its permissions?", Map.of("project", project)) + "\n\n" + Words.said("Its sources are untouched."))
                .setNegativeButton(Words.said("Cancel"), null)
                .setPositiveButton(Words.said("Clear"), (dialog, button) -> {
                    if (shown[0] == clearQuestion) ask("clear " + asked);
                })
                .setCancelable(true)
                .create();
        shown[0].setCanceledOnTouchOutside(true);
        shown[0].setOnShowListener((dialog) -> shown[0].getButton(DialogInterface.BUTTON_NEGATIVE).requestFocus());
        shown[0].setOnDismissListener((dialog) -> {
            if (clearQuestion == shown[0]) clearQuestion = null;
        });
        clearQuestion = shown[0];
        shown[0].show();
    }

    private void userActed() {
        isKeyboardTaken = false;
        keys = BackHolder.keys();
        backs.end();
    }

    // The WebView's own goBack(), as a built app's Back is, where the history entry before this one is the project's: it
    // skips each entry a page made without its user's activation, as far as an older page of the project's or the app's,
    // whose page ends the preview. Else, and where the page held the Backs before this one, the preview closes; and while
    // the clearing's page shows, nothing. While the keyboard shows in the window, Back takes it down and does nothing
    // else, unless the Back before it did and no touch or key came to the page since.
    private void goBack(ExtensionHost host, Window window) {
        if (isClearing) return;
        if (keys != BackHolder.keys()) userActed();
        WindowInsets insets = window.getDecorView().getRootWindowInsets();
        if (!isKeyboardTaken && insets != null && insets.isVisible(WindowInsets.Type.ime())) {
            window.getInsetsController().hide(WindowInsets.Type.ime());
            isKeyboardTaken = true;
            return;
        }
        isKeyboardTaken = false;
        WebView view = host.webView();
        WebBackForwardList history = view == null ? null : view.copyBackForwardList();
        int current = history == null ? -1 : history.getCurrentIndex();
        if (current > 0 && view.canGoBack() && isPreviews(history.getItemAtIndex(current - 1).getUrl()) && !backs.isHeld(current)) view.goBack();
        else ask("close");
    }

    // Whether a page's URL is of the preview's origin; a blob: URL is of the origin inside it.
    private boolean isPreviews(String url) {
        if (url == null || origin.isEmpty()) return false;
        Uri page = Uri.parse(url.startsWith("blob:") ? url.substring(5) : url);
        Uri served = Uri.parse(origin);
        return String.valueOf(page.getScheme()).equals(served.getScheme()) && String.valueOf(page.getHost()).equals(served.getHost())
                && page.getPort() == served.getPort();
    }

    private static int dp(Activity activity, int value) {
        return Math.round(TypedValue.applyDimension(TypedValue.COMPLEX_UNIT_DIP, value, activity.getResources().getDisplayMetrics()));
    }
}

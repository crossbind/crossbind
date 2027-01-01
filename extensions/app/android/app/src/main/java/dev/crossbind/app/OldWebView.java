package dev.crossbind.app;

import android.app.Activity;
import android.content.Intent;
import android.content.pm.PackageInfo;
import android.net.Uri;
import android.util.Log;
import android.util.TypedValue;
import android.view.Gravity;
import android.widget.Button;
import android.widget.LinearLayout;
import android.widget.TextView;

import androidx.webkit.WebViewCompat;

// What the app shows in place of its page on a WebView it cannot run in.
final class OldWebView {
    private static final int MARGIN_DP = 48;
    private static final int GAP_DP = 24;
    private static final int TEXT_SP = 18;

    static void show(Activity activity) {
        PackageInfo installed = WebViewCompat.getCurrentWebViewPackage(activity);
        String text = "This app needs Android System WebView 116 or newer. This device has "
                + (installed == null ? "none" : installed.versionName) + ".";
        Log.e("Crossbind", text);

        float density = activity.getResources().getDisplayMetrics().density;
        int margin = Math.round(MARGIN_DP * density);
        LinearLayout screen = new LinearLayout(activity);
        screen.setOrientation(LinearLayout.VERTICAL);
        screen.setGravity(Gravity.CENTER);
        screen.setPadding(margin, margin, margin, margin);
        TextView message = new TextView(activity);
        message.setText(text);
        message.setGravity(Gravity.CENTER);
        message.setTextSize(TypedValue.COMPLEX_UNIT_SP, TEXT_SP);
        screen.addView(message);
        activity.setContentView(screen);

        String engine = installed == null ? "com.google.android.webview" : installed.packageName;
        Intent update = new Intent(Intent.ACTION_VIEW, Uri.parse("market://details?id=" + engine)).setPackage("com.android.vending");
        if (update.resolveActivity(activity.getPackageManager()) == null) return;
        Button button = new Button(activity);
        button.setText("Update");
        button.setOnClickListener(view -> activity.startActivity(update));
        LinearLayout.LayoutParams place = new LinearLayout.LayoutParams(LinearLayout.LayoutParams.WRAP_CONTENT, LinearLayout.LayoutParams.WRAP_CONTENT);
        place.topMargin = Math.round(GAP_DP * density);
        screen.addView(button, place);
        button.requestFocus();
    }

    private OldWebView() {}
}

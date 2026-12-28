package dev.crossbind.tv;

import android.app.Activity;
import android.content.Context;
import android.os.Build;
import android.os.Bundle;
import android.view.KeyEvent;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.TextView;
import android.window.OnBackInvokedDispatcher;
import androidx.webkit.WebMessageCompat;
import androidx.webkit.WebViewAssetLoader;
import androidx.webkit.WebViewCompat;
import androidx.webkit.WebViewFeature;
import java.util.Set;

public final class MainActivity extends Activity {
    private static final String ORIGIN = "https://appassets.androidplatform.net";
    private WebView page;

    @Override protected void onCreate(Bundle state) {
        super.onCreate(state);
        page = openPage(this);
        if (page == null) {
            TextView error = new TextView(this);
            error.setText("This example needs Android System WebView 116 or newer with ArrayBuffer messaging.");
            setContentView(error);
            return;
        }
        if (Build.VERSION.SDK_INT >= 33) {
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::back);
        }
        setContentView(page);
    }

    static WebView openPage(Context context) {
        if (!WebViewFeature.isFeatureSupported(WebViewFeature.WEB_MESSAGE_ARRAY_BUFFER)
                || !WebViewFeature.isFeatureSupported(WebViewFeature.WEB_MESSAGE_LISTENER)) return null;
        WebViewAssetLoader files = new WebViewAssetLoader.Builder()
            .addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(context)).build();
        WebView page = new WebView(context);
        page.getSettings().setAllowFileAccess(false);
        page.getSettings().setAllowContentAccess(false);
        page.getSettings().setJavaScriptEnabled(true);
        page.setWebViewClient(new WebViewClient() {
            @Override public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                return files.shouldInterceptRequest(request.getUrl());
            }
            @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                return true;
            }
        });
        WebViewCompat.addWebMessageListener(page, "screenings", Set.of(ORIGIN), (view, message, origin, top, reply) -> {
            if (top) reply.postMessage(Screenings.reply(
                message.getType() == WebMessageCompat.TYPE_ARRAY_BUFFER ? message.getArrayBuffer() : null));
        });
        page.loadUrl(ORIGIN + "/assets/index.html");
        return page;
    }

    @Override public boolean dispatchKeyEvent(KeyEvent event) {
        // Leave system Back to the predictive/legacy callbacks below.
        int code = event.getKeyCode();
        boolean firstDown = event.getAction() == KeyEvent.ACTION_DOWN && event.getRepeatCount() == 0;
        if (page != null && code != KeyEvent.KEYCODE_BACK && navigate(page, code, firstDown, this::finish)) return true;
        return super.dispatchKeyEvent(event);
    }

    static boolean navigate(WebView page, int code, boolean firstDown, Runnable exit) {
        String key;
        switch (code) {
            case KeyEvent.KEYCODE_DPAD_UP: key = "ArrowUp"; break;
            case KeyEvent.KEYCODE_DPAD_DOWN: key = "ArrowDown"; break;
            case KeyEvent.KEYCODE_DPAD_LEFT: key = "ArrowLeft"; break;
            case KeyEvent.KEYCODE_DPAD_RIGHT: key = "ArrowRight"; break;
            case KeyEvent.KEYCODE_DPAD_CENTER:
            case KeyEvent.KEYCODE_ENTER: key = "Enter"; break;
            case KeyEvent.KEYCODE_BACK: key = "Back"; break;
            default: return false;
        }
        if (!firstDown) return true;
        // The shared TV page cancels Back only when a detail view is open.
        page.evaluateJavascript("document.dispatchEvent(new KeyboardEvent('keydown',{cancelable:true,key:'" + key + "'}))",
            result -> { if (key.equals("Back") && !"false".equals(result)) exit.run(); });
        return true;
    }

    private void back() {
        if (page == null) finish();
        else navigate(page, KeyEvent.KEYCODE_BACK, true, this::finish);
    }

    @Override public void onBackPressed() { back(); }

    @Override protected void onPause() {
        if (page != null) page.onPause();
        super.onPause();
    }

    @Override protected void onResume() {
        super.onResume();
        if (page != null) page.onResume();
    }

    @Override protected void onDestroy() {
        if (page != null) {
            setContentView(new TextView(this));
            page.destroy();
            page = null;
        }
        super.onDestroy();
    }
}

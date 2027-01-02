package dev.crossbind.app;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.content.pm.ApplicationInfo;
import android.content.pm.PackageManager;
import android.content.pm.ProviderInfo;
import android.content.res.Configuration;
import android.database.Cursor;
import android.graphics.Bitmap;
import android.graphics.Color;
import android.graphics.Insets;
import android.graphics.drawable.ColorDrawable;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.HandlerThread;
import android.os.Looper;
import android.os.SystemClock;
import android.provider.OpenableColumns;
import android.util.Log;
import android.view.KeyEvent;
import android.view.ViewGroup;
import android.view.Window;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.ConsoleMessage;
import android.webkit.GeolocationPermissions;
import android.webkit.HttpAuthHandler;
import android.webkit.JsPromptResult;
import android.webkit.JsResult;
import android.webkit.MimeTypeMap;
import android.webkit.PermissionRequest;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.URLUtil;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebHistoryItem;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;

import androidx.webkit.WebMessageCompat;
import androidx.webkit.WebMessagePortCompat;
import androidx.webkit.WebViewCompat;
import androidx.webkit.WebViewFeature;

import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileNotFoundException;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.ByteBuffer;
import java.nio.ByteOrder;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.StandardCopyOption;
import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.HashSet;
import java.util.Iterator;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ExecutionException;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.TimeoutException;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.function.BiFunction;
import java.util.function.Consumer;
import java.util.function.Predicate;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.stream.Collectors;

import org.json.JSONException;
import org.json.JSONObject;

// An app's one activity: its page in a WebView, its module in Hermes behind JNI (libcrossbind_app.so). The page comes
// from an https origin the activity serves from the app's files, or in a debug app from a dev server; calls and their
// bytes travel over a message port that the page's top frame alone gets.
public class CrossbindActivity extends Activity implements ExtensionHost {
    static {
        System.loadLibrary("crossbind_app");
    }

    private static final String TAG = "Crossbind";
    private static final String HOST = "appassets.androidplatform.net";
    private static final String APP_ORIGIN = "https://" + HOST;
    // The object a page of the app's origins asks for its port with.
    private static final String READY = "__crossbind_ready";
    // The object the page hands a download's name and bytes to, and the function the host asks for them with.
    private static final String DOWNLOAD = "__crossbind_download";
    private static final String TAKE_DOWNLOAD = "__crossbind_take_download";
    // How long a download link waits for WebView to start its download.
    private static final int LINK_KEPT_MS = 60000;
    // In the top frame. WebView hands no one a download link's name, and the page may revoke a blob: URL at once, or
    // keep its CSP from fetching blob: and data: URLs. So the page keeps the Blob behind each blob: URL it makes, and a
    // link's name as it is followed, a link outside the document by its click() or dispatchEvent(), which no window
    // hears. The host asks for both by a download's id once WebView starts the download, and gets them framed, through
    // the object of this name, its origin's.
    private static String downloadScript(String object) {
        return "if (window.top === window) {"
                + " const blobs = new Map();"
                + " const createObjectURL = URL.createObjectURL;"
                + " const revokeObjectURL = URL.revokeObjectURL;"
                + " URL.createObjectURL = (object) => {"
                + "  const url = createObjectURL.call(URL, object);"
                + "  if (object instanceof Blob) blobs.set(url, object);"
                + "  return url;"
                + " };"
                + " URL.revokeObjectURL = (url) => {"
                + "  blobs.delete(url);"
                + "  revokeObjectURL.call(URL, url);"
                + " };"
                + " const kept = new Map();"
                + " const keep = (link) => {"
                + "  if (!(link instanceof HTMLAnchorElement) || !link.hasAttribute('download')) return;"
                + "  const href = link.href;"
                + "  const entry = { name: link.download, blob: blobs.get(href) };"
                + "  kept.set(href, entry);"
                + "  setTimeout(() => { if (kept.get(href) === entry) kept.delete(href); }, " + LINK_KEPT_MS + ");"
                + " };"
                + " addEventListener('click', (event) => keep(event.target.closest?.('a')), true);"
                + " const click = HTMLElement.prototype.click;"
                + " HTMLAnchorElement.prototype.click = function () { if (!this.isConnected) keep(this); return click.call(this); };"
                + " const dispatch = EventTarget.prototype.dispatchEvent;"
                + " HTMLAnchorElement.prototype.dispatchEvent = function (event) {"
                + "  if (!this.isConnected && event.type === 'click') keep(this);"
                + "  return dispatch.call(this, event);"
                + " };"
                + " const fromData = (url) => {"
                + "  const comma = url.indexOf(',');"
                + "  const body = unescape(url.slice(comma + 1));"
                + "  const text = /;base64$/i.test(url.slice(0, comma)) ? atob(body) : body;"
                + "  return Uint8Array.from(text, (c) => c.charCodeAt(0)).buffer;"
                + " };"
                + " const read = (url, blob) => blob ? blob.arrayBuffer()"
                + "  : url.startsWith('data:') ? Promise.resolve().then(() => fromData(url))"
                + "  : fetch(url).then((response) => {"
                + "   if (!response.ok) throw new Error(response.status + ' ' + response.statusText);"
                + "   return response.arrayBuffer();"
                + "  });"
                + " Object.defineProperty(globalThis, '" + TAKE_DOWNLOAD + "', { value: (id, url) => {"
                + "  const entry = kept.get(url);"
                + "  kept.delete(url);"
                + "  read(url, entry?.blob ?? blobs.get(url)).then((bytes) => {"
                + "   const name = new TextEncoder().encode(entry?.name ?? '');"
                + "   const frame = new Uint8Array(8 + name.length + bytes.byteLength);"
                + "   const view = new DataView(frame.buffer);"
                + "   view.setUint32(0, id, true);"
                + "   view.setUint32(4, name.length, true);"
                + "   frame.set(name, 8);"
                + "   frame.set(new Uint8Array(bytes), 8 + name.length);"
                + "   " + object + ".postMessage(frame.buffer);"
                + "  }).catch((error) => " + object + ".postMessage(id + '|' + error));"
                + " } });"
                + "}";
    }
    // The relative luminance of a color that black and white contrast with as much.
    private static final float EVEN_CONTRAST = 0.179f;
    // The shorter side a tablet's screen has at least, as Android's own sw600dp resources take it.
    private static final int TABLET_WIDTH_DP = 600;
    private static final int PERMISSIONS_REQUEST = 1;
    // Where the native code's calls of an extension's Java run, and the page's requests are answered.
    static final Handler MAIN = new Handler(Looper.getMainLooper());
    // Where the files the system opens the app with are copied, one at a time, away from the UI and the page's calls.
    private static final ExecutorService COPIES = Executors.newSingleThreadExecutor();
    // Whether the process has had COPIES remove the copies of the process before, ahead of its own, on the main thread.
    private static boolean isOpenedCleared = false;
    // A WebView's renderer that ends within this long of the last one ends the app, as Android would: a page made anew
    // would otherwise start again without end where its load ends its renderer, or where the system keeps reclaiming
    // memory.
    private static final long RENDERER_AGAIN_MS = 60000;
    // When the process last made its page anew after its renderer ended, by SystemClock.elapsedRealtime(); null before.
    private static Long renewedAt = null;
    // A copy's name, as Android's file systems take it: 255 bytes at most, which keep an extension of 16 characters.
    private static final int MAX_NAME_BYTES = 255;
    private static final int MAX_ENDING = 16;
    // What a page asks for, by the names page-permissions takes, and the Android permission behind each device.
    private static final Map<String, String> PAGE_KINDS = Map.of(
            PermissionRequest.RESOURCE_VIDEO_CAPTURE, "camera",
            PermissionRequest.RESOURCE_AUDIO_CAPTURE, "microphone",
            PermissionRequest.RESOURCE_PROTECTED_MEDIA_ID, "media-keys",
            PermissionRequest.RESOURCE_MIDI_SYSEX, "midi");

    // A call of a page, answered on the port of the page that made it: a page that went away gets no answer.
    private static final class Call {
        final WebMessagePortCompat port;
        final int id;

        Call(WebMessagePortCompat port, int id) {
            this.port = port;
            this.id = id;
        }
    }

    private static final Map<Integer, Call> calls = new ConcurrentHashMap<>();
    private static final AtomicInteger nextCall = new AtomicInteger();
    // nativeNavigation()'s answers, in the order of the host's NavigationAnswer.
    private static final int LOAD = 0;
    private static final int OUTSIDE = 1;
    private static final int REFUSE = 2;
    // How long the WebView's thread of requests waits for the UI thread's answer to a POST: as long as Android waits for a
    // UI thread before it calls the app not responding.
    private static final int POST_ANSWER_MS = 5000;
    // The authentications page-navigation has yet to answer, by their ids.
    private static final Map<Integer, HttpAuthHandler> authentications = new ConcurrentHashMap<>();
    private static final AtomicInteger nextAuthentication = new AtomicInteger();
    // answerDownload()'s answers, in the order of the host's DownloadAnswer.
    private static final int SAVE_TO = 0;
    private static final int ASK = 1;
    // The activity that the calls of extensions' Java get while it lives.
    private static volatile CrossbindActivity current;

    // An origin an extension serves, http://<name>.localhost: its name, its pages' role, their token and the label their
    // dialogs are titled with, "" for the app's name.
    private static final class Served {
        final String name;
        final String role;
        final String token;
        final String label;

        Served(String name, String role, String token, String label) {
            this.name = name;
            this.role = role;
            this.token = token;
            this.label = label;
        }
    }

    // The origins served now, by their origins, which each activity's WebView takes, the one made anew as well; on the UI
    // thread.
    private static final Map<String, Served> SERVED = new HashMap<>();

    private WebView webView;
    private Handler ipc;
    private WebMessagePortCompat port;
    private String token;
    private final Set<String> origins = new HashSet<>();
    // The page the activity shows first, which it shows again as a served origin its page is of ends.
    private String firstUrl;
    // The intent that launched the activity, which the activity made anew after its renderer ended is launched with, as
    // one the system restores is: a link's or a quick action's since, which setIntent() made its own, names neither the
    // dev server nor the console the launch named.
    private Intent launchIntent;
    // Whether the activity is started, between onStart() and onStop(), and whether its WebView's renderer ended while it
    // was not, which makes it anew as it next starts.
    private boolean isStarted = false;
    private boolean isRendererGone = false;
    // The page dialogs its holder was given that wait for their answer, which go as their origin ends; on the UI thread.
    private final List<Extension.PageDialog> pageDialogs = new ArrayList<>();
    // The served origins whose scripts and objects the WebView has, which it keeps as long as it lives.
    private final Set<String> scripted = new HashSet<>();
    // What waits for the result of each activity this one started, under its request code.
    private final Map<Integer, ActivityResult> results = new HashMap<>();
    private int nextRequest;
    // The file input whose picker is open: a picker that opens after it answers it with nothing.
    private Extension.FileInput pendingFiles;
    // What waits for the answer the app's user is giving for permissions, and what waits to ask: Android asks one question
    // at a time, and answers one asked meanwhile with nothing.
    private Runnable answering;
    private final ArrayDeque<Runnable> waiting = new ArrayDeque<>();
    private Set<String> listed;
    // Back walks the page's history first, as in a browser; with none left, the system's own back leaves the app. While
    // the keyboard shows in the window, Back takes it down and does nothing else.
    private BackHolder back;
    // A served origin ended: once the app's own page is the one the WebView shows, its history holds that page alone,
    // back and forward, so that Back leaves the app as before, however the origin's page went.
    private boolean forgetsHistory;
    // Whether an extension asked for the WebView's own background behind the page.
    private boolean isOwnBackground;
    private int systemTextZoom;
    // The downloads the page started, in turn: page-downloads hears of each once the page has handed it over, and the
    // save picker, which shows one at a time, takes those ask() saves. Their ids are the process's, as the host keeps
    // each one's owner by its id.
    private final ArrayDeque<Download> downloads = new ArrayDeque<>();
    private static final AtomicInteger nextDownload = new AtomicInteger();
    // The download whose save picker is open.
    private Download picking;

    private static final class Download {
        final int id;
        final String url;
        final String mime;
        String name;
        // What the page handed over, with the download's bytes from offset on; null until it has.
        byte[] frame;
        int offset;
        // Whether ask() saves it, through the picker, and whether a cancel() after that stops it.
        boolean isAsked;
        boolean isStopped;

        Download(int id, String url, String name, String mime) {
            this.id = id;
            this.url = url;
            this.name = name;
            this.mime = mime;
        }
    }

    // Starts the module, once per process, and returns the page's token and the dev server's page, or "". data and cache
    // are the app's folders, which crossbind/app's paths() names.
    private static native String[] nativeStart(String files, String devUrl, String data, String cache);

    private static native void nativeMessage(int call, byte[] text);

    private static native void nativeFrame(int call, String query, byte[] frame, int bodyOffset);

    private static native void nativeResult(int call, String query);

    // A request of the page's for a file of its own or an extension's URL: the path and the query as the URL has them, and
    // each header's name and value in UTF-8, one after the other. The answer is what responseOf() makes.
    private static native WebResourceResponse nativeRequest(String method, String host, String path, String query, byte[][] headers);

    // A new page of this URL, in UTF-8, replaced the one whose objects the module holds.
    private static native void nativeNewPage(byte[] url);

    // A link of app.urlSchemes the system opened the app with, in UTF-8.
    private static native void nativeOpenUrl(byte[] url);

    // A tap of a quick action of app.shortcutItems, by its type in UTF-8.
    private static native void nativeShortcutItem(byte[] type);

    // The activity came to the foreground, or left it, which the app's extensions and its page hear of.
    private static native void nativeActive(boolean isActive);

    // Files the system opened the app with, by their copies' paths in UTF-8, with the MIME type each came with, empty for
    // none, which names its owner before its name does.
    private static native void nativeOpenFiles(byte[][] paths, byte[][] mimeTypes);

    // A navigation of the page of this URL, the one the WebView shows, in UTF-8: the host's rule, and the extension
    // page-navigation on the UI thread for what the rule leaves. LOAD loads it, OUTSIDE opens it in the browser or the mail
    // app, and any other answer refuses it.
    private static native int nativeNavigation(byte[] url, byte[] page, boolean isMainFrame, boolean isUserInitiated);

    // Whether the host's navigation rule loads this URL by itself for the page of this URL, in UTF-8, on the UI thread,
    // page-navigation unasked.
    private static native boolean nativeLoads(byte[] url, byte[] page);

    // A server's ask for a name and password, in UTF-8, which page-navigation answers through answerHttpAuthentication()
    // under the same id.
    private static native void nativeHttpAuthentication(int id, byte[] host, byte[] realm);

    // A download the page handed over, which the extension page-downloads answers through answerDownload() under the same
    // id: its address, name and MIME type in UTF-8, and its size.
    private static native void nativeDownload(int id, byte[] url, byte[] name, byte[] mime, long size);

    // How a download page-downloads heard of ended, on the UI thread: why it was not saved, or null, and the path or
    // content: URI it was saved at, in UTF-8.
    private static native void nativeDownloadFinished(int id, boolean isCancelled, byte[] failure, byte[] path);

    // The answer of an extension's Java to its native code: the result's JSON and its bytes, or why the call failed, in
    // UTF-8.
    static native void nativeExtensionAnswered(int call, boolean ok, byte[] text, byte[][] bytes);

    // A message of an extension's Java for the page of its call: its JSON and its bytes.
    static native void nativeExtensionMessage(int call, byte[] text, byte[][] bytes);

    // A call of an extension's Java by its native code, from whichever thread makes it: the extension's name, the
    // function's and its options' JSON, in UTF-8, and the options' bytes.
    static void callExtension(int id, byte[] extensionName, byte[] functionName, byte[] optionsJson, byte[][] bytes) {
        String extension = new String(extensionName, StandardCharsets.UTF_8);
        String function = new String(functionName, StandardCharsets.UTF_8);
        String options = new String(optionsJson, StandardCharsets.UTF_8);
        String called = extension + "." + function;
        Extension.Call call = new Extension.Call(id);
        MAIN.post(() -> {
            Extension to = Extensions.ALL.get(extension);
            CrossbindActivity activity = current;
            if (to == null) {
                call.reject("crossbind: the app has no Java of the extension " + extension);
            } else if (activity == null) {
                call.reject("crossbind: " + called + " needs the app's activity, which is gone");
            } else {
                try {
                    to.call(activity, function, Extension.Call.optionsOf(options, bytes), call);
                } catch (JSONException | RuntimeException error) {
                    Log.e(TAG, called + " failed", error);
                    call.reject("crossbind: " + called + " failed: " + error);
                }
            }
        });
    }

    // The page cancelled a call of an extension's Java, or went away, after the call itself reached the UI thread.
    static void cancelExtension(int id) {
        MAIN.post(() -> Extension.Call.cancel(id));
    }

    // page-navigation's answer to an authentication, from whichever thread gives it: a name and a password, or neither for
    // a cancel.
    static void answerHttpAuthentication(int id, byte[] user, byte[] password) {
        HttpAuthHandler handler = authentications.remove(id);
        if (handler == null) return;
        MAIN.post(() -> {
            if (user == null) {
                handler.cancel();
            } else {
                handler.proceed(new String(user, StandardCharsets.UTF_8), new String(password, StandardCharsets.UTF_8));
            }
        });
    }

    // page-downloads' answer to a download, from whichever thread gives it: SAVE_TO with a path, ASK, or any other for a
    // cancel.
    static void answerDownload(int id, int kind, byte[] path) {
        MAIN.post(() -> {
            CrossbindActivity activity = current;
            if (activity != null) {
                activity.answered(id, kind, path == null ? "" : new String(path, StandardCharsets.UTF_8));
            } else {
                nativeDownloadFinished(id, false, "the app's activity went away".getBytes(StandardCharsets.UTF_8), new byte[0]);
            }
        });
    }

    // A cancel() of page-downloads' after its answer, from whichever thread gives it.
    static void stopDownload(int id) {
        MAIN.post(() -> {
            CrossbindActivity activity = current;
            if (activity != null) activity.stopped(id);
        });
    }

    // The module's answer to a call, from whichever thread gives it.
    static void onReply(int call, boolean ok, byte[] text) {
        Call to = calls.remove(call);
        if (to != null) post(to.port, new WebMessageCompat(to.id + "|" + (ok ? "" : "!") + new String(text, StandardCharsets.UTF_8)));
    }

    // A large result: its bytes after four that take the call's id, little-endian.
    static void onReplyBytes(int call, byte[] framed) {
        Call to = calls.remove(call);
        if (to == null) return;
        for (int i = 0; i < 4; i += 1) framed[i] = (byte) (to.id >> (8 * i));
        post(to.port, new WebMessageCompat(framed));
    }

    // Answers come from the module's thread and the port closes on the UI thread, never at once.
    private static void post(WebMessagePortCompat port, WebMessageCompat message) {
        synchronized (port) {
            try {
                port.postMessage(message);
            } catch (IllegalStateException closed) {
                // The page went away, and its port with it.
            }
        }
    }

    private static void close(WebMessagePortCompat port) {
        synchronized (port) {
            port.close();
        }
    }

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        current = this;
        launchIntent = getIntent();
        requestWindowFeature(Window.FEATURE_NO_TITLE);
        // The page sends byte arrays as ArrayBuffer messages, which Android System WebView passes from 116 on.
        if (!WebViewFeature.isFeatureSupported(WebViewFeature.WEB_MESSAGE_ARRAY_BUFFER)
                || !WebViewFeature.isFeatureSupported(WebViewFeature.DOCUMENT_START_SCRIPT)
                || !WebViewFeature.isFeatureSupported(WebViewFeature.WEB_MESSAGE_LISTENER)) {
            OldWebView.show(this);
            return;
        }
        // Any app can start this activity with extras, so a debug app opens a dev server on this device alone, which adb
        // reverse forwards, and a release app shows its console only where it is debuggable.
        String url = getIntent().getStringExtra("CROSSBIND_APP_URL");
        if (url != null && !Set.of("localhost", "127.0.0.1").contains(Uri.parse(url).getHost())) {
            Log.w(TAG, "a dev server off this device is not opened: " + url);
            url = null;
        }
        boolean isDebuggable = (getApplicationInfo().flags & ApplicationInfo.FLAG_DEBUGGABLE) != 0;
        String[] started = nativeStart(installFiles().getPath(), url, getFilesDir().getPath(), getCacheDir().getPath());
        token = started[0];
        String devUrl = started[1];
        origins.add(APP_ORIGIN);
        if (!devUrl.isEmpty()) origins.add(originOf(Uri.parse(devUrl)));

        HandlerThread thread = new HandlerThread("crossbind-ipc");
        thread.start();
        ipc = new Handler(thread.getLooper());
        webView = new WebView(this);
        systemTextZoom = webView.getSettings().getTextZoom();
        // app.window.backgroundColor, which the theme shows until the page paints, goes behind the page as well.
        int background = getColor(R.color.crossbind_background);
        if (Color.alpha(background) != 0) webView.setBackgroundColor(background);
        webView.getSettings().setJavaScriptEnabled(true);
        webView.getSettings().setDomStorageEnabled(true);
        takeOrigins(origins, token, READY, DOWNLOAD);
        for (Map.Entry<String, Served> served : SERVED.entrySet()) takeServed(served.getKey(), served.getValue());
        webView.setDownloadListener((address, userAgent, disposition, mime, length) -> {
            download(address, URLUtil.guessFileName(address, disposition, mime), mime);
        });
        webView.setWebViewClient(new PageClient("frame-ancestors " + String.join(" ", origins)));
        webView.setWebChromeClient(new PageChrome(!devUrl.isEmpty() || (isDebuggable && getIntent().hasExtra("CROSSBIND_APP_CONSOLE"))));
        // The page stays clear of the system bars, the display cutout and the keyboard.
        FrameLayout frame = new FrameLayout(this);
        frame.addView(webView);
        frame.setOnApplyWindowInsetsListener((view, insets) -> {
            Insets bars = insets.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
            view.setPadding(bars.left, bars.top, bars.right, bars.bottom);
            return WindowInsets.CONSUMED;
        });
        setContentView(frame);
        // Android 15 lays the window under the bars by itself; before it the theme colors them.
        getWindow().setDecorFitsSystemWindows(false);
        getWindow().setStatusBarColor(Color.TRANSPARENT);
        getWindow().setNavigationBarColor(Color.TRANSPARENT);
        matchSystemBars();
        if (state != null) frame.post(this::askForFocus);
        // A link that launched the activity waits for the page to ask for it. The module may have outlived an activity
        // before this one, whose page it forgets first; an activity the system restores, or Recents reopens, brings its
        // old link, which the page had.
        nativeNewPage(new byte[0]);
        if (!isOpenedCleared) {
            isOpenedCleared = true;
            File opened = new File(getCacheDir(), "opened");
            COPIES.execute(() -> deleteTree(opened));
        }
        if (state == null && (getIntent().getFlags() & Intent.FLAG_ACTIVITY_LAUNCHED_FROM_HISTORY) == 0) {
            openUrlOf(getIntent());
            shortcutOf(getIntent());
        }
        tellExtensions((extension) -> extension.onCreate(this));
        firstUrl = devUrl.isEmpty() ? APP_ORIGIN + "/" : devUrl;
        webView.loadUrl(firstUrl);
    }

    // The scripts and objects of the top frame of a page of these origins: its token, where the app runs and the port
    // it asks for with the object of the name ready, and its downloads, which it hands over through the object of the
    // name download.
    private void takeOrigins(Set<String> taking, String pageToken, String ready, String download) {
        WebViewCompat.addDocumentStartJavaScript(webView, topFrameScript(pageToken, deviceJson(), ready), taking);
        WebViewCompat.addDocumentStartJavaScript(webView, downloadScript(download), taking);
        WebViewCompat.addWebMessageListener(webView, ready, taking, (view, message, origin, isMainFrame, reply) -> {
            if (isMainFrame) handOverPort(origin, message.getData());
        });
        WebViewCompat.addWebMessageListener(webView, download, taking, (view, message, origin, isMainFrame, reply) -> {
            if (isMainFrame) handedOver(message);
        });
    }

    // A served origin's own, once in the WebView, as an object's name is taken once: the scripts a script added stay as
    // long as the WebView, and the tokens are the run's.
    private void takeServed(String origin, Served served) {
        if (webView == null || !scripted.add(origin)) return;
        String suffix = "_" + served.name.replace('-', '_');
        takeOrigins(Set.of(origin), served.token, READY + suffix, DOWNLOAD + suffix);
    }

    // Native code serves an origin from now on, http://<name>.localhost, from whichever thread it is: its origin, name,
    // role, token and label, in UTF-8.
    static void serveOrigin(byte[] origin, byte[] name, byte[] role, byte[] originToken, byte[] label) {
        String served = new String(origin, StandardCharsets.UTF_8);
        Served entry = new Served(new String(name, StandardCharsets.UTF_8), new String(role, StandardCharsets.UTF_8), new String(originToken, StandardCharsets.UTF_8),
                new String(label, StandardCharsets.UTF_8));
        MAIN.post(() -> {
            SERVED.put(served, entry);
            CrossbindActivity activity = current;
            if (activity != null) activity.takeServed(served, entry);
        });
    }

    // A served origin ended, from whichever thread: a page of it the WebView shows gives way to the app's first page.
    static void endOrigin(byte[] origin) {
        String ended = new String(origin, StandardCharsets.UTF_8);
        MAIN.post(() -> {
            SERVED.remove(ended);
            CrossbindActivity activity = current;
            if (activity != null) activity.dialogsGone((dialog) -> dialog.origin.equals(ended));
            if (activity != null) activity.filesGone(ended::equals);
            if (activity == null || activity.webView == null || activity.webView.getUrl() == null) return;
            activity.forgetsHistory = true;
            if (ended.equals(documentOriginOf(activity.webView.getUrl()))) activity.webView.loadUrl(activity.firstUrl);
            else activity.forgetHistory(activity.webView.getUrl());
        });
    }

    // The app's page comes from another folder from now on, from whichever thread: a WebView that shows a page of the
    // app's loads the first one anew, and Back leads to none of the page before.
    static void replacePage() {
        MAIN.post(() -> {
            CrossbindActivity activity = current;
            if (activity == null || activity.webView == null) return;
            String shown = activity.webView.getUrl();
            if (shown != null && !activity.origins.contains(documentOriginOf(shown))) return;
            activity.forgetsHistory = true;
            // The files it keeps in memory would show again under their URLs.
            activity.webView.clearCache(false);
            activity.webView.loadUrl(activity.firstUrl);
        });
    }

    // The history cleared, once a served origin ended, as the app's own page is the one shown: the page its window came
    // back to as the origin ended, or the first page loaded in place of the origin's; and Back matched again.
    private void forgetHistory(String shown) {
        if (!forgetsHistory || !origins.contains(documentOriginOf(shown))) return;
        forgetsHistory = false;
        webView.clearHistory();
        matchBack();
    }

    // The file input whose page went, as its origin ended or another page started: unanswered, it answers as
    // cancelled, and its holder hears of it.
    private void filesGone(Predicate<String> isGoneOrigin) {
        if (pendingFiles == null || !isGoneOrigin.test(pendingFiles.origin)) return;
        pendingFiles.gone();
        pendingFiles = null;
    }

    // The page dialogs whose page went: each, unanswered, answers as cancelled, and its holder hears of it.
    private void dialogsGone(Predicate<Extension.PageDialog> isGone) {
        for (Iterator<Extension.PageDialog> open = pageDialogs.iterator(); open.hasNext();) {
            Extension.PageDialog dialog = open.next();
            if (!isGone.test(dialog)) continue;
            open.remove();
            dialog.gone();
        }
    }

    // Whether an origin is the app's own or one served now, whose pages' requests reach the holders of their roles.
    private boolean isOwn(String origin) {
        return origins.contains(origin) || SERVED.containsKey(origin);
    }

    // The role of a page of this origin, as a native page's role() names it.
    private String roleOf(String origin) {
        if (origins.contains(origin)) return "app";
        Served served = SERVED.get(origin);
        return served == null ? "" : served.role;
    }

    // What the dialogs of a page of this origin are titled with, as a native page's label() names it: a served origin's
    // label, or the app's name.
    private String labelOf(String origin) {
        Served served = SERVED.get(origin);
        return served != null && !served.label.isEmpty() ? served.label : getApplicationInfo().loadLabel(getPackageManager()).toString();
    }

    // A link or a quick action's tap that opens the app while it runs comes here, as an app with app.urlSchemes or
    // app.shortcutItems keeps the activity its task's one, which keeps the page.
    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        openUrlOf(intent);
        shortcutOf(intent);
        tellExtensions((extension) -> extension.onNewIntent(this, intent));
    }

    // A tap the app's trampoline handed over, as any app may start the activity.
    private void shortcutOf(Intent intent) {
        if (token == null) return;
        String type = CrossbindShortcutActivity.tapOf(intent);
        if (type != null) nativeShortcutItem(type.getBytes(StandardCharsets.UTF_8));
    }

    private void openUrlOf(Intent intent) {
        // An activity that could not start the module, for want of a WebView, takes no link.
        if (token == null || !Intent.ACTION_VIEW.equals(intent.getAction()) || intent.getData() == null) return;
        // Any app may start the activity with any link or file: the app hears of those its intent filters match alone,
        // the links of its schemes and sites and the files of its types, which come as content: addresses.
        Uri data = intent.getData();
        String type = intent.resolveType(this);
        Intent own = new Intent(Intent.ACTION_VIEW).setDataAndType(data, type).addCategory(Intent.CATEGORY_BROWSABLE).setPackage(getPackageName());
        if (getPackageManager().queryIntentActivities(own, 0).isEmpty()) return;
        if (!"content".equals(data.getScheme())) nativeOpenUrl(data.toString().getBytes(StandardCharsets.UTF_8));
        else if (isOthersContent(data)) copyOpened(data, type == null ? "" : type);
    }

    // Whether other apps may read what a content: address names: it names no file of a provider of the app's own that
    // they cannot, which the app would copy for whichever app opened it.
    private boolean isOthersContent(Uri uri) {
        ProviderInfo provider = getPackageManager().resolveContentProvider(String.valueOf(uri.getAuthority()), 0);
        if (provider == null || !getPackageName().equals(provider.packageName) || (provider.exported && provider.readPermission == null)) return true;
        Log.w(TAG, "crossbind: the app was opened on a file of a provider of its own that other apps cannot read, " + uri);
        return false;
    }

    // A file the system opened the app with, which native code opens by a path alone: a copy in the app's cache, in a
    // folder of its own, of the name the file had. The app's next process empties the folder.
    private void copyOpened(Uri uri, String mimeType) {
        COPIES.execute(() -> {
            File folder = new File(new File(getCacheDir(), "opened"), Long.toString(System.nanoTime()));
            File copy = new File(folder, openedName(uri));
            try (InputStream in = getContentResolver().openInputStream(uri)) {
                if (in == null) throw new IOException("its provider gives no stream");
                if (!folder.mkdirs()) throw new IOException("cannot make " + folder);
                Files.copy(in, copy.toPath());
            } catch (IOException | RuntimeException error) {
                Log.e(TAG, "crossbind: the app cannot copy the file it was opened with, " + uri, error);
                // A copy cut short is no file the app was opened with.
                deleteTree(folder);
                return;
            }
            // Its owner gets it on the UI thread, as every hook of what the system hands the app.
            runOnUiThread(() -> nativeOpenFiles(new byte[][] {copy.getPath().getBytes(StandardCharsets.UTF_8)},
                    new byte[][] {mimeType.getBytes(StandardCharsets.UTF_8)}));
        });
    }

    // The name of a file, as its provider shows it, made one a folder takes: without a slash, neither . nor .., and cut
    // to fit before its extension.
    private String openedName(Uri uri) {
        String name = null;
        try (Cursor cursor = getContentResolver().query(uri, new String[] {OpenableColumns.DISPLAY_NAME}, null, null, null)) {
            if (cursor != null && cursor.moveToFirst()) name = cursor.getString(0);
        } catch (RuntimeException error) {
            Log.w(TAG, "crossbind: the provider of " + uri + " gives no name", error);
        }
        if (name == null) name = uri.getLastPathSegment();
        name = name == null ? "" : name.replace('/', '_').replace('\0', '_');
        if (name.isEmpty() || name.equals(".") || name.equals("..")) return "file";
        int dot = name.lastIndexOf('.');
        String ending = dot > 0 && name.length() - dot <= MAX_ENDING ? name.substring(dot) : "";
        String stem = name.substring(0, name.length() - ending.length());
        while (!stem.isEmpty() && (stem + ending).getBytes(StandardCharsets.UTF_8).length > MAX_NAME_BYTES) {
            stem = stem.substring(0, stem.offsetByCodePoints(stem.length(), -1));
        }
        return stem + ending;
    }

    private static void deleteTree(File file) {
        File[] children = file.listFiles();
        if (children != null) for (File child : children) deleteTree(child);
        if (file.exists() && !file.delete()) Log.w(TAG, "crossbind: cannot delete " + file);
    }

    @Override
    protected void onStart() {
        super.onStart();
        isStarted = true;
        if (isRendererGone) makeAnew();
    }

    @Override
    protected void onStop() {
        super.onStop();
        isStarted = false;
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (token != null) nativeActive(true);
        tellExtensions((extension) -> extension.onResume(this));
    }

    @Override
    protected void onPause() {
        super.onPause();
        if (token != null) nativeActive(false);
        tellExtensions((extension) -> extension.onPause(this));
    }

    // The Java of each extension hears what the activity does, once the activity has started the module; what one throws
    // is logged, and the others hear of it as well.
    private void tellExtensions(Consumer<Extension> tell) {
        if (token == null) return;
        Extensions.ALL.forEach((name, extension) -> {
            try {
                tell.accept(extension);
            } catch (RuntimeException error) {
                Log.e(TAG, "crossbind: the extension " + name + " failed as the activity changed", error);
            }
        });
    }

    @Override
    public void onConfigurationChanged(Configuration config) {
        super.onConfigurationChanged(config);
        // The activity outlives the system's switch between light and dark, so it shows the switched-to color of
        // app.window.backgroundColor itself.
        int background = getColor(R.color.crossbind_background);
        if (Color.alpha(background) != 0) {
            getWindow().setBackgroundDrawable(new ColorDrawable(background));
            if (webView != null && !isOwnBackground) webView.setBackgroundColor(background);
        }
        matchSystemBars();
        // As a new WebView reckons it.
        if (webView != null) matchFontSize((int) (config.fontScale * 100));
    }

    // A WebView takes the system's font size once, as it is made. One whose text an extension has sized keeps that size.
    private void matchFontSize(int textZoom) {
        if (webView.getSettings().getTextZoom() == systemTextZoom) webView.getSettings().setTextZoom(textZoom);
        systemTextZoom = textZoom;
    }

    @Override
    public void setOwnBackground(boolean isOwn) {
        isOwnBackground = isOwn;
        if (webView == null) return;
        int background = getColor(R.color.crossbind_background);
        webView.setBackgroundColor(isOwn || Color.alpha(background) == 0 ? Color.WHITE : background);
    }

    // The system bars lie over the window, so their icons are dark in the light theme and light in the dark one, or on
    // app.window.backgroundColor, dark on a light color and light on a dark one.
    private void matchSystemBars() {
        int background = getColor(R.color.crossbind_background);
        boolean isDark = Color.alpha(background) != 0 ? Color.luminance(background) < EVEN_CONTRAST
                : (getResources().getConfiguration().uiMode & Configuration.UI_MODE_NIGHT_MASK) == Configuration.UI_MODE_NIGHT_YES;
        int light = WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS | WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS;
        getWindow().getInsetsController().setSystemBarsAppearance(isDark ? 0 : light, light);
    }

    @Override
    public Activity activity() {
        return this;
    }

    @Override
    public WebView webView() {
        return webView;
    }

    @Override
    public Runnable startForResult(Intent intent, ActivityResult then) {
        int request = nextRequest++;
        startActivityForResult(intent, request);
        results.put(request, then);
        return () -> finishActivity(request);
    }

    @Override
    protected void onActivityResult(int request, int result, Intent data) {
        super.onActivityResult(request, result, data);
        ActivityResult then = results.remove(request);
        if (then != null) then.onResult(result, data);
    }

    // A download the page starts: the page hands over its name and bytes, as only the page knows them, and the extension
    // page-downloads then answers it. A download that is no link of the page's is named after its address.
    private void download(String url, String name, String mime) {
        Download download = new Download(nextDownload.getAndIncrement(), url, name, mime);
        downloads.add(download);
        // A page yet to run downloadScript(), as one of another origin, hands over nothing.
        String take = TAKE_DOWNLOAD + "(" + download.id + ", " + JSONObject.quote(url) + ")";
        webView.evaluateJavascript("typeof " + TAKE_DOWNLOAD + " === 'function' && (" + take + ", true)", (taken) -> {
            if (!"true".equals(taken)) notSaved(download, "the page did not hand it over");
        });
    }

    // What downloadScript() hands over: a download's id and why the page could not read it, or a frame of its id and its
    // name's length, little-endian, its name and its bytes. Anything else goes unheard.
    private void handedOver(WebMessageCompat message) {
        if (message.getType() != WebMessageCompat.TYPE_ARRAY_BUFFER) {
            String text = String.valueOf(message.getData());
            int bar = text.indexOf('|');
            Download failed = bar < 0 ? null : downloadOf(text.substring(0, bar));
            if (failed != null && failed.frame == null) notSaved(failed, text.substring(bar + 1));
            return;
        }
        byte[] frame = message.getArrayBuffer();
        ByteBuffer read = ByteBuffer.wrap(frame).order(ByteOrder.LITTLE_ENDIAN);
        if (read.remaining() < 8) return;
        Download download = downloadOf(read.getInt());
        int nameLength = read.getInt();
        if (download == null || download.frame != null || nameLength < 0 || nameLength > read.remaining()) return;
        if (nameLength > 0) download.name = new String(frame, 8, nameLength, StandardCharsets.UTF_8);
        download.frame = frame;
        download.offset = 8 + nameLength;
        nativeDownload(download.id, download.url.getBytes(StandardCharsets.UTF_8), download.name.getBytes(StandardCharsets.UTF_8),
                (download.mime == null ? "" : download.mime).getBytes(StandardCharsets.UTF_8), frame.length - download.offset);
    }

    private Download downloadOf(int id) {
        for (Download download : downloads) {
            if (download.id == id) return download;
        }
        return null;
    }

    private Download downloadOf(String id) {
        try {
            return downloadOf(Integer.parseInt(id));
        } catch (NumberFormatException none) {
            return null;
        }
    }

    // page-downloads' answer, on the UI thread.
    private void answered(int id, int kind, String path) {
        Download download = downloadOf(id);
        if (download == null) {
            nativeDownloadFinished(id, false, "the page went away".getBytes(StandardCharsets.UTF_8), new byte[0]);
        } else if (kind == ASK) {
            download.isAsked = true;
            pickNext();
        } else {
            downloads.remove(download);
            if (kind == SAVE_TO) {
                saveTo(download, path);
            } else {
                cancelled(download);
            }
        }
    }

    // A cancel() after the answer: the open picker's download saves nothing, and one that waits for it goes.
    private void stopped(int id) {
        if (picking != null && picking.id == id) {
            picking.isStopped = true;
            return;
        }
        Download download = downloadOf(id);
        if (download != null && download.isAsked && downloads.remove(download)) cancelled(download);
    }

    // The type a save picker takes for a download: that of its name's extension, or none Android knows, as the picker
    // gives a name the extension of its type where the two differ, as polygon.csv.txt for the text/plain WebView guesses
    // from a CSV's bytes. A name without an extension takes the type WebView gave.
    private static String typeOf(Download download) {
        int dot = download.name.lastIndexOf('.');
        String byName = dot > 0 ? MimeTypeMap.getSingleton().getMimeTypeFromExtension(download.name.substring(dot + 1).toLowerCase(Locale.ROOT)) : null;
        if (byName != null) return byName;
        boolean isTyped = dot <= 0 && download.mime != null && !download.mime.isEmpty();
        return isTyped ? download.mime : "application/octet-stream";
    }

    // The save picker for the first download ask() saves.
    private void pickNext() {
        if (picking != null) return;
        Download first = downloads.stream().filter((waiting) -> waiting.isAsked).findFirst().orElse(null);
        if (first == null) return;
        Intent picker = new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE)
                .setType(typeOf(first))
                .putExtra(Intent.EXTRA_TITLE, first.name);
        try {
            startForResult(picker, (result, data) -> save(result == RESULT_OK && data != null ? data.getData() : null));
            picking = first;
        } catch (ActivityNotFoundException none) {
            notSaved(first, "nothing on this device saves a file");
        }
    }

    // Writes the download its user picked a place for, on a thread of its own, as the ipc thread carries the page's
    // calls; or drops it when they cancelled.
    private void save(Uri place) {
        Download saving = picking;
        picking = null;
        if (saving != null && downloads.remove(saving)) {
            if (place == null || saving.isStopped) {
                cancelled(saving);
            } else {
                // Saved once the stream has closed, which a provider may write on.
                new Thread(() -> {
                    try (OutputStream out = getContentResolver().openOutputStream(place, "wt")) {
                        out.write(saving.frame, saving.offset, saving.frame.length - saving.offset);
                    } catch (IOException | RuntimeException error) {
                        runOnUiThread(() -> {
                            tellNotSaved(saving.name, error.toString());
                            finished(saving, error.toString(), "");
                        });
                        return;
                    }
                    runOnUiThread(() -> finished(saving, null, place.toString()));
                }).start();
            }
        }
        pickNext();
    }

    // Writes a download where saveTo() names, beside it first, so a write that fails leaves the file it was to replace
    // as it was.
    private void saveTo(Download saving, String path) {
        new Thread(() -> {
            File target = new File(path);
            File arrival = new File(target.getParentFile(), "." + target.getName() + "." + saving.id + ".download");
            try {
                // A folder there stays, as the move would put the file in an empty one's place.
                if (target.isDirectory()) throw new IOException("a folder is at " + path);
                try (OutputStream out = new FileOutputStream(arrival)) {
                    out.write(saving.frame, saving.offset, saving.frame.length - saving.offset);
                }
                Files.move(arrival.toPath(), target.toPath(), StandardCopyOption.REPLACE_EXISTING, StandardCopyOption.ATOMIC_MOVE);
                runOnUiThread(() -> finished(saving, null, path));
            } catch (IOException | RuntimeException error) {
                if (arrival.exists() && !arrival.delete()) Log.w(TAG, "could not remove " + arrival);
                runOnUiThread(() -> finished(saving, error.toString(), ""));
            }
        }).start();
    }

    private static void finished(Download download, String failure, String path) {
        nativeDownloadFinished(download.id, false, failure == null ? null : failure.getBytes(StandardCharsets.UTF_8), path.getBytes(StandardCharsets.UTF_8));
    }

    private static void cancelled(Download download) {
        nativeDownloadFinished(download.id, true, null, new byte[0]);
    }

    // A download the page could not hand over, which page-downloads never heard of, or one ask() saves that cannot be.
    private void notSaved(Download download, String reason) {
        if (!downloads.remove(download)) return;
        tellNotSaved(download.name, reason);
        if (download.frame != null) finished(download, reason, "");
        pickNext();
    }

    private void tellNotSaved(String name, String reason) {
        if (isFinishing() || isDestroyed()) return;
        new AlertDialog.Builder(this).setMessage(name + " was not saved\n\n" + reason).setPositiveButton(android.R.string.ok, null).show();
    }

    // Whether app.permissions lists the device, as the Gradle project's crossbind_permissions holds them: the
    // manifest asks Android for its extensions' permissions as well, which are their Java's alone.
    private boolean isListed(String kind) {
        if (listed == null) listed = Set.of(getResources().getStringArray(R.array.crossbind_permissions));
        return listed.contains(kind);
    }

    private boolean isGranted(String permission) {
        return checkSelfPermission(permission) == PackageManager.PERMISSION_GRANTED;
    }

    @Override
    public void afterAsking(String[] permissions, Runnable then) {
        if (answering != null) {
            waiting.add(() -> afterAsking(permissions, then));
            return;
        }
        String[] missing = Arrays.stream(permissions).filter((permission) -> !isGranted(permission)).toArray(String[]::new);
        if (missing.length == 0) {
            then.run();
            return;
        }
        answering = then;
        requestPermissions(missing, PERMISSIONS_REQUEST);
    }

    @Override
    public void onRequestPermissionsResult(int request, String[] permissions, int[] results) {
        super.onRequestPermissionsResult(request, permissions, results);
        Runnable then = answering;
        answering = null;
        if (then != null) then.run();
        while (answering == null && !waiting.isEmpty()) waiting.poll().run();
    }

    // The callback is taken only while the page has history to go back to, so the system's back animates leaving.
    private void matchBack() {
        boolean canGoBack = webView.canGoBack();
        if (canGoBack == (back != null)) return;
        if (canGoBack) back = BackHolder.hold(this, BackHolder.PRIORITY_DEFAULT, this::goBack);
        else releaseBack();
    }

    private void goBack() {
        WindowInsets insets = getWindow().getDecorView().getRootWindowInsets();
        if (insets == null || !insets.isVisible(WindowInsets.Type.ime())) webView.goBack();
        else getWindow().getInsetsController().hide(WindowInsets.Type.ime());
    }

    private void releaseBack() {
        if (back != null) back.release();
        back = null;
    }

    @Override
    public boolean dispatchKeyEvent(KeyEvent event) {
        if (event.getAction() == KeyEvent.ACTION_UP && event.getKeyCode() != KeyEvent.KEYCODE_BACK) BackHolder.keyUp();
        return super.dispatchKeyEvent(event);
    }

    // Android 12's Back. A newer Android tells who holds it.
    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() {
        if (!BackHolder.isTaken(this)) super.onBackPressed();
    }

    @Override
    protected void onDestroy() {
        tellExtensions((extension) -> extension.onDestroy(this));
        BackHolder.releaseAll(this);
        // A download page-downloads heard of that waits for its picker, or its answer, ends with the activity.
        for (Download pending : downloads) {
            if (pending.frame != null) finished(pending, "the app's activity went away", "");
        }
        downloads.clear();
        picking = null;
        if (current == this) current = null;
        if (port != null) close(port);
        if (webView != null) webView.destroy();
        if (ipc != null) ipc.getLooper().quitSafely();
        super.onDestroy();
    }

    // Android 12 leaves the input focus with a dialog that closed as the activity was made anew, and no key reaches the new
    // one until its window asks for the focus again.
    private void askForFocus() {
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE);
        getWindow().getDecorView().post(() -> getWindow().clearFlags(WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE));
    }

    // The activity made anew, with the intent that launched it: Android hands one made anew the intent setIntent() gave it
    // last.
    private void makeAnew() {
        setIntent(launchIntent);
        recreate();
    }

    // Runs before the page's own scripts in every frame of the app's origins, and in the top frame alone gives the page
    // its token, where the app runs and the port its crossbind.js waits for: the one that comes with the token, which no
    // other frame knows, and with the ask of this page, which a port handed over for the page before cannot carry. The
    // page asks for the port once it waits for it, as a port handed over before would find no one.
    private static String topFrameScript(String token, String device, String ready) {
        return "if (window.top === window) {"
                + " const token = '" + token + "';"
                + " const ask = crypto.randomUUID();"
                + " Object.defineProperty(globalThis, '__crossbind_token', { value: token });"
                + " Object.defineProperty(globalThis, '__crossbind_device', { value: ((device) => (Object.freeze(device.os), Object.freeze(device)))("
                + device + ") });"
                + " Object.defineProperty(globalThis, '__crossbind_port', { value: new Promise((resolve) => {"
                + "  addEventListener('message', function handshake(event) {"
                + "   if (event.data !== 'crossbind:' + token + ':' + ask || !event.ports[0]) return;"
                + "   removeEventListener('message', handshake);"
                + "   resolve(event.ports[0]);"
                + "  });"
                + "  " + ready + ".postMessage(ask);"
                + " }) });"
                + "}";
    }

    // Where the app runs, as crossbind/app's device reads it from the page's start: a ChromeOS device a desktop, an
    // Android TV a tv, and one whose screen's shorter side has TABLET_WIDTH_DP a tablet, as the activity starts.
    private String deviceJson() {
        String arch = System.getProperty("os.arch", "");
        boolean isDesktop = getPackageManager().hasSystemFeature(PackageManager.FEATURE_PC);
        boolean isTv = getPackageManager().hasSystemFeature(PackageManager.FEATURE_LEANBACK);
        boolean isTablet = getResources().getConfiguration().smallestScreenWidthDp >= TABLET_WIDTH_DP;
        try {
            JSONObject os = new JSONObject().put("name", "Android").put("version", Build.VERSION.RELEASE).put("apiLevel", Build.VERSION.SDK_INT);
            return new JSONObject()
                    .put("platform", "android")
                    .put("arch", "aarch64".equals(arch) ? "arm64" : "x86_64".equals(arch) ? "x64" : arch.startsWith("arm") ? "arm" : arch)
                    .put("formFactor", isDesktop ? "desktop" : isTv ? "tv" : isTablet ? "tablet" : "phone")
                    .put("os", os)
                    .put("isVirtual", Build.HARDWARE.equals("ranchu") || Build.HARDWARE.equals("goldfish"))
                    .toString();
        } catch (JSONException impossible) {
            throw new IllegalStateException(impossible);
        }
    }

    private static String originOf(Uri url) {
        return url.getScheme() + "://" + url.getHost() + (url.getPort() == -1 ? "" : ":" + url.getPort());
    }

    // A page's URL, or the URL inside it where the page is a blob: document, which is of the origin of the page that made
    // it.
    private static Uri documentUriOf(String url) {
        return Uri.parse(url.startsWith("blob:") ? url.substring(5) : url);
    }

    // The origin of the document at a page's URL: a blob: URL's is the origin inside it, of the page that made it.
    private static String documentOriginOf(String url) {
        return originOf(documentUriOf(url));
    }

    // The page that asks, by its URL, from the WebView's two accounts of it, on the UI thread: the page it shows names the
    // page that is coming while a load the activity began is on its way, and its history's current page names where a
    // Back goes while one is. Of one origin, they are the page that asks; of two, it is one of them and the WebView does
    // not say which, so null refuses the request. A redirect of the top frame is that load's own, which the page shown
    // names; a frame's redirect is its frame's, and asks as any other request.
    private static String pageAsking(WebView view, WebResourceRequest request) {
        String shown = view.getUrl();
        WebHistoryItem item = view.copyBackForwardList().getCurrentItem();
        String current = item == null ? null : item.getUrl();
        if (shown == null) return current == null ? "" : current;
        boolean isTopRedirect = request.isRedirect() && request.isForMainFrame();
        if (current == null || isTopRedirect || documentOriginOf(shown).equals(documentOriginOf(current))) return shown;
        return null;
    }

    // Whether a URL is of a served origin's form, http://<name>.localhost, served or not.
    private static boolean isServedForm(Uri url) {
        String host = url.getHost();
        return "http".equals(url.getScheme()) && host != null && host.endsWith(".localhost") && url.getPort() == -1;
    }

    // "<id>|m|<message>" or "<id>|r|<query>", or as an ArrayBuffer "<header length><id>|<query>" and the bytes.
    private static void receive(WebMessagePortCompat from, WebMessageCompat message) {
        try {
            if (message.getType() == WebMessageCompat.TYPE_ARRAY_BUFFER) {
                byte[] frame = message.getArrayBuffer();
                int headerLength = (frame[0] & 255) | (frame[1] & 255) << 8 | (frame[2] & 255) << 16 | (frame[3] & 255) << 24;
                String header = new String(frame, 4, headerLength, StandardCharsets.UTF_8);
                int bar = header.indexOf('|');
                nativeFrame(callOf(from, header.substring(0, bar)), header.substring(bar + 1), frame, 4 + headerLength);
                return;
            }
            String data = message.getData();
            int bar = data.indexOf('|');
            int call = callOf(from, data.substring(0, bar));
            String rest = data.substring(bar + 3);
            if (data.charAt(bar + 1) == 'r') nativeResult(call, rest);
            else nativeMessage(call, rest.getBytes(StandardCharsets.UTF_8));
        } catch (RuntimeException malformed) {
            // Only the page's own code could send one in another form, which is no reason to end the app.
            Log.e(TAG, "a message on crossbind's port is in no form it takes", malformed);
        }
    }

    private static int callOf(WebMessagePortCompat port, String id) {
        int call = nextCall.getAndIncrement();
        calls.put(call, new Call(port, Integer.parseInt(id)));
        return call;
    }

    private final class PageClient extends WebViewClient {
        // The policy of the app's own documents: a frame of the app's own origins alone shows them, the dev server's page
        // among them during development.
        private final String frameAncestors;

        PageClient(String frameAncestors) {
            this.frameAncestors = frameAncestors;
        }

        // What the host's navigation rule loads goes on, what it refuses loads nothing, and the extension
        // page-navigation decides every other URL, as native code answers. A page of another origin gets no token, so
        // it reaches none of the app's functions. The page that asks is read from the WebView, as the host hears of a page
        // only after its first scripts may have asked.
        @Override
        public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
            Uri url = request.getUrl();
            String page = pageAsking(view, request);
            int answer = page == null ? REFUSE
                    : nativeNavigation(url.toString().getBytes(StandardCharsets.UTF_8), page.getBytes(StandardCharsets.UTF_8), request.isForMainFrame(), request.hasGesture());
            if (answer == LOAD) return false;
            if (answer == OUTSIDE) openOutside(url);
            return true;
        }

        private void openOutside(Uri url) {
            try {
                startActivity(new Intent(Intent.ACTION_VIEW, url));
            } catch (ActivityNotFoundException none) {
                Log.w(TAG, "nothing opens " + url);
            }
        }

        // A top frame's POST, which Android asks shouldOverrideUrlLoading nothing of, is decided on the UI thread all the
        // same, for the page that asks as pageAsking() reads it there, which the host may hear of only after the POST,
        // and for POST_ANSWER_MS at most: one not answered in time is refused.
        private int decidePost(WebView view, WebResourceRequest request, BiFunction<byte[], byte[], Integer> decide) {
            Uri url = request.getUrl();
            CompletableFuture<Integer> answer = new CompletableFuture<>();
            MAIN.post(() -> {
                String page = pageAsking(view, request);
                answer.complete(page == null ? REFUSE : decide.apply(url.toString().getBytes(StandardCharsets.UTF_8), page.getBytes(StandardCharsets.UTF_8)));
            });
            try {
                return answer.get(POST_ANSWER_MS, TimeUnit.MILLISECONDS);
            } catch (InterruptedException interrupted) {
                Thread.currentThread().interrupt();
            } catch (ExecutionException | TimeoutException unanswered) {
                Log.w(TAG, "crossbind: the UI thread gave no answer to a POST of " + url + " in " + POST_ANSWER_MS + " ms", unanswered);
            }
            return REFUSE;
        }

        // A top frame's POST toward an origin the host does not answer, which page-navigation decides as a link: one it
        // loads goes on to the network, one it opens outside opens there, and any other loads nothing.
        private WebResourceResponse askOfPost(WebView view, WebResourceRequest request) {
            int decided = decidePost(view, request, (address, page) -> nativeNavigation(address, page, true, request.hasGesture()));
            if (decided == LOAD) return null;
            if (decided == OUTSIDE) MAIN.post(() -> openOutside(request.getUrl()));
            return noContent();
        }

        // A server's ask for a name and password, which page-navigation answers; a cancel goes on without them, so the
        // page gets what the server answers to that. A certificate the system does not trust the WebView refuses
        // without asking, as Android asks of an app.
        @Override
        public void onReceivedHttpAuthRequest(WebView view, HttpAuthHandler handler, String host, String realm) {
            int id = nextAuthentication.getAndIncrement();
            authentications.put(id, handler);
            nativeHttpAuthentication(id, (host == null ? "" : host).getBytes(StandardCharsets.UTF_8),
                    (realm == null ? "" : realm).getBytes(StandardCharsets.UTF_8));
        }

        // The page's files and its extensions' URLs. Calls and their bytes travel over the port alone, which no other frame
        // holds. Android's WebView gives no request's body.
        @Override
        public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
            Uri url = request.getUrl();
            String host = url.getHost();
            boolean isApp = "https".equals(url.getScheme()) && HOST.equals(host);
            // Every one of http://<name>.localhost, served or not, as one of them would reach the device's port 80.
            boolean isServed = isServedForm(url);
            boolean isTopPost = request.isForMainFrame() && !"GET".equals(request.getMethod());
            if (!isApp && !isServed) return isTopPost ? askOfPost(view, request) : null;
            // A form's POST of the top frame toward the app's origin or a served one loads only what the rule loads by
            // itself: a page of another origin's, which the rule leaves to page-navigation, loads nothing as well.
            if (isTopPost && decidePost(view, request, (address, page) -> nativeLoads(address, page) ? LOAD : REFUSE) != LOAD) return noContent();
            String path = url.getEncodedPath() == null ? "/" : url.getEncodedPath();
            // The host decodes the path, as Uri does here.
            if (isApp && url.getPath() != null && url.getPath().startsWith("/b/")) return responseOf(404, "text/plain", new byte[0][], new byte[0], null, null);
            String query = url.getEncodedQuery();
            List<byte[]> headers = new ArrayList<>();
            for (Map.Entry<String, String> header : request.getRequestHeaders().entrySet()) {
                headers.add(header.getKey().getBytes(StandardCharsets.UTF_8));
                headers.add(header.getValue().getBytes(StandardCharsets.UTF_8));
            }
            WebResourceResponse response = nativeRequest(request.getMethod(), host, path, query == null ? "" : query, headers.toArray(new byte[0][]));
            return isApp ? framedByItsOwnOrigin(response, frameAncestors) : response;
        }

        // A page of the app's origins or of a served one asks for its port, which tells native code of it; a page of
        // another origin, which page-navigation loaded, asks for none.
        @Override
        public void onPageStarted(WebView view, String url, Bitmap favicon) {
            // The page before went, and so did its file input.
            filesGone((origin) -> true);
            if (url == null || isOwn(documentOriginOf(url))) return;
            nativeNewPage(url.getBytes(StandardCharsets.UTF_8));
            // A page of an origin that ended while it was on its way, which endOrigin() did not see, gives way to the
            // app's first page as well.
            if (isServedForm(documentUriOf(url))) {
                forgetsHistory = true;
                view.loadUrl(firstUrl);
            }
        }

        @Override
        public void doUpdateVisitedHistory(WebView view, String url, boolean isReload) {
            forgetHistory(url);
            matchBack();
        }

        // A WebView whose renderer ended, as the system ends one to reclaim its memory or as one crashes, shows nothing
        // more, and Android ends an app that keeps it: the activity is made anew instead, whose WebView loads the app's
        // first page. A started activity is made anew at once, its WebView going with it. One that is not, as while its
        // user is away, destroys its WebView at once, which nothing of the host's touches after, and is made anew as it
        // next starts, so that no page loads while it is away.
        @Override
        public boolean onRenderProcessGone(WebView view, RenderProcessGoneDetail detail) {
            long now = SystemClock.elapsedRealtime();
            boolean isAgain = renewedAt != null && now - renewedAt < RENDERER_AGAIN_MS;
            Log.w(TAG, "crossbind: the WebView's renderer " + (detail.didCrash() ? "crashed" : "ended")
                    + (isAgain ? " again within " + RENDERER_AGAIN_MS / 1000 + " s, which ends the app"
                            : isStarted ? ": the app's first page starts again" : ": the app's first page starts again as the activity starts"));
            if (isAgain) return false;
            renewedAt = now;
            ((ViewGroup) view.getParent()).removeView(view);
            if (isStarted) {
                makeAnew();
                return true;
            }
            view.destroy();
            webView = null;
            // Its history went with it, so Back is the system's own until then.
            releaseBack();
            isRendererGone = true;
            return true;
        }
    }

    // A new page replaced the one whose objects the module holds, and gets a port of its own: the old page's port is
    // closed, so an answer to a call it made goes nowhere.
    private void handOverPort(Uri origin, String ask) {
        if (port != null) close(port);
        port = null;
        String asking = originOf(origin);
        nativeNewPage((asking + "/").getBytes(StandardCharsets.UTF_8));
        // What the last page had yet to hand over went with it.
        for (Download pending : new ArrayList<>(downloads)) {
            if (pending.frame == null) notSaved(pending, "the page went away");
        }
        // The port comes with the token of the page's own origin; a page of a served origin that ended gets none.
        Served served = SERVED.get(asking);
        if (served == null && !origins.contains(asking)) return;
        String pageToken = served == null ? token : served.token;
        WebMessagePortCompat[] channel = WebViewCompat.createWebMessageChannel(webView);
        port = channel[0];
        port.setWebMessageCallback(ipc, new WebMessagePortCompat.WebMessageCallbackCompat() {
            @Override
            public void onMessage(WebMessagePortCompat from, WebMessageCompat message) {
                receive(from, message);
            }
        });
        WebViewCompat.postWebMessage(webView, new WebMessageCompat("crossbind:" + pageToken + ":" + ask, new WebMessagePortCompat[] {channel[1]}),
                origin);
    }

    // The page's dialogs, what it asks to use and its file inputs go to the Java of the extensions of their names,
    // page-dialogs, page-permissions and page-files; without one, the WebView does as it would. A frame of another
    // origin, which Android lets the page hold, gets no dialog and nothing it asks to use, as both would show under the
    // app's name, and a page that leaves does so without asking, as WKWebView's does.
    private final class PageChrome extends WebChromeClient {
        private final boolean isConsoleShown;

        PageChrome(boolean isConsoleShown) {
            this.isConsoleShown = isConsoleShown;
        }

        @Override
        public boolean onConsoleMessage(ConsoleMessage message) {
            if (!isConsoleShown) return true;
            int priority = switch (message.messageLevel()) {
                case ERROR -> Log.ERROR;
                case WARNING -> Log.WARN;
                default -> Log.INFO;
            };
            Log.println(priority, TAG, message.message());
            return true;
        }

        @Override
        public boolean onJsAlert(WebView view, String url, String message, JsResult result) {
            return pageDialog(url, Extension.PageDialog.Kind.ALERT, message, "", result);
        }

        @Override
        public boolean onJsConfirm(WebView view, String url, String message, JsResult result) {
            return pageDialog(url, Extension.PageDialog.Kind.CONFIRM, message, "", result);
        }

        @Override
        public boolean onJsPrompt(WebView view, String url, String message, String defaultValue, JsPromptResult result) {
            return pageDialog(url, Extension.PageDialog.Kind.PROMPT, message, defaultValue == null ? "" : defaultValue, result);
        }

        @Override
        public boolean onJsBeforeUnload(WebView view, String url, String message, JsResult result) {
            result.confirm();
            return true;
        }

        private boolean pageDialog(String url, Extension.PageDialog.Kind kind, String message, String defaultText, JsResult result) {
            String origin = url == null ? "" : documentOriginOf(url);
            if (!isOwn(origin)) {
                result.cancel();
                return true;
            }
            Extension owner = Extensions.ROLES.get("page-dialogs");
            if (owner == null) return false;
            Extension.PageDialog dialog = new Extension.PageDialog(kind, message == null ? "" : message, defaultText, result, roleOf(origin), labelOf(origin), origin);
            pageDialogs.removeIf(Extension.PageDialog::isAnswered);
            pageDialogs.add(dialog);
            ask("page-dialogs", () -> owner.onPageDialog(CrossbindActivity.this, dialog), dialog::cancel);
            return !dialog.isLeft();
        }

        @Override
        public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> files, FileChooserParams params) {
            Extension owner = Extensions.ROLES.get("page-files");
            if (owner == null) return false;
            String page = view.getUrl();
            String origin = page == null ? "" : documentOriginOf(page);
            Extension.FileInput input = new Extension.FileInput(params, files, roleOf(origin), origin);
            ask("page-files", () -> owner.onFileInput(CrossbindActivity.this, input), input::cancel);
            if (input.isLeft()) return false;
            if (pendingFiles != null) pendingFiles.cancel();
            pendingFiles = input;
            return true;
        }

        @Override
        public void onPermissionRequest(PermissionRequest request) {
            String origin = originOf(request.getOrigin());
            List<String> kinds = Arrays.stream(request.getResources())
                    .map((resource) -> PAGE_KINDS.getOrDefault(resource, "unknown")).collect(Collectors.toList());
            askPermission(kinds, origin, (isAllowed) -> {
                if (isAllowed) request.grant(request.getResources());
                else request.deny();
            });
        }

        @Override
        public void onGeolocationPermissionsShowPrompt(String origin, GeolocationPermissions.Callback callback) {
            askPermission(List.of("location"), originOf(Uri.parse(origin)), (isAllowed) -> callback.invoke(origin, isAllowed, false));
        }

        private void askPermission(List<String> kinds, String origin, Consumer<Boolean> answer) {
            Extension owner = Extensions.ROLES.get("page-permissions");
            boolean isListed = kinds.stream().allMatch((kind) -> isListed(kind));
            Extension.PagePermission request = new Extension.PagePermission(kinds, origin, isListed, answer, roleOf(origin));
            if (!isOwn(origin) || owner == null) {
                request.deny();
                return;
            }
            ask("page-permissions", () -> owner.onPagePermission(CrossbindActivity.this, request), request::deny);
        }

        // What the owner throws cancels the request, as in an extension's C++.
        private void ask(String role, Runnable hook, Runnable cancel) {
            try {
                hook.run();
            } catch (RuntimeException error) {
                Log.e(TAG, "crossbind: the holder of " + role + " failed on the page's request", error);
                cancel.run();
            }
        }
    }

    // An answer of the app's own origin, which a frame of another origin shows nothing of: the WebView asks the host of no
    // frame's first load, so the documents refuse such a frame themselves, as the host does on the other platforms. The
    // policy names the app's own origins, as during development the app's page is the dev server's.
    static WebResourceResponse framedByItsOwnOrigin(WebResourceResponse response, String frameAncestors) {
        if (response == null) return null;
        Map<String, String> fields = new HashMap<>();
        if (response.getResponseHeaders() != null) fields.putAll(response.getResponseHeaders());
        String name = "Content-Security-Policy";
        for (String given : fields.keySet()) {
            if (given.equalsIgnoreCase(name)) name = given;
        }
        String policy = fields.get(name);
        fields.put(name, policy == null ? frameAncestors : policy + ", " + frameAncestors);
        response.setResponseHeaders(fields);
        return response;
    }

    // An answer that loads nothing: a 204 leaves the page where it is.
    static WebResourceResponse noContent() {
        return responseOf(204, "text/plain", new byte[0][], new byte[0], null, null);
    }

    // The host's answer to a request: its headers' names and values in UTF-8, one after the other, and the body, or the
    // file, by its path in UTF-8, whose content is the body in its place, which the WebView reads as it takes it; range
    // is the request's Range header, or null.
    static WebResourceResponse responseOf(int status, String mime, byte[][] headers, byte[] body, byte[] file, byte[] range) {
        Map<String, String> fields = new HashMap<>();
        // A HEAD's length, the one header of the host's that names it, which the WebView takes from the stream instead,
        // as it would add its own beside it.
        String declared = null;
        for (int i = 0; i + 1 < headers.length; i += 2) {
            String name = new String(headers[i], StandardCharsets.UTF_8);
            String value = new String(headers[i + 1], StandardCharsets.UTF_8);
            if (name.equalsIgnoreCase("Content-Length")) declared = value;
            else fields.put(name, value);
        }
        InputStream data = new ByteArrayInputStream(body);
        long length = body.length;
        if (declared != null && file == null && body.length == 0) {
            try {
                length = Long.parseLong(declared);
            } catch (NumberFormatException none) {
                length = 0;
            }
        }
        if (file != null) {
            String path = new String(file, StandardCharsets.UTF_8);
            try {
                data = new FileInputStream(path);
                length = new File(path).length();
            } catch (FileNotFoundException gone) {
                byte[] missing = "crossbind: the file went away before it was read".getBytes(StandardCharsets.UTF_8);
                return responseOf(404, "text/plain; charset=utf-8", new byte[0][], missing, null, range);
            }
        }
        // The WebView measures a stream by its available(), which a FileInputStream gives of the file in an int.
        data = range == null ? new RangedStream(data, 0, length) : forRange(data, length, new String(range, StandardCharsets.UTF_8), status);
        String[] type = mime.split(";", 2);
        String charset = type.length > 1 && type[1].trim().startsWith("charset=") ? type[1].trim().substring("charset=".length()) : null;
        return new WebResourceResponse(type[0].trim(), charset, status, reasonOf(status), fields, data);
    }

    private static final Pattern SINGLE_RANGE = Pattern.compile("^\\s*bytes\\s*=\\s*(\\d*)\\s*-\\s*(\\d*)\\s*$");

    // The WebView takes a request's one Range to any stream that answers it, as a server would to its whole body: it
    // skips the stream to the range's first byte, takes the range's length for the body's and reads on to the stream's
    // end. A 206 of the host's, a failure and a body that ends before the range starts are the answer itself, so their
    // stream starts with that many bytes of nothing, which the WebView skips; another's ends where the range does. The
    // last n bytes the WebView finds itself. It measures in an int, so a file of 2 GiB or more fails it.
    private static InputStream forRange(InputStream body, long length, String range, int status) {
        Matcher match = SINGLE_RANGE.matcher(range);
        if (!match.matches() || match.group(1).isEmpty()) return new RangedStream(body, 0, length);
        try {
            long first = Long.parseLong(match.group(1));
            long end = Math.min(match.group(2).isEmpty() ? Long.MAX_VALUE : Long.parseLong(match.group(2)), Long.MAX_VALUE - 1);
            if (end < first) return new RangedStream(body, 0, length);
            boolean isAnswer = status == 206 || status >= 400 || length <= first;
            return new RangedStream(body, isAnswer ? first : 0, isAnswer ? Math.min(length, end - first + 1) : Math.min(length, end + 1));
        } catch (NumberFormatException tooLarge) {
            return new RangedStream(body, 0, length);
        }
    }

    // A body after so many bytes of nothing, which a skip passes, up to a length.
    private static final class RangedStream extends InputStream {
        private final InputStream body;
        private long nothing;
        private long left;

        RangedStream(InputStream body, long nothing, long left) {
            this.body = body;
            this.nothing = nothing;
            this.left = left;
        }

        // An empty body has nothing for the WebView to measure a range against.
        @Override
        public int available() {
            if (left == 0) return 0;
            return (int) Math.min(Integer.MAX_VALUE, nothing + left);
        }

        @Override
        public long skip(long count) throws IOException {
            long skipped = Math.min(count, nothing);
            nothing -= skipped;
            if (skipped < count && nothing == 0 && left > 0) {
                long more = body.skip(Math.min(count - skipped, left));
                left -= more;
                skipped += more;
            }
            return skipped;
        }

        @Override
        public int read() throws IOException {
            byte[] one = new byte[1];
            return read(one, 0, 1) == 1 ? one[0] & 255 : -1;
        }

        @Override
        public int read(byte[] into, int offset, int count) throws IOException {
            if (nothing > 0) {
                int zeros = (int) Math.min(count, nothing);
                Arrays.fill(into, offset, offset + zeros, (byte) 0);
                nothing -= zeros;
                return zeros;
            }
            if (left == 0) return -1;
            int read = body.read(into, offset, (int) Math.min(count, left));
            if (read > 0) left -= read;
            return read;
        }

        @Override
        public void close() throws IOException {
            body.close();
        }
    }

    // WebResourceResponse takes no empty reason.
    private static String reasonOf(int status) {
        switch (status) {
            case 200: return "OK";
            case 204: return "No Content";
            case 206: return "Partial Content";
            case 400: return "Bad Request";
            case 403: return "Forbidden";
            case 404: return "Not Found";
            case 405: return "Method Not Allowed";
            case 416: return "Range Not Satisfiable";
            case 500: return "Internal Server Error";
            default: return status < 400 ? "OK" : "Error";
        }
    }

    // The module reads the app's files from disk, so they are copied out of the APK once per install, where no backup
    // takes them.
    private File installFiles() {
        File dir = new File(getNoBackupFilesDir(), "app");
        File stamp = new File(dir, ".installed");
        try {
            String install = String.valueOf(getPackageManager()
                    .getPackageInfo(getPackageName(), 0).lastUpdateTime);
            if (stamp.exists() && install.equals(new String(Files.readAllBytes(stamp.toPath()), StandardCharsets.UTF_8))) return dir;
            delete(dir);
            copyAssets("app", dir);
            Files.write(stamp.toPath(), install.getBytes(StandardCharsets.UTF_8));
            return dir;
        } catch (IOException | PackageManager.NameNotFoundException error) {
            throw new IllegalStateException("crossbind: cannot install the app's files: " + error.getMessage(), error);
        }
    }

    private void copyAssets(String path, File to) throws IOException {
        String[] names = getAssets().list(path);
        if (names == null || names.length == 0) {
            to.getParentFile().mkdirs();
            try (InputStream in = getAssets().open(path)) {
                Files.copy(in, to.toPath());
            }
            return;
        }
        for (String name : names) copyAssets(path + "/" + name, new File(to, name));
    }

    private static void delete(File file) {
        File[] children = file.listFiles();
        if (children != null) for (File child : children) delete(child);
        file.delete();
    }
}

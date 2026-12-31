import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

// Only the API touched by the Android entry points. Harness.java controls
// lifecycle order, intent delivery, package features and the UI queue.
const stubs = {
    'org.json.JSONObject': 'class JSONObject {}',
    'android.os.Bundle': 'class Bundle {}',
    'android.os.Build': `class Build {
        public static final String MANUFACTURER = "Oculus";
        public static class VERSION { public static int SDK_INT = 34; }
        public static class VERSION_CODES { public static final int TIRAMISU = 33; }
    }`,
    'android.content.ComponentName': 'class ComponentName { public ComponentName(Object panel, Class<?> type) {} }',
    'android.content.pm.PackageManager': `class PackageManager {
        public boolean hybrid;
        public final java.util.Set<String> features = new java.util.HashSet<>();
        public static class NameNotFoundException extends Exception {}
        public void getActivityInfo(android.content.ComponentName type, int flags) throws NameNotFoundException {
            if (!hybrid) throw new NameNotFoundException();
        }
        public boolean hasSystemFeature(String name) { return features.contains(name); }
    }`,
    'android.content.Intent': `class Intent {
        public static final String ACTION_MAIN = "main", CATEGORY_HOME = "home";
        public static final int FLAG_ACTIVITY_NEW_TASK = 1, FLAG_ACTIVITY_SINGLE_TOP = 2, FLAG_ACTIVITY_REORDER_TO_FRONT = 4;
        public String action, category, extra;
        public int flags;
        public Class<?> target;
        public Object data;
        public Intent(Object sender, Class<?> type) { target = type; }
        public Intent(String name) { action = name; }
        public Intent setAction(String name) { action = name; return this; }
        public Intent addCategory(String name) { category = name; return this; }
        public Intent addFlags(int value) { flags |= value; return this; }
        public Intent putExtra(String key, Object value) { extra = key; data = value; return this; }
        public long getLongExtra(String key, long fallback) { return key.equals(extra) ? (long)data : fallback; }
    }`,
    'android.app.PendingIntent': `class PendingIntent {
        public static final int FLAG_ONE_SHOT = 1, FLAG_IMMUTABLE = 2, FLAG_CANCEL_CURRENT = 4;
        public static PendingIntent getActivity(Activity caller, int code, android.content.Intent intent, int flags) {
            assert intent.flags == 7 && flags == 7;
            return new PendingIntent();
        }
    }`,
    'android.window.OnBackInvokedCallback': 'interface OnBackInvokedCallback { void onBackInvoked(); }',
    'android.window.OnBackInvokedDispatcher': `class OnBackInvokedDispatcher {
        public static final int PRIORITY_DEFAULT = 0;
        public OnBackInvokedCallback callback;
        public void registerOnBackInvokedCallback(int priority, OnBackInvokedCallback cb) { callback = cb; }
        public void unregisterOnBackInvokedCallback(OnBackInvokedCallback cb) { assert callback == cb; callback = null; }
    }`,
    'android.app.Activity': `class Activity {
        public static final java.util.concurrent.LinkedBlockingQueue<Runnable> ui = new java.util.concurrent.LinkedBlockingQueue<>();
        public final android.content.pm.PackageManager packages = new android.content.pm.PackageManager();
        public final android.window.OnBackInvokedDispatcher back = new android.window.OnBackInvokedDispatcher();
        public boolean removed, returnedHome, finishing, destroyed;
        public android.content.Intent intent;
        public android.content.pm.PackageManager getPackageManager() { return packages; }
        public android.window.OnBackInvokedDispatcher getOnBackInvokedDispatcher() {
            assert android.os.Build.VERSION.SDK_INT >= 33 : "Android 12 has no dispatcher";
            return back;
        }
        public void onBackPressed() {}
        public android.content.Intent getIntent() { return intent; }
        public void setIntent(android.content.Intent request) { intent = request; }
        public void runOnUiThread(Runnable work) { ui.add(work); }
        public void startActivity(android.content.Intent request) {
            assert request.category.equals("home") && request.extra.equals("extra_launch_in_home_pending_intent");
            returnedHome = true;
        }
        public void finishAndRemoveTask() { assert !removed; finishing = removed = true; }
        public boolean isFinishing() { return finishing; }
        public boolean isDestroyed() { return destroyed; }
        public void finish() { finishing = true; }
        protected void onCreate(android.os.Bundle state) {}
        protected void onResume() {}
        protected void onPause() {}
        protected void onDestroy() { destroyed = true; }
    }`,
    'dev.crossbind.app.ExtensionHost': 'interface ExtensionHost { android.app.Activity activity(); }',
    'dev.crossbind.app.Extension': `interface Extension {
        interface Call { void reject(String reason); void resolve(Object value); }
        void onResume(ExtensionHost host);
        void onPause(ExtensionHost host);
        void onDestroy(ExtensionHost host);
        void call(ExtensionHost host, String function, org.json.JSONObject options, Call call);
    }`,
};

test('hybrid Android XR enters only on request and returns to its existing panel', { skip: process.platform === 'win32' }, t => {
    const java = spawnSync('java', ['-XshowSettings:properties', '-version'], { encoding: 'utf8' });
    const home = java.stderr?.match(/java\.home = (.+)/)?.[1]?.trim();
    if (!home || !existsSync(join(home, 'include/jni.h'))) return t.skip('requires a JDK');
    const directory = mkdtempSync(join(import.meta.dirname, '.hybrid-test-'));
    t.after(() => rmSync(directory, { recursive: true, force: true }));
    const sources = Object.entries(stubs).map(([name, source]) => {
        const split = name.lastIndexOf('.');
        const path = join(directory, name.slice(split + 1) + '.java');
        writeFileSync(path, 'package ' + name.slice(0, split) + '; public ' + source);
        return path;
    });
    const run = (cmd, args) => execFileSync(cmd, args, { cwd: import.meta.dirname, timeout: 30000 });
    const xr = '../android/java/dev/crossbind/extension/openxr/';
    run(join(home, 'bin/javac'), ['-d', directory, ...sources, xr + 'OpenXR.java', xr + 'ImmersiveActivity.java',
        '../../app/android/app/src/main/java/dev/crossbind/app/BackHolder.java', 'Harness.java']);
    const library = join(directory, 'hybrid.so');
    run(process.env.CXX || 'clang++', [
        '-std=c++20', '-pthread', '-I../native', '-I../../app/cpp/include', '-I../../app/third_party/jsi/include',
        '-I../../../core/embind-jsi/cpp/src', '-Ibridge-fixture', '-I' + join(home, 'include'), '-I' + join(home, 'include', process.platform),
        '-ffunction-sections', '-fdata-sections', '-fvisibility=hidden', '-fvisibility-inlines-hidden', '-fPIC',
        ...(process.platform === 'darwin' ? ['-dynamiclib', '-Wl,-dead_strip'] : ['-shared', '-Wl,--gc-sections']),
        'hybrid.cpp', '-o', library,
    ]);
    run(join(home, 'bin/java'), ['-ea', '-Xcheck:jni', '-cp', directory, 'dev.crossbind.extension.openxr.Harness', library]);
});

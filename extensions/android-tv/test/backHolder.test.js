import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';

const HOLDER = join(import.meta.dirname, '../../app/android/app/src/main/java/dev/crossbind/app/BackHolder.java');
// Android 12, which has no dispatcher of its own.
const sources = {
    Build: 'package android.os; public class Build { public static class VERSION { public static int SDK_INT = 31; } public static class VERSION_CODES { public static final int TIRAMISU = 33; } }',
    OnBackInvokedCallback: 'package android.window; public interface OnBackInvokedCallback { void onBackInvoked(); }',
    OnBackInvokedDispatcher: `package android.window; public interface OnBackInvokedDispatcher {
        void registerOnBackInvokedCallback(int priority, OnBackInvokedCallback callback);
        void unregisterOnBackInvokedCallback(OnBackInvokedCallback callback);
    }`,
    Activity: 'package android.app; public class Activity { public android.window.OnBackInvokedDispatcher getOnBackInvokedDispatcher() { throw new AssertionError(); } }',
    Harness: `package dev.crossbind.app;
    import android.app.Activity;
    public class Harness {
        static String heard = "";
        static BackHolder hold(Activity activity, int priority, String name) { return BackHolder.hold(activity, priority, () -> heard = name); }
        static void back(Activity activity, String expected) {
            heard = "";
            assert BackHolder.isTaken(activity) == !expected.isEmpty() : expected;
            assert heard.equals(expected) : heard + " heard it, not " + expected;
        }
        public static void main(String[] args) {
            Activity gone = new Activity(), kept = new Activity();
            back(gone, "");
            hold(gone, BackHolder.PRIORITY_DEFAULT, "page");
            BackHolder overlay = hold(gone, BackHolder.PRIORITY_OVERLAY, "preview");
            hold(gone, BackHolder.PRIORITY_DEFAULT, "newer");
            hold(kept, BackHolder.PRIORITY_DEFAULT, "other");
            back(gone, "preview");
            overlay.release();
            back(gone, "newer");
            BackHolder.releaseAll(gone);
            back(gone, "");
            back(kept, "other");
        }
    }`,
};

test('Back on Android 12 goes to its newest holder of the highest priority, and none outlives its activity', t => {
    const java = spawnSync('java', ['-XshowSettings:properties', '-version'], { encoding: 'utf8' });
    const home = java.stderr?.match(/java\.home = (.+)/)?.[1]?.trim();
    const javac = home && join(home, 'bin', process.platform === 'win32' ? 'javac.exe' : 'javac');
    if (!javac || !existsSync(javac)) return t.skip('requires a JDK');
    const directory = mkdtempSync(join(tmpdir(), 'crossbind-back-'));
    t.after(() => rmSync(directory, { recursive: true, force: true }));
    const files = Object.entries(sources).map(([name, source]) => {
        const file = join(directory, `${name}.java`);
        writeFileSync(file, source);
        return file;
    });
    execFileSync(javac, ['-d', directory, ...files, HOLDER], { timeout: 60000 });
    execFileSync('java', ['-ea', '-cp', directory, 'dev.crossbind.app.Harness'], { timeout: 30000 });
});

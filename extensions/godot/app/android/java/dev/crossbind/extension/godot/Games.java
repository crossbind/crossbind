package dev.crossbind.extension.godot;

import android.app.Activity;
import android.app.ActivityManager;
import android.app.ActivityManager.RunningAppProcessInfo;
import android.app.ApplicationExitInfo;
import android.content.Context;
import android.content.Intent;
import android.os.Build;
import android.os.Process;
import android.util.Log;
import dev.crossbind.app.Extension;
import dev.crossbind.app.ExtensionHost;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;
import org.json.JSONObject;

// Opens a game in GameActivity, whose process ends with the game. The engine finds the game's files in the app's own, as
// boot.gd reads them.
public final class Games implements Extension {
    static final String TAG = "crossbind.godot";
    static final String VR = "vr";
    private static final String PROCESS = ":game";
    private static final String PACK = "game.pck";
    // A Quest declares the second alone.
    private static final List<String> HEADSET = List.of("android.hardware.vr.headtracking", "oculus.hardware.standalone_vr");
    private static final int LOG_LINES = 300;

    @Override
    public void call(ExtensionHost host, String function, JSONObject options, Call call) {
        Activity activity = host.activity();
        switch (function) {
            case "part" -> part(activity, options, call);
            case "play" -> play(activity, options, call);
            case "report" -> inBackground(call, () -> call.resolve(report(activity)));
            default -> call.reject("crossbind: godot has no Java function " + function);
        }
    }

    // The first part of a game's pack takes the last game's place, and each other one goes to its end.
    private static void part(Activity activity, JSONObject options, Call call) {
        boolean isFirst = options.optInt("part") == 0;
        if (isFirst) endGame(activity);
        inBackground(call, () -> {
            try (FileOutputStream out = new FileOutputStream(new File(folderOf(activity), PACK), !isFirst)) {
                out.write((byte[]) options.opt("bytes"));
            }
            call.resolve(null);
        });
    }

    // Without a game's settings the engine opens the scene it starts with, which it does where there is no pack.
    private static void play(Activity activity, JSONObject options, Call call) {
        boolean isVR = options.optBoolean(VR);
        if (isVR && HEADSET.stream().noneMatch(activity.getPackageManager()::hasSystemFeature)) {
            call.reject("crossbind: a Godot game opens in VR, on a headset with head tracking.");
            return;
        }
        endGame(activity);
        inBackground(call, () -> {
            File folder = folderOf(activity);
            if (options.isNull("settings")) write(new File(folder, PACK), null);
            write(new File(folder, "game.cfg"), bytesOf(options, "settings"));
            write(new File(folder, "openxr_action_map.tres"), bytesOf(options, "actions"));
            activity.runOnUiThread(() -> {
                try {
                    activity.startActivity(new Intent(activity, GameActivity.class).setAction(Intent.ACTION_MAIN)
                        .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TASK).putExtra(VR, isVR));
                    call.resolve(null);
                } catch (RuntimeException error) {
                    call.reject("crossbind: the game did not open: " + error.getMessage());
                }
            });
        });
    }

    private static File folderOf(Context context) throws IOException {
        File folder = new File(context.getFilesDir(), "godot");
        if (!folder.isDirectory() && !folder.mkdirs()) throw new IOException("cannot make " + folder);
        return folder;
    }

    private interface Work {
        void run() throws IOException;
    }

    private static void inBackground(Call call, Work work) {
        new Thread(() -> {
            try {
                work.run();
            } catch (IOException | RuntimeException error) {
                Log.e(TAG, "a call failed", error);
                call.reject("crossbind: " + error.getMessage());
            }
        }, TAG).start();
    }

    private static byte[] bytesOf(JSONObject options, String key) {
        return options.isNull(key) ? null : options.optString(key).getBytes(StandardCharsets.UTF_8);
    }

    // A file the game does not have is the last game's.
    private static void write(File file, byte[] bytes) throws IOException {
        if (bytes == null) {
            if (file.exists() && !file.delete()) throw new IOException("cannot remove " + file);
            return;
        }
        try (FileOutputStream out = new FileOutputStream(file)) {
            out.write(bytes);
        }
    }

    // An engine that runs takes no other game.
    private static void endGame(Context context) {
        List<RunningAppProcessInfo> running = context.getSystemService(ActivityManager.class).getRunningAppProcesses();
        if (running == null) return;
        running.stream().filter(one -> one.processName.endsWith(PROCESS)).forEach(one -> Process.killProcess(one.pid));
    }

    // How the last game ended and what it logged, for its user to send on: the system keeps both past the game's process.
    private static String report(Context context) throws IOException {
        List<String> lines = new ArrayList<>();
        lines.add(Build.MANUFACTURER + " " + Build.MODEL + ", " + Build.DISPLAY + ", Android " + Build.VERSION.RELEASE);
        ApplicationExitInfo ended = context.getSystemService(ActivityManager.class).getHistoricalProcessExitReasons(null, 0, 0)
            .stream().filter(one -> one.getProcessName().endsWith(PROCESS)).findFirst().orElse(null);
        if (ended == null) {
            lines.add("No game has ended here yet.");
            return String.join("\n", lines);
        }
        lines.add("Ended: " + ended);
        java.lang.Process log = new ProcessBuilder("logcat", "-d", "-v", "time", "-t", String.valueOf(LOG_LINES), "--pid=" + ended.getPid())
            .redirectErrorStream(true).start();
        try (InputStream in = log.getInputStream()) {
            lines.add(new String(in.readAllBytes(), StandardCharsets.UTF_8));
        }
        return String.join("\n", lines);
    }
}

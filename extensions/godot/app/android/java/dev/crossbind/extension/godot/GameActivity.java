package dev.crossbind.extension.godot;

import android.app.PendingIntent;
import android.content.Intent;
import dev.crossbind.app.CrossbindActivity;
import java.util.ArrayList;
import java.util.List;
import org.godotengine.godot.Godot;
import org.godotengine.godot.GodotActivity;

public final class GameActivity extends GodotActivity {
    private boolean isVR() {
        return getIntent().getBooleanExtra(Games.VR, true);
    }

    @Override
    public List<String> getCommandLine() {
        List<String> line = new ArrayList<>(super.getCommandLine());
        line.addAll(isVR() ? List.of("--xr_mode_openxr", "--fullscreen") : List.of("--xr-mode", "off", "--", "--flat"));
        return line;
    }

    // A headset's user comes back to the window the game opened from through Horizon Home, as from ImmersiveActivity of
    // @crossbind/extension-openxr.
    @Override
    public void onGodotForceQuit(Godot instance) {
        if (isVR()) {
            Intent window = new Intent(this, CrossbindActivity.class).setAction(Intent.ACTION_MAIN)
                .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_REORDER_TO_FRONT);
            PendingIntent open = PendingIntent.getActivity(this, 0, window,
                PendingIntent.FLAG_CANCEL_CURRENT | PendingIntent.FLAG_ONE_SHOT | PendingIntent.FLAG_IMMUTABLE);
            startActivity(new Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_HOME)
                .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK).putExtra("extra_launch_in_home_pending_intent", open));
        }
        super.onGodotForceQuit(instance);
    }
}

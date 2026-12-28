package dev.crossbind.wear;

import android.app.Activity;
import android.os.Bundle;
import android.util.TypedValue;
import android.view.Gravity;
import android.widget.Button;
import android.widget.FrameLayout;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public final class MainActivity extends Activity {
    private final ExecutorService worker = Executors.newSingleThreadExecutor();
    private Button button;
    private int laps;

    @Override protected void onCreate(Bundle state) {
        super.onCreate(state);
        laps = state == null ? 0 : state.getInt("laps");
        button = new Button(this);
        button.setAllCaps(false);
        button.setAutoSizeTextTypeUniformWithConfiguration(12, 24, 1, TypedValue.COMPLEX_UNIT_SP);
        button.setTextColor(0xff101d2b);
        button.setBackgroundColor(0xffbdf6cd);
        button.setOnClickListener(view -> count(1));
        // A centred square narrower than diameter / sqrt(2) fits inside a round display.
        FrameLayout screen = new FrameLayout(this);
        screen.addView(button, new FrameLayout.LayoutParams(1, 1, Gravity.CENTER));
        screen.addOnLayoutChangeListener((view, x, y, right, bottom, ox, oy, or, ob) -> {
            int side = (int) (Math.min(right - x, bottom - y) * .68);
            if (button.getWidth() != side) button.setLayoutParams(new FrameLayout.LayoutParams(side, side, Gravity.CENTER));
        });
        setContentView(screen);
        count(0);
    }

    private void count(int delta) {
        button.setEnabled(false);
        int current = laps;
        worker.execute(() -> {
            try {
                int next = Counter.step(current, delta);
                runOnUiThread(() -> {
                    if (isDestroyed()) return;
                    laps = next;
                    button.setText(laps + (laps == 1 ? " lap\n" : " laps\n") + (laps == 99 ? "Tap to reset" : "Tap to add"));
                    button.setEnabled(true);
                });
            } catch (RuntimeException | LinkageError error) {
                runOnUiThread(() -> {
                    if (!isDestroyed()) button.setText("Counter unavailable");
                });
            }
        });
    }

    @Override protected void onSaveInstanceState(Bundle state) {
        super.onSaveInstanceState(state);
        state.putInt("laps", laps);
    }

    @Override protected void onDestroy() {
        worker.shutdown();
        super.onDestroy();
    }
}

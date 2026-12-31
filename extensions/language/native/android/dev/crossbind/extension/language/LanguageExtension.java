package dev.crossbind.extension.language;

import android.app.Activity;
import android.app.LocaleManager;
import android.content.ComponentCallbacks;
import android.content.Context;
import android.content.SharedPreferences;
import android.content.res.Configuration;
import android.content.res.Resources;
import android.os.Build;
import android.os.LocaleList;

import dev.crossbind.app.Extension;
import dev.crossbind.app.ExtensionHost;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

import org.json.JSONObject;

// The app's language in Android's own setting of it, which Android's settings show and change as well. Android 12 has no
// such setting, so the app keeps the choice there and sets its window to it, for what is not the page's.
public final class LanguageExtension implements Extension {
    private static final boolean HAS_SETTING = Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU;
    private static final String KEPT = "crossbind.language";

    @Override
    public void onCreate(ExtensionHost host) {
        if (HAS_SETTING) return;
        Activity activity = host.activity();
        show(activity);
        // A turned screen brings the system's language back.
        activity.registerComponentCallbacks(new ComponentCallbacks() {
            @Override public void onConfigurationChanged(Configuration changed) {
                activity.getWindow().getDecorView().post(() -> show(activity));
            }

            @Override public void onLowMemory() {}
        });
    }

    @Override
    public void call(ExtensionHost host, String function, JSONObject options, Call call) {
        Activity activity = host.activity();
        boolean isChoice = "choose".equals(function);
        LocaleList preferred, chosen;
        if (HAS_SETTING) {
            LocaleManager manager = activity.getSystemService(LocaleManager.class);
            if (isChoice) manager.setApplicationLocales(LocaleList.forLanguageTags(options.optString("language")));
            preferred = manager.getSystemLocales();
            chosen = manager.getApplicationLocales();
        } else {
            if (isChoice) {
                keptBy(activity).edit().putString(KEPT, options.optString("language")).apply();
                show(activity);
            }
            preferred = Resources.getSystem().getConfiguration().getLocales();
            chosen = chosenIn(activity);
        }
        call.resolve(new JSONObject(Map.of("preferred", tagsOf(preferred), "chosen", chosen.isEmpty() ? "" : chosen.get(0).toLanguageTag())));
    }

    private static SharedPreferences keptBy(Activity activity) {
        return activity.getSharedPreferences(KEPT, Context.MODE_PRIVATE);
    }

    private static LocaleList chosenIn(Activity activity) {
        return LocaleList.forLanguageTags(keptBy(activity).getString(KEPT, ""));
    }

    @SuppressWarnings("deprecation")
    private static void show(Activity activity) {
        LocaleList chosen = chosenIn(activity);
        Resources resources = activity.getResources();
        Configuration configuration = new Configuration(resources.getConfiguration());
        configuration.setLocales(chosen.isEmpty() ? Resources.getSystem().getConfiguration().getLocales() : chosen);
        resources.updateConfiguration(configuration, resources.getDisplayMetrics());
        activity.getWindow().getDecorView().setLayoutDirection(configuration.getLayoutDirection());
    }

    private static List<String> tagsOf(LocaleList locales) {
        List<String> tags = new ArrayList<>();
        for (int i = 0; i < locales.size(); i += 1) tags.add(locales.get(i).toLanguageTag());
        return tags;
    }
}

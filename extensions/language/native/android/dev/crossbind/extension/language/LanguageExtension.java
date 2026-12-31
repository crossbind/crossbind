package dev.crossbind.extension.language;

import android.app.LocaleManager;
import android.os.Build;
import android.os.LocaleList;

import dev.crossbind.app.Extension;
import dev.crossbind.app.ExtensionHost;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

import org.json.JSONObject;

// The app's language in Android's own setting of it, which Android's settings show and change as well.
public final class LanguageExtension implements Extension {
    @Override
    public void call(ExtensionHost host, String function, JSONObject options, Call call) {
        // Android 12 has no setting of an app's language: the page keeps the choice itself.
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.TIRAMISU) {
            call.resolve(new JSONObject());
            return;
        }
        LocaleManager manager = host.activity().getSystemService(LocaleManager.class);
        if ("choose".equals(function)) manager.setApplicationLocales(LocaleList.forLanguageTags(options.optString("language")));
        List<String> chosen = tagsOf(manager.getApplicationLocales());
        call.resolve(new JSONObject(Map.of("preferred", tagsOf(manager.getSystemLocales()), "chosen", chosen.isEmpty() ? "" : chosen.get(0))));
    }

    private static List<String> tagsOf(LocaleList locales) {
        List<String> tags = new ArrayList<>();
        for (int i = 0; i < locales.size(); i += 1) tags.add(locales.get(i).toLanguageTag());
        return tags;
    }
}

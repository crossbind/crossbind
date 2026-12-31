package dev.crossbind.extension.preview;

import java.util.HashMap;
import java.util.Iterator;
import java.util.List;
import java.util.Map;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

import org.json.JSONException;
import org.json.JSONObject;

// The Java's words in the language the app's page shows, as words.cpp has the native code's.
final class Words {
    private static final Pattern PLACE = Pattern.compile("\\{(\\w+)\\}");
    private static volatile Map<String, String> words = Map.of();

    private Words() {
    }

    static void keep(JSONObject given) throws JSONException {
        Map<String, String> kept = new HashMap<>();
        for (Iterator<String> each = given.keys(); each.hasNext();) {
            String english = each.next();
            kept.put(english, given.getString(english));
        }
        words = Map.copyOf(kept);
    }

    static String said(String english) {
        return said(english, Map.of());
    }

    static String said(String english, Map<String, String> values) {
        Matcher place = PLACE.matcher(words.getOrDefault(english, english));
        // Android 14 is the first whose replaceAll() takes a function.
        StringBuffer said = new StringBuffer();
        while (place.find()) place.appendReplacement(said, Matcher.quoteReplacement(values.getOrDefault(place.group(1), place.group())));
        return place.appendTail(said).toString();
    }

    static String saidList(List<String> items) {
        String list = items.get(0);
        for (int i = 1; i < items.size(); i += 1) {
            String text = i + 1 == items.size() ? "{list} and {item}" : "{list}, {item}";
            list = said(text, Map.of("list", list, "item", items.get(i)));
        }
        return list;
    }
}

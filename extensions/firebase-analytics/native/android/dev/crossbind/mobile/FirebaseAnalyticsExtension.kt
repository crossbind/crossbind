package dev.crossbind.mobile

import dev.crossbind.app.Extension
import dev.crossbind.app.ExtensionHost
import org.json.JSONObject
import com.google.firebase.analytics.FirebaseAnalytics
import com.google.firebase.FirebaseApp
import android.os.Bundle

class FirebaseAnalyticsExtension : Extension {
    override fun call(host: ExtensionHost, function: String, options: JSONObject, call: Extension.Call) {
        FirebaseApp.getInstance()
        val analytics = FirebaseAnalytics.getInstance(host.activity())
        when (function) {
            "setEnabled" -> analytics.setAnalyticsCollectionEnabled(options.getBoolean("enabled"))
            "setUserId" -> analytics.setUserId(options.getString("userId"))
            "logEvent" -> {
                val bundle = Bundle()
                val params = options.optJSONObject("params")
                params?.keys()?.forEach { key ->
                    when (val value = params.get(key)) {
                        is Number -> bundle.putDouble(key, value.toDouble())
                        is String -> bundle.putString(key, value)
                    }
                }
                analytics.logEvent(options.getString("name"), bundle)
            }
        }
        call.resolve(null)
    }
}

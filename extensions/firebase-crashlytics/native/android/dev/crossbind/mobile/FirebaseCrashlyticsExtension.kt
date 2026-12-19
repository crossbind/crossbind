package dev.crossbind.mobile

import dev.crossbind.app.Extension
import dev.crossbind.app.ExtensionHost
import org.json.JSONObject
import com.google.firebase.crashlytics.FirebaseCrashlytics

class FirebaseCrashlyticsExtension : Extension {
    override fun call(host: ExtensionHost, function: String, options: JSONObject, call: Extension.Call) {
        val crashes = FirebaseCrashlytics.getInstance()
        when (function) {
            "log" -> crashes.log(options.getString("message"))
            "recordError" -> crashes.recordException(Exception(options.getString("message")))
            "setEnabled" -> crashes.setCrashlyticsCollectionEnabled(options.getBoolean("enabled"))
            "setUserId" -> crashes.setUserId(options.getString("userId"))
        }
        call.resolve(null)
    }
}

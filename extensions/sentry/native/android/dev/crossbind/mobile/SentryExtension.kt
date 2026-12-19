package dev.crossbind.mobile

import dev.crossbind.app.Extension
import dev.crossbind.app.ExtensionHost
import org.json.JSONObject
import io.sentry.Sentry
import io.sentry.android.core.SentryAndroid

class SentryExtension : Extension {
    override fun call(host: ExtensionHost, function: String, options: JSONObject, call: Extension.Call) {
        when (function) {
            "initialize" -> {
                SentryAndroid.init(host.activity().applicationContext) { it.dsn = options.getString("dsn") }
                call.resolve(null)
            }
            "captureMessage" -> call.resolve(Sentry.captureMessage(options.getString("message")).toString())
            "captureException" -> call.resolve(Sentry.captureException(Exception(options.getString("message"))).toString())
        }
    }
}

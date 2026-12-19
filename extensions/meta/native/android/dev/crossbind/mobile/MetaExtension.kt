package dev.crossbind.mobile

import dev.crossbind.app.Extension
import dev.crossbind.app.ExtensionHost
import org.json.JSONObject
import com.facebook.FacebookSdk
import com.facebook.appevents.AppEventsLogger
import android.os.Bundle

class MetaExtension : Extension {
    companion object {
        private var logger: AppEventsLogger? = null
    }

    override fun call(host: ExtensionHost, function: String, options: JSONObject, call: Extension.Call) {
        if (function == "initialize") {
            FacebookSdk.setApplicationId(options.getString("appId"))
            FacebookSdk.setClientToken(options.getString("clientToken"))
            FacebookSdk.sdkInitialize(host.activity().applicationContext)
            FacebookSdk.fullyInitialize()
            logger = AppEventsLogger.newLogger(host.activity().applicationContext)
            return call.resolve(null)
        }
        val sdk = checkNotNull(logger) { "Initialize Meta first" }
        if (function == "flush") sdk.flush()
        else {
            val params = Bundle()
            options.optJSONObject("params")?.let { values ->
                for (key in values.keys()) {
                    val value = values.get(key)
                    if (value is Number) params.putDouble(key, value.toDouble())
                    else params.putString(key, value.toString())
                }
            }
            sdk.logEvent(options.getString("name"), params)
        }
        call.resolve(null)
    }
}

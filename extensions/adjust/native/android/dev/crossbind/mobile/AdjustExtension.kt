package dev.crossbind.mobile

import dev.crossbind.app.Extension
import dev.crossbind.app.ExtensionHost
import org.json.JSONObject
import com.adjust.sdk.Adjust
import com.adjust.sdk.AdjustConfig
import com.adjust.sdk.AdjustEvent

class AdjustExtension : Extension {
    private var ready = false

    override fun call(host: ExtensionHost, function: String, options: JSONObject, call: Extension.Call) {
        if (function == "initialize") {
            val environment = if (options.getBoolean("sandbox")) AdjustConfig.ENVIRONMENT_SANDBOX else AdjustConfig.ENVIRONMENT_PRODUCTION
            val config = AdjustConfig(host.activity().applicationContext, options.getString("appToken"), environment)
            require(config.isValid) { "Invalid Adjust configuration" }
            Adjust.initSdk(config)
            ready = true
            return call.resolve(null)
        }
        check(ready) { "Initialize Adjust first" }
        if (function == "trackEvent") {
            val event = AdjustEvent(options.getString("eventToken"))
            require(event.isValid) { "Invalid Adjust event token" }
            Adjust.trackEvent(event)
        } else if (options.getBoolean("enabled")) Adjust.enable() else Adjust.disable()
        call.resolve(null)
    }
}

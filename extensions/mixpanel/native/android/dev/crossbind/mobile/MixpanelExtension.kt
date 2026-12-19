package dev.crossbind.mobile

import dev.crossbind.app.Extension
import dev.crossbind.app.ExtensionHost
import org.json.JSONObject
import com.mixpanel.android.mpmetrics.MixpanelAPI

class MixpanelExtension : Extension {
    private var instance: MixpanelAPI? = null

    override fun call(host: ExtensionHost, function: String, options: JSONObject, call: Extension.Call) {
        if (function == "initialize") {
            instance = checkNotNull(MixpanelAPI.getInstance(host.activity().applicationContext, options.getString("token"), false))
            return call.resolve(null)
        }
        val sdk = checkNotNull(instance) { "Initialize Mixpanel first" }
        when (function) {
            "identify" -> sdk.identify(options.getString("userId"))
            "track" -> sdk.track(options.getString("name"), options.optJSONObject("params"))
            "flush" -> sdk.flush()
            "reset" -> sdk.reset()
        }
        call.resolve(null)
    }
}

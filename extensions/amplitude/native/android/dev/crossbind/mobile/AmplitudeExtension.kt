package dev.crossbind.mobile

import dev.crossbind.app.Extension
import dev.crossbind.app.ExtensionHost
import org.json.JSONObject
import com.amplitude.android.Amplitude

class AmplitudeExtension : Extension {
    private var instance: Amplitude? = null

    override fun call(host: ExtensionHost, function: String, options: JSONObject, call: Extension.Call) {
        if (function == "initialize") {
            instance = Amplitude(options.getString("apiKey"), host.activity().applicationContext) {}
            return call.resolve(null)
        }
        val sdk = checkNotNull(instance) { "Initialize Amplitude first" }
        when (function) {
            "identify" -> sdk.setUserId(options.getString("userId"))
            "track" -> {
                val params = options.optJSONObject("params") ?: JSONObject()
                val properties = params.keys().asSequence().associateWith { params.get(it) }
                sdk.track(options.getString("name"), properties)
            }
            "flush" -> sdk.flush()
            "reset" -> sdk.reset()
        }
        call.resolve(null)
    }
}

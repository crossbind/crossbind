package dev.crossbind.mobile

import dev.crossbind.app.Extension
import dev.crossbind.app.ExtensionHost
import org.json.JSONObject
import com.posthog.PostHog
import com.posthog.android.PostHogAndroid
import com.posthog.android.PostHogAndroidConfig

class PostHogExtension : Extension {
    private var ready = false

    override fun call(host: ExtensionHost, function: String, options: JSONObject, call: Extension.Call) {
        if (function == "initialize") {
            val config = PostHogAndroidConfig(options.getString("token"), host = options.optString("host", "https://us.i.posthog.com"))
            PostHogAndroid.setup(host.activity().applicationContext, config)
            ready = true
            return call.resolve(null)
        }
        check(ready) { "Initialize PostHog first" }
        when (function) {
            "identify" -> PostHog.identify(options.getString("userId"))
            "capture" -> {
                val params = options.optJSONObject("params") ?: JSONObject()
                val properties = params.keys().asSequence().associateWith { params.get(it) }
                PostHog.capture(options.getString("name"), properties = properties)
            }
            "flush" -> PostHog.flush()
            "reset" -> PostHog.reset()
        }
        call.resolve(null)
    }
}

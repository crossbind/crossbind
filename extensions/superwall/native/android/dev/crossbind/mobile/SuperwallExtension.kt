package dev.crossbind.mobile

import dev.crossbind.app.Extension
import dev.crossbind.app.ExtensionHost
import org.json.JSONObject
import com.superwall.sdk.Superwall
import com.superwall.sdk.identity.identify
import com.superwall.sdk.paywall.presentation.register

class SuperwallExtension : Extension {
    override fun call(host: ExtensionHost, function: String, options: JSONObject, call: Extension.Call) {
        when (function) {
            "configure" -> Superwall.configure(host.activity().application, options.getString("apiKey"))
            "identify" -> Superwall.instance.identify(options.getString("userId"))
            "register" -> Superwall.instance.register(options.getString("placement"))
            "reset" -> Superwall.instance.reset()
        }
        call.resolve(null)
    }
}

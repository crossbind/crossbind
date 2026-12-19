package dev.crossbind.mobile

import dev.crossbind.app.Extension
import dev.crossbind.app.ExtensionHost
import org.json.JSONObject
import com.appsflyer.AppsFlyerLib

class AppsFlyerExtension : Extension {
    override fun call(host: ExtensionHost, function: String, options: JSONObject, call: Extension.Call) {
        val sdk = AppsFlyerLib.getInstance()
        val context = host.activity().applicationContext
        when (function) {
            "start" -> {
                sdk.init(options.getString("devKey"), null, context)
                sdk.start(context)
            }
            "setCustomerUserId" -> sdk.setCustomerUserId(options.getString("userId"))
            "logEvent" -> {
                val params = options.optJSONObject("params") ?: JSONObject()
                sdk.logEvent(context, options.getString("name"), params.keys().asSequence().associateWith { params.get(it) })
            }
        }
        call.resolve(null)
    }
}

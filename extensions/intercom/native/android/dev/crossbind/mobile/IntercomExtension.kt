package dev.crossbind.mobile

import dev.crossbind.app.Extension
import dev.crossbind.app.ExtensionHost
import org.json.JSONObject
import io.intercom.android.sdk.*
import io.intercom.android.sdk.identity.Registration

class IntercomExtension : Extension {
    companion object {
        private var ready = false
    }

    override fun call(host: ExtensionHost, function: String, options: JSONObject, call: Extension.Call) {
        if (function == "initialize") {
            Intercom.initialize(host.activity().application, options.getString("apiKey"), options.getString("appId"))
            ready = true
            return call.resolve(null)
        }
        check(ready) { "Initialize Intercom first" }
        val sdk = Intercom.client()
        val callback = object : IntercomStatusCallback {
            override fun onSuccess() = call.resolve(null)
            override fun onFailure(intercomError: IntercomError) = call.reject("Intercom login failed")
        }
        when (function) {
            "login" -> {
                val registration = Registration.create().withUserId(options.getString("userId"))
                sdk.setUserJwt(options.getString("jwt"))
                sdk.loginIdentifiedUser(registration, callback)
            }
            "loginGuest" -> sdk.loginUnidentifiedUser(callback)
            "logout" -> { sdk.logout(); call.resolve(null) }
            else -> { sdk.present(); call.resolve(null) }
        }
    }
}

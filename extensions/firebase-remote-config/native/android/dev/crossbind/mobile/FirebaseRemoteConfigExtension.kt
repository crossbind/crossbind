package dev.crossbind.mobile

import dev.crossbind.app.Extension
import dev.crossbind.app.ExtensionHost
import org.json.JSONObject
import com.google.firebase.remoteconfig.FirebaseRemoteConfig

class FirebaseRemoteConfigExtension : Extension {
    override fun call(host: ExtensionHost, function: String, options: JSONObject, call: Extension.Call) {
        val config = FirebaseRemoteConfig.getInstance()
        when (function) {
            "fetchAndActivate" -> config.fetchAndActivate().addOnCompleteListener {
                if (it.isSuccessful) call.resolve(it.result)
                else call.reject(it.exception?.message ?: "Remote Config canceled")
            }
            "getString" -> call.resolve(config.getString(options.getString("key")))
            "getNumber" -> call.resolve(config.getDouble(options.getString("key")))
            "getBoolean" -> call.resolve(config.getBoolean(options.getString("key")))
        }
    }
}

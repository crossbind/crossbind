package dev.crossbind.mobile

import dev.crossbind.app.Extension
import dev.crossbind.app.ExtensionHost
import org.json.JSONObject
import com.google.firebase.appcheck.FirebaseAppCheck
import com.google.firebase.appcheck.playintegrity.PlayIntegrityAppCheckProviderFactory

class FirebaseAppCheckExtension : Extension {
    companion object { private var installed = false }

    override fun call(host: ExtensionHost, function: String, options: JSONObject, call: Extension.Call) {
        if (function == "initialize") {
            val context = host.activity().applicationContext
            check(installed || !hasFirebase(context)) { "Initialize App Check before Firebase" }
            initializeFirebase(context, options)
            if (!installed) {
                FirebaseAppCheck.getInstance().installAppCheckProviderFactory(PlayIntegrityAppCheckProviderFactory.getInstance())
                installed = true
            }
            return call.resolve(null)
        }
        check(installed) { "Initialize App Check first" }
        FirebaseAppCheck.getInstance().getAppCheckToken(options.optBoolean("forceRefresh")).addOnCompleteListener {
            if (it.isSuccessful) call.resolve(it.result.token)
            else call.reject(it.exception?.message ?: "App Check failed")
        }
    }
}

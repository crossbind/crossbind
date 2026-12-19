package dev.crossbind.mobile

import dev.crossbind.app.Extension
import dev.crossbind.app.ExtensionHost
import org.json.JSONObject
import com.google.firebase.FirebaseApp
import com.google.firebase.functions.FirebaseFunctions

class FirebaseFunctionsExtension : Extension {
    override fun call(host: ExtensionHost, function: String, options: JSONObject, call: Extension.Call) {
        FirebaseApp.getInstance()
        val sdk = FirebaseFunctions.getInstance(options.optString("region", "us-central1"))
        val data = firebaseInput(options.optJSONObject("data") ?: JSONObject())
        sdk.getHttpsCallable(options.getString("name")).call(data).addOnCompleteListener {
            if (!it.isSuccessful) call.reject(it.exception?.message ?: "Function canceled")
            else try {
                call.resolve(firebaseOutput(it.result.data))
            } catch (error: Exception) { call.reject(error.message ?: "Invalid function result") }
        }
    }
}

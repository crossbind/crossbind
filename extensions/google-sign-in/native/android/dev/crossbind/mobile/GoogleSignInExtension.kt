package dev.crossbind.mobile

import dev.crossbind.app.Extension
import dev.crossbind.app.ExtensionHost
import org.json.JSONObject
import androidx.credentials.*
import com.google.android.libraries.identity.googleid.*
import kotlinx.coroutines.*

class GoogleSignInExtension : Extension {
    override fun call(host: ExtensionHost, function: String, options: JSONObject, call: Extension.Call) {
        val activity = host.activity()
        val manager = CredentialManager.create(activity)
        val job = CoroutineScope(Dispatchers.Main).launch {
            try {
                if (function == "signOut") {
                    manager.clearCredentialState(ClearCredentialStateRequest())
                    return@launch call.resolve(null)
                }
                val client = options.optString("serverClientId", options.getString("clientId"))
                val google = GetSignInWithGoogleOption.Builder(client).build()
                val request = GetCredentialRequest.Builder().addCredentialOption(google).build()
                val credential = manager.getCredential(activity, request).credential
                require(credential.type == GoogleIdTokenCredential.TYPE_GOOGLE_ID_TOKEN_CREDENTIAL)
                val token = GoogleIdTokenCredential.createFrom(credential.data)
                call.resolve(JSONObject().put("idToken", token.idToken))
            } catch (error: Exception) { call.reject(error.message ?: "Google sign-in failed") }
        }
        call.onCancel { job.cancel() }
    }
}

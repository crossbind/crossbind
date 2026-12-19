package dev.crossbind.mobile

import dev.crossbind.app.Extension
import dev.crossbind.app.ExtensionHost
import org.json.JSONObject
import android.hardware.biometrics.BiometricManager
import android.hardware.biometrics.BiometricPrompt
import android.os.CancellationSignal

class BiometricsExtension : Extension {
    override fun call(host: ExtensionHost, function: String, options: JSONObject, call: Extension.Call) {
        val activity = host.activity()
        val type = BiometricManager.Authenticators.BIOMETRIC_STRONG
        if (function == "isAvailable") {
            val manager = activity.getSystemService(BiometricManager::class.java)
            return call.resolve(manager.canAuthenticate(type) == BiometricManager.BIOMETRIC_SUCCESS)
        }
        val signal = CancellationSignal()
        call.onCancel { signal.cancel() }
        val prompt = BiometricPrompt.Builder(activity)
            .setTitle(options.getString("reason"))
            .setAllowedAuthenticators(type)
            .setNegativeButton(activity.getString(android.R.string.cancel), activity.mainExecutor) { _, _ -> call.resolve(false) }
            .build()
        prompt.authenticate(signal, activity.mainExecutor, object : BiometricPrompt.AuthenticationCallback() {
            override fun onAuthenticationSucceeded(result: BiometricPrompt.AuthenticationResult) = call.resolve(true)
            override fun onAuthenticationError(code: Int, message: CharSequence) {
                when (code) {
                    BiometricPrompt.BIOMETRIC_ERROR_USER_CANCELED, BiometricPrompt.BIOMETRIC_ERROR_CANCELED -> call.resolve(false)
                    else -> call.reject(message.toString())
                }
            }
        })
    }
}

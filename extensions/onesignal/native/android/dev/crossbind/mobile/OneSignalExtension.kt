package dev.crossbind.mobile

import dev.crossbind.app.Extension
import dev.crossbind.app.ExtensionHost
import org.json.JSONObject
import com.onesignal.OneSignal
import kotlinx.coroutines.*

class OneSignalExtension : Extension {
    override fun call(host: ExtensionHost, function: String, options: JSONObject, call: Extension.Call) {
        val job = CoroutineScope(Dispatchers.Main).launch {
            try {
                when (function) {
                    "initialize" -> OneSignal.initWithContext(host.activity().applicationContext, options.getString("appId"))
                    "login" -> OneSignal.login(options.getString("externalId"))
                    "logout" -> OneSignal.logout()
                    "requestPermission" -> return@launch call.resolve(OneSignal.Notifications.requestPermission(false))
                }
                call.resolve(null)
            } catch (error: Exception) { call.reject(error.message ?: "OneSignal failed") }
        }
        call.onCancel { job.cancel() }
    }
}

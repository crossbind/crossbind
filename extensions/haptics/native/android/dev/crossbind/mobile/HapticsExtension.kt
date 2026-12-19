package dev.crossbind.mobile

import dev.crossbind.app.Extension
import dev.crossbind.app.ExtensionHost
import org.json.JSONObject
import android.view.HapticFeedbackConstants

class HapticsExtension : Extension {
    override fun call(host: ExtensionHost, function: String, options: JSONObject, call: Extension.Call) {
        val effect = when (options.getString("style")) {
            "light" -> HapticFeedbackConstants.CLOCK_TICK
            "medium" -> HapticFeedbackConstants.VIRTUAL_KEY
            "heavy" -> HapticFeedbackConstants.LONG_PRESS
            else -> return call.reject("Invalid impact style")
        }
        host.activity().window.decorView.performHapticFeedback(effect)
        call.resolve(null)
    }
}

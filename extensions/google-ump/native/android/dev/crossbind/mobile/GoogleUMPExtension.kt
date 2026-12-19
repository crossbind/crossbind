package dev.crossbind.mobile

import dev.crossbind.app.Extension
import dev.crossbind.app.ExtensionHost
import org.json.JSONObject
import com.google.android.ump.ConsentInformation
import com.google.android.ump.ConsentRequestParameters
import com.google.android.ump.UserMessagingPlatform
import java.util.concurrent.atomic.AtomicBoolean

class GoogleUMPExtension : Extension {
    override fun call(host: ExtensionHost, function: String, options: JSONObject, call: Extension.Call) {
        val activity = host.activity()
        val info = UserMessagingPlatform.getConsentInformation(activity)
        fun status() = call.resolve(JSONObject().put("canRequestAds", info.canRequestAds())
            .put("privacyOptionsRequired", info.privacyOptionsRequirementStatus == ConsentInformation.PrivacyOptionsRequirementStatus.REQUIRED))
        when (function) {
            "requestConsent" -> {
                val canceled = AtomicBoolean(false)
                call.onCancel { canceled.set(true) }
                val params = ConsentRequestParameters.Builder()
                    .setTagForUnderAgeOfConsent(options.getBoolean("underAgeOfConsent")).build()
                info.requestConsentInfoUpdate(activity, params, {
                    if (canceled.get() || activity.isFinishing || activity.isDestroyed) call.reject("Activity closed")
                    else UserMessagingPlatform.loadAndShowConsentFormIfRequired(activity) { error ->
                        if (error == null) status() else call.reject(error.message)
                    }
                }, { call.reject(it.message) })
            }
            "showPrivacyOptions" -> UserMessagingPlatform.showPrivacyOptionsForm(activity) { error ->
                if (error == null) status() else call.reject(error.message)
            }
            else -> status()
        }
    }
}

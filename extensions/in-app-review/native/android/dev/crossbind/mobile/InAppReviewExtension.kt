package dev.crossbind.mobile

import dev.crossbind.app.Extension
import dev.crossbind.app.ExtensionHost
import org.json.JSONObject
import com.google.android.play.core.review.ReviewManagerFactory
import java.util.concurrent.atomic.AtomicBoolean

class InAppReviewExtension : Extension {
    override fun call(host: ExtensionHost, function: String, options: JSONObject, call: Extension.Call) {
        val activity = host.activity()
        val manager = ReviewManagerFactory.create(activity.applicationContext)
        val canceled = AtomicBoolean(false)
        call.onCancel { canceled.set(true) }
        manager.requestReviewFlow().addOnCompleteListener { request ->
            if (canceled.get()) return@addOnCompleteListener
            if (!request.isSuccessful || activity.isFinishing || activity.isDestroyed) {
                return@addOnCompleteListener call.reject(request.exception?.message ?: "Review unavailable")
            }
            manager.launchReviewFlow(activity, request.result).addOnCompleteListener {
                if (it.isSuccessful) call.resolve(null) else call.reject(it.exception?.message ?: "Review failed")
            }
        }
    }
}

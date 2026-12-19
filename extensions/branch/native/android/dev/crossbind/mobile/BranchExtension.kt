package dev.crossbind.mobile

import dev.crossbind.app.Extension
import dev.crossbind.app.ExtensionHost
import org.json.JSONObject
import io.branch.referral.Branch
import android.net.Uri

class BranchExtension : Extension {
    companion object {
        private var sdk: Branch? = null
    }

    override fun call(host: ExtensionHost, function: String, options: JSONObject, call: Extension.Call) {
        val activity = host.activity()
        val callback = Branch.BranchReferralInitListener { params, error ->
            if (error != null) call.reject("Branch session failed") else call.resolve(params ?: JSONObject())
        }
        if (function == "initialize") {
            val key = options.getString("key")
            require(key.startsWith("key_live_") || key.startsWith("key_test_")) { "Expected Branch key" }
            sdk?.let { return call.resolve(it.latestReferringParams ?: JSONObject()) }
            sdk = Branch.getAutoInstance(activity.applicationContext, key)
            Branch.sessionBuilder(activity).withData(activity.intent.data).withCallback(callback).init()
            return
        }
        val branch = checkNotNull(sdk) { "Initialize Branch first" }
        when (function) {
            "handleUrl" -> {
                val url = Uri.parse(options.getString("url"))
                require(url.scheme == "https" && url.host != null) { "Expected HTTPS link" }
                Branch.sessionBuilder(activity).withData(url).withCallback(callback).reInit()
            }
            "setIdentity" -> { branch.setIdentity(options.getString("userId")); call.resolve(null) }
            else -> { branch.logout(); call.resolve(null) }
        }
    }
}

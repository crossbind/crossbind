package dev.crossbind.mobile

import dev.crossbind.app.Extension
import dev.crossbind.app.ExtensionHost
import org.json.JSONObject
import com.adapty.Adapty
import com.adapty.models.*
import com.adapty.utils.AdaptyResult
import org.json.JSONArray

class AdaptyExtension : Extension {
    companion object {
        private var ready = false
    }

    private fun access(profile: AdaptyProfile): JSONObject {
        val levels = mutableListOf<String>()
        profile.accessLevels.forEach { if (it.value.isActive) levels.add(it.key) }
        return JSONObject().put("activeAccessLevels", JSONArray(levels.sorted()))
    }

    private fun <T> AdaptyResult<T>.accept(call: Extension.Call, success: (T) -> Unit) {
        if (this is AdaptyResult.Success) success(value) else call.reject("Adapty request failed")
    }

    override fun call(host: ExtensionHost, function: String, options: JSONObject, call: Extension.Call) {
        val activity = host.activity()
        if (function == "configure") {
            val key = options.getString("apiKey")
            require(key.startsWith("public_live") && key.length >= 41) { "Expected public Adapty SDK key" }
            val config = AdaptyConfig.Builder(key)
            if (options.has("appUserId")) config.withCustomerUserId(options.getString("appUserId"))
            Adapty.activate(activity.applicationContext, config.build())
            ready = true
            return call.resolve(null)
        }
        check(ready) { "Configure Adapty first" }
        when (function) {
            "getProfile" -> Adapty.getProfile { it.accept(call) { profile -> call.resolve(access(profile)) } }
            "restorePurchases" -> Adapty.restorePurchases { it.accept(call) { profile -> call.resolve(access(profile)) } }
            else -> {
                val placement = options.getString("placementId")
                val productId = if (function == "purchase") options.getString("productId") else null
                var canceled = false
                call.onCancel { canceled = true }
                Adapty.getFlow(placement) { result ->
                    result.accept(call) { flow ->
                        Adapty.getPaywallProducts(flow) { items ->
                            items.accept(call) { products ->
                                if (productId == null) {
                                    call.resolve(JSONArray(products.map {
                                        JSONObject().put("id", it.vendorProductId).put("price", it.price.localizedString)
                                    }))
                                } else {
                                    val product = products.firstOrNull { it.vendorProductId == productId }
                                    if (product == null) call.reject("Unknown product")
                                    else if (!canceled) Adapty.makePurchase(activity, product) { purchase ->
                                        purchase.accept(call) {
                                            when (it) {
                                                is AdaptyPurchaseResult.Success -> call.resolve(access(it.profile))
                                                is AdaptyPurchaseResult.Pending -> call.reject("Purchase pending")
                                                else -> call.reject("Purchase canceled")
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }
}

package dev.crossbind.mobile

import dev.crossbind.app.Extension
import dev.crossbind.app.ExtensionHost
import org.json.JSONObject
import com.revenuecat.purchases.*
import com.revenuecat.purchases.interfaces.UpdatedCustomerInfoListener
import java.util.concurrent.CopyOnWriteArraySet
import kotlinx.coroutines.*
import org.json.JSONArray

class RevenueCatExtension : Extension {
    // Purchases exposes one SDK listener. Each page watch owns a separate call.
    companion object {
        private val listeners = CopyOnWriteArraySet<Extension.Call>()
        private fun customer(info: CustomerInfo) =
            JSONObject().put("activeEntitlements", JSONArray(info.entitlements.active.keys.sorted()))
        private val updates = UpdatedCustomerInfoListener { info ->
            listeners.forEach { it.send(customer(info)) }
        }
    }

    override fun call(host: ExtensionHost, function: String, options: JSONObject, call: Extension.Call) {
        if (function == "onCustomerInfoChanged") {
            check(Purchases.isConfigured) { "Configure RevenueCat first" }
            val sdk = Purchases.sharedInstance
            listeners.add(call)
            if (listeners.size == 1) sdk.updatedCustomerInfoListener = updates
            call.onCancel {
                listeners.remove(call)
                if (listeners.isEmpty() && sdk.updatedCustomerInfoListener === updates) sdk.updatedCustomerInfoListener = null
            }
            return
        }
        val activity = host.activity()
        val job = CoroutineScope(Dispatchers.Main).launch {
            try {
                if (function == "configure") {
                    val key = options.getString("apiKey")
                    require(!key.startsWith("sk_")) { "Expected public SDK key" }
                    val config = PurchasesConfiguration.Builder(activity.applicationContext, key)
                    if (options.has("appUserId")) config.appUserID(options.getString("appUserId"))
                    Purchases.configure(config.build())
                    return@launch call.resolve(null)
                }
                check(Purchases.isConfigured) { "Configure RevenueCat first" }
                val sdk = Purchases.sharedInstance
                val info = when (function) {
                    "getOfferings" -> {
                        val result = JSONArray()
                        sdk.awaitOfferings().current?.availablePackages?.forEach {
                            result.put(JSONObject().put("id", it.identifier)
                                .put("productId", it.product.id).put("price", it.product.price.formatted))
                        }
                        return@launch call.resolve(result)
                    }
                    "purchase" -> {
                        val id = options.getString("packageId")
                        val item = sdk.awaitOfferings().current?.availablePackages?.firstOrNull { it.identifier == id }
                            ?: return@launch call.reject("Unknown package")
                        sdk.awaitPurchase(PurchaseParams.Builder(activity, item).build()).customerInfo
                    }
                    "restorePurchases" -> sdk.awaitRestore()
                    "logIn" -> sdk.awaitLogIn(options.getString("appUserId")).customerInfo
                    "logOut" -> sdk.awaitLogOut()
                    else -> sdk.awaitCustomerInfo()
                }
                call.resolve(customer(info))
            } catch (error: Exception) { call.reject(error.message ?: "RevenueCat failed") }
        }
        call.onCancel { job.cancel() }
    }
}

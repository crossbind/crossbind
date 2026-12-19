package dev.crossbind.mobile

import dev.crossbind.app.Extension
import dev.crossbind.app.ExtensionHost
import org.json.JSONObject
import android.content.Intent
import android.os.Bundle
import androidx.activity.ComponentActivity
import com.revenuecat.purchases.Purchases
import com.revenuecat.purchases.ui.revenuecatui.activity.PaywallActivityLauncher
import com.revenuecat.purchases.ui.revenuecatui.activity.PaywallResult
import com.revenuecat.purchases.ui.revenuecatui.activity.PaywallResultHandler
import com.revenuecat.purchases.ui.revenuecatui.customercenter.ShowCustomerCenter

class RevenueCatUIExtension : Extension {
    override fun call(host: ExtensionHost, function: String, options: JSONObject, call: Extension.Call) {
        check(Purchases.isConfigured) { "Configure RevenueCat first" }
        val activity = host.activity()
        activity.startActivity(Intent(activity, SubscriptionActivity::class.java)
            .putExtra("paywall", function == "presentPaywall"))
        call.resolve(null)
    }
}

// The SDK launchers need a registry. Re-register them on recreation without launching a second time.
class SubscriptionActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        if (!Purchases.isConfigured) return finish()
        if (intent.getBooleanExtra("paywall", false)) {
            val paywall = PaywallActivityLauncher(this, object : PaywallResultHandler {
                override fun onActivityResult(result: PaywallResult) = finish()
            })
            if (savedInstanceState == null) paywall.launch()
        } else {
            val center = registerForActivityResult(ShowCustomerCenter()) { finish() }
            if (savedInstanceState == null) center.launch(Unit)
        }
    }
}

package dev.crossbind.mobile

import dev.crossbind.app.Extension
import dev.crossbind.app.ExtensionHost
import org.json.JSONObject
import android.content.Intent
import android.os.Bundle
import android.app.Activity
import androidx.activity.ComponentActivity
import com.stripe.android.PaymentConfiguration
import com.stripe.android.paymentsheet.*

class StripeExtension : Extension {
    override fun call(host: ExtensionHost, function: String, options: JSONObject, call: Extension.Call) {
        val activity = host.activity()
        if (function == "initialize") {
            val key = options.getString("publishableKey")
            require(key.startsWith("pk_test_") || key.startsWith("pk_live_")) { "Expected publishable key" }
            PaymentConfiguration.init(activity.applicationContext, key)
            return call.resolve(null)
        }
        PaymentConfiguration.getInstance(activity)
        val intent = Intent(activity, CrossbindPaymentActivity::class.java)
            .putExtra("secret", options.getString("clientSecret"))
            .putExtra("merchant", options.getString("merchantName"))
        val cancel = host.startForResult(intent) { result, _ ->
            when (result) {
                Activity.RESULT_OK -> call.resolve("completed")
                Activity.RESULT_CANCELED -> call.resolve("canceled")
                else -> call.reject("Payment failed")
            }
        }
        call.onCancel(cancel)
    }
}

// PaymentSheet needs an ActivityResultRegistry. The host is a plain Activity.
class CrossbindPaymentActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        val sheet = PaymentSheet.Builder { result ->
            setResult(when (result) {
                is PaymentSheetResult.Completed -> RESULT_OK
                is PaymentSheetResult.Canceled -> RESULT_CANCELED
                else -> RESULT_FIRST_USER
            })
            finish()
        }.build(this)
        if (savedInstanceState == null) sheet.presentWithPaymentIntent(
            requireNotNull(intent.getStringExtra("secret")),
            PaymentSheet.Configuration.Builder(requireNotNull(intent.getStringExtra("merchant"))).build()
        )
    }
}

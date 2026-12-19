package dev.crossbind.mobile

import dev.crossbind.app.Extension
import dev.crossbind.app.ExtensionHost
import org.json.JSONObject
import com.google.android.gms.ads.*
import com.google.android.gms.ads.interstitial.*

class AdMobExtension : Extension {
    override fun call(host: ExtensionHost, function: String, options: JSONObject, call: Extension.Call) {
        val activity = host.activity()
        if (function == "initialize") {
            MobileAds.initialize(activity) { call.resolve(null) }
            return
        }
        val canceled = java.util.concurrent.atomic.AtomicBoolean()
        call.onCancel { canceled.set(true) }
        InterstitialAd.load(activity, options.getString("adUnitId"), AdRequest.Builder().build(), object : InterstitialAdLoadCallback() {
            override fun onAdFailedToLoad(error: LoadAdError) = call.reject(error.message)
            override fun onAdLoaded(ad: InterstitialAd) {
                if (canceled.get() || activity.isDestroyed || activity.isFinishing) return call.reject("Activity closed")
                ad.fullScreenContentCallback = object : FullScreenContentCallback() {
                    override fun onAdDismissedFullScreenContent() = call.resolve(null)
                    override fun onAdFailedToShowFullScreenContent(error: AdError) = call.reject(error.message)
                }
                ad.show(activity)
            }
        })
    }
}

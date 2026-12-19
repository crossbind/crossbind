package dev.crossbind.mobile

import dev.crossbind.app.Extension
import dev.crossbind.app.ExtensionHost
import org.json.JSONObject
import com.applovin.sdk.*
import com.applovin.mediation.*
import com.applovin.mediation.ads.MaxInterstitialAd

class AppLovinMaxExtension : Extension {
    companion object {
        private var ready = false
    }

    override fun call(host: ExtensionHost, function: String, options: JSONObject, call: Extension.Call) {
        val activity = host.activity()
        if (function == "initialize") {
            val config = AppLovinSdkInitializationConfiguration.builder(options.getString("sdkKey"))
                .setMediationProvider(AppLovinMediationProvider.MAX).build()
            AppLovinSdk.getInstance(activity).initialize(config) {
                ready = true
                call.resolve(null)
            }
            return
        }
        check(ready) { "Initialize AppLovin MAX first" }
        val ad = MaxInterstitialAd(options.getString("adUnitId"))
        ad.setListener(object : MaxAdListener {
            override fun onAdLoaded(item: MaxAd) = ad.showAd(activity)
            override fun onAdDisplayed(item: MaxAd) {}
            override fun onAdClicked(item: MaxAd) {}
            override fun onAdHidden(item: MaxAd) {
                ad.destroy()
                call.resolve(null)
            }
            override fun onAdLoadFailed(id: String, error: MaxError) {
                ad.destroy()
                call.reject("Interstitial load failed")
            }
            override fun onAdDisplayFailed(item: MaxAd, error: MaxError) {
                ad.destroy()
                call.reject("Interstitial display failed")
            }
        })
        call.onCancel { ad.destroy() }
        ad.loadAd()
    }
}

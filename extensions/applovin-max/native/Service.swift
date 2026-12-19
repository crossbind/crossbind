import Foundation
import AppLovinSDK

@MainActor private var maxReady = false

private final class MaxInterstitial: NSObject, MAAdDelegate {
    let ad: MAInterstitialAd
    var pending: CheckedContinuation<Void, Error>?

    init(id: String) {
        ad = MAInterstitialAd(adUnitIdentifier: id)
        super.init()
        ad.delegate = self
    }

    func didLoad(_ ad: MAAd) { self.ad.show() }
    func didDisplay(_ ad: MAAd) {}
    func didClick(_ ad: MAAd) {}
    func didHide(_ ad: MAAd) { finish(.success(())) }
    func didFailToLoadAd(forAdUnitIdentifier id: String, withError error: MAError) {
        finish(.failure(MobileError.invalid("Interstitial load failed")))
    }
    func didFail(toDisplay ad: MAAd, withError error: MAError) {
        finish(.failure(MobileError.invalid("Interstitial display failed")))
    }
    private func finish(_ result: Result<Void, Error>) {
        ad.delegate = nil
        pending?.resume(with: result)
        pending = nil
    }
}

@_cdecl("CBAppLovinMax")
public func CBAppLovinMax(_ method: NSString, _ options: NSDictionary, _ reply: @escaping MobileReply) {
    mobileCall(reply) {
        if method == "initialize" {
            let config = try ALSdkInitializationConfiguration(sdkKey: options.text("sdkKey")) { builder in
                builder.mediationProvider = ALMediationProviderMAX
            }
            await withCheckedContinuation { continuation in
                ALSdk.shared().initialize(with: config) { _ in continuation.resume() }
            }
            maxReady = true
            return nil
        }
        guard maxReady else { throw MobileError.invalid("Initialize AppLovin MAX first") }
        let delegate = try MaxInterstitial(id: options.text("adUnitId"))
        defer { withExtendedLifetime(delegate) {} }
        try await withCheckedThrowingContinuation { continuation in
            delegate.pending = continuation
            delegate.ad.load()
        }
        return nil
    }
}

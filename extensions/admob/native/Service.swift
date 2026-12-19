import UIKit
import GoogleMobileAds

@_cdecl("CBAdMob")
public func CBAdMob(_ method: NSString, _ options: NSDictionary, _ reply: @escaping MobileReply) {
    mobileCall(reply) {
        if method == "initialize" {
            _ = await MobileAds.shared.start()
            return nil
        }
        let ad = try await InterstitialAd.load(with: options.text("adUnitId"), request: Request())
        let presenter = try mobilePresenter()
        let delegate = AdCompletion()
        ad.fullScreenContentDelegate = delegate
        defer { withExtendedLifetime((ad, delegate)) {} }
        try await withCheckedThrowingContinuation { (continuation: CheckedContinuation<Void, Error>) in
            delegate.continuation = continuation
            ad.present(from: presenter)
        }
        return nil
    }
}

private final class AdCompletion: NSObject, FullScreenContentDelegate {
    var continuation: CheckedContinuation<Void, Error>?
    func adDidDismissFullScreenContent(_ ad: FullScreenPresentingAd) {
        continuation?.resume()
        continuation = nil
    }

    func ad(_ ad: FullScreenPresentingAd, didFailToPresentFullScreenContentWithError error: Error) {
        continuation?.resume(throwing: error)
        continuation = nil
    }
}

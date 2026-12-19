import Foundation
import UIKit
import StoreKit

@_cdecl("CBInAppReview")
public func CBInAppReview(_ method: NSString, _ options: NSDictionary, _ reply: @escaping MobileReply) {
    mobileCall(reply) {
        guard let scene = try mobilePresenter().view.window?.windowScene else { throw MobileError.invalid("No active scene") }
        if #available(iOS 18.0, *) { AppStore.requestReview(in: scene) }
        else { SKStoreReviewController.requestReview(in: scene) }
        return nil
    }
}

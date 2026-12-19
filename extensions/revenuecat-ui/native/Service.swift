import SwiftUI
import RevenueCat
import RevenueCatUI

@_cdecl("CBRevenueCatUI")
public func CBRevenueCatUI(_ method: NSString, _ options: NSDictionary, _ reply: @escaping MobileReply) {
    mobileCall(reply) {
        guard Purchases.isConfigured else { throw MobileError.invalid("Configure RevenueCat first") }
        let presenter = try mobilePresenter()
        if method == "presentPaywall" {
            presenter.present(UIHostingController(rootView: PaywallView(displayCloseButton: true)), animated: true)
        } else {
            presenter.present(UIHostingController(rootView: CustomerCenterView()), animated: true)
        }
        return nil
    }
}

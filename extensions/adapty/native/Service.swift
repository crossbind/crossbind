import Foundation
import Adapty

@MainActor private var adaptyReady = false

@_cdecl("CBAdapty")
public func CBAdapty(_ method: NSString, _ options: NSDictionary, _ reply: @escaping MobileReply) {
    mobileCall(reply) {
        if method == "configure" {
            let key = try options.text("apiKey")
            guard key.hasPrefix("public_live"), key.count >= 41 else {
                throw MobileError.invalid("Expected public Adapty SDK key")
            }
            try await Adapty.activate(key, customerUserId: options["appUserId"] as? String)
            adaptyReady = true
            return nil
        }
        guard adaptyReady else { throw MobileError.invalid("Configure Adapty first") }
        let profile: AdaptyProfile
        switch method {
        case "getProfile": profile = try await Adapty.getProfile()
        case "restorePurchases": profile = try await Adapty.restorePurchases()
        default:
            let flow = try await Adapty.getFlow(placementId: options.text("placementId"))
            let products = try await Adapty.getPaywallProducts(flow: flow)
            if method == "getProducts" {
                return products.map { ["id": $0.vendorProductId, "price": $0.localizedPrice] }
            }
            let id = try options.text("productId")
            guard let item = products.first(where: { $0.vendorProductId == id }) else {
                throw MobileError.invalid("Unknown product")
            }
            switch try await Adapty.makePurchase(product: item) {
            case .success(let updated, _): profile = updated
            case .pending: throw MobileError.invalid("Purchase pending")
            case .userCancelled: throw MobileError.invalid("Purchase canceled")
            @unknown default: throw MobileError.invalid("Purchase failed")
            }
        }
        return ["activeAccessLevels": profile.accessLevels.filter { $0.value.isActive }.keys.sorted()]
    }
}

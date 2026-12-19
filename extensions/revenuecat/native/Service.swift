import Foundation
import RevenueCat

@_cdecl("CBRevenueCat")
public func CBRevenueCat(_ method: NSString, _ options: NSDictionary, _ reply: @escaping MobileReply) {
    mobileCall(reply) {
        if method == "configure" {
            let key = try options.text("apiKey")
            guard !key.hasPrefix("sk_") else { throw MobileError.invalid("Expected public SDK key") }
            Purchases.configure(withAPIKey: key, appUserID: options["appUserId"] as? String)
            return nil
        }
        guard Purchases.isConfigured else { throw MobileError.invalid("Configure RevenueCat first") }
        let sdk = Purchases.shared
        let info: CustomerInfo
        switch method {
        case "getOfferings":
            let items = try await sdk.offerings().current?.availablePackages ?? []
            return items.map { ["id": $0.identifier, "productId": $0.storeProduct.productIdentifier, "price": $0.localizedPriceString] }
        case "purchase":
            let id = try options.text("packageId")
            guard let item = try await sdk.offerings().current?.availablePackages.first(where: { $0.identifier == id }) else {
                throw MobileError.invalid("Unknown package")
            }
            let result = try await sdk.purchase(package: item)
            guard !result.userCancelled else { throw MobileError.invalid("Purchase canceled") }
            info = result.customerInfo
        case "restorePurchases": info = try await sdk.restorePurchases()
        case "logIn": info = try await sdk.logIn(options.text("appUserId")).customerInfo
        case "logOut": info = try await sdk.logOut()
        default: info = try await sdk.customerInfo()
        }
        return ["activeEntitlements": info.entitlements.active.keys.sorted()]
    }
}

@_cdecl("CBRevenueCatWatch")
public func CBRevenueCatWatch(_ method: NSString, _ options: NSDictionary, _ send: @escaping MobileReply, _ onCancel: @escaping MobileOnCancel) {
    let task = Task { @MainActor in
        guard Purchases.isConfigured else { send(nil, "Configure RevenueCat first"); return }
        for await info in Purchases.shared.customerInfoStream {
            if Task.isCancelled { break }
            send(["activeEntitlements": info.entitlements.active.keys.sorted()], nil)
        }
    }
    onCancel { task.cancel() }
}

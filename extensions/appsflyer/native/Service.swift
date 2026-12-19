import Foundation
import AppsFlyerLib

@_cdecl("CBAppsFlyer")
public func CBAppsFlyer(_ method: NSString, _ options: NSDictionary, _ reply: @escaping MobileReply) {
    mobileCall(reply) {
        let sdk = AppsFlyerLib.shared()
        switch method {
        case "start":
            sdk.appleAppID = try options.text("appleAppId")
            sdk.appsFlyerDevKey = try options.text("devKey")
            sdk.start()
        case "setCustomerUserId": sdk.customerUserID = try options.text("userId")
        default: try sdk.logEvent(options.text("name"), withValues: options["params"] as? [String: Any])
        }
        return nil
    }
}

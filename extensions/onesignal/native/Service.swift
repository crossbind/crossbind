import Foundation
import OneSignalFramework

@_cdecl("CBOneSignal")
public func CBOneSignal(_ method: NSString, _ options: NSDictionary, _ reply: @escaping MobileReply) {
    mobileCall(reply) {
        switch method {
        case "initialize": try OneSignal.initialize(options.text("appId"), withLaunchOptions: nil)
        case "login": try OneSignal.login(options.text("externalId"))
        case "logout": OneSignal.logout()
        default:
            return await withCheckedContinuation { continuation in
                OneSignal.Notifications.requestPermission({ accepted in continuation.resume(returning: accepted) }, fallbackToSettings: false)
            }
        }
        return nil
    }
}

import Foundation
import FirebaseAnalytics

@_cdecl("CBFirebaseAnalytics")
public func CBFirebaseAnalytics(_ method: NSString, _ options: NSDictionary, _ reply: @escaping MobileReply) {
    mobileCall(reply) {
        try requireFirebase()
        switch method {
        case "setEnabled": Analytics.setAnalyticsCollectionEnabled(options["enabled"] as? Bool == true)
        case "setUserId": try Analytics.setUserID(options.text("userId"))
        default: try Analytics.logEvent(options.text("name"), parameters: options["params"] as? [String: Any])
        }
        return nil
    }
}

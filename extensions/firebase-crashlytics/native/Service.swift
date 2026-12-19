import Foundation
import FirebaseCrashlytics

@_cdecl("CBFirebaseCrashlytics")
public func CBFirebaseCrashlytics(_ method: NSString, _ options: NSDictionary, _ reply: @escaping MobileReply) {
    mobileCall(reply) {
        try requireFirebase()
        let sdk = Crashlytics.crashlytics()
        switch method {
        case "setEnabled": sdk.setCrashlyticsCollectionEnabled(options["enabled"] as? Bool == true)
        case "setUserId": try sdk.setUserID(options.text("userId"))
        case "log": try sdk.log(options.text("message"))
        default:
            let error = NSError(domain: "crossbind.app", code: 1, userInfo: [NSLocalizedDescriptionKey: try options.text("message")])
            sdk.record(error: error)
        }
        return nil
    }
}

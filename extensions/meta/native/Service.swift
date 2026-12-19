import UIKit
import FBSDKCoreKit

@MainActor private var metaReady = false

@_cdecl("CBMeta")
public func CBMeta(_ method: NSString, _ options: NSDictionary, _ reply: @escaping MobileReply) {
    mobileCall(reply) {
        if method == "initialize" {
            Settings.shared.appID = try options.text("appId")
            Settings.shared.clientToken = try options.text("clientToken")
            ApplicationDelegate.shared.application(UIApplication.shared, didFinishLaunchingWithOptions: nil)
            metaReady = true
            return nil
        }
        guard metaReady else { throw MobileError.invalid("Initialize Meta first") }
        if method == "flush" {
            AppEvents.shared.flush()
        } else {
            let values = options["params"] as? [String: Any] ?? [:]
            let params = Dictionary(uniqueKeysWithValues: values.map { (AppEvents.ParameterName($0.key), $0.value) })
            try AppEvents.shared.logEvent(AppEvents.Name(options.text("name")), parameters: params)
        }
        return nil
    }
}

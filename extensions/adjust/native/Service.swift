import Foundation
import AdjustSdk

@MainActor private var adjustReady = false

@_cdecl("CBAdjust")
public func CBAdjust(_ method: NSString, _ options: NSDictionary, _ reply: @escaping MobileReply) {
    mobileCall(reply) {
        if method == "initialize" {
            let token = try options.text("appToken")
            let environment = options["sandbox"] as? Bool == true ? ADJEnvironmentSandbox : ADJEnvironmentProduction
            guard let config = ADJConfig(appToken: token, environment: environment), config.isValid() else {
                throw MobileError.invalid("Invalid Adjust configuration")
            }
            Adjust.initSdk(config)
            adjustReady = true
            return nil
        }
        guard adjustReady else { throw MobileError.invalid("Initialize Adjust first") }
        if method == "trackEvent" {
            guard let event = try ADJEvent(eventToken: options.text("eventToken")) else {
                throw MobileError.invalid("Invalid Adjust event token")
            }
            Adjust.trackEvent(event)
        } else if options["enabled"] as? Bool == true { Adjust.enable() }
        else { Adjust.disable() }
        return nil
    }
}

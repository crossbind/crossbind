import Foundation
import Mixpanel

@MainActor private var mobileMixpanel: MixpanelInstance?

@_cdecl("CBMixpanel")
public func CBMixpanel(_ method: NSString, _ options: NSDictionary, _ reply: @escaping MobileReply) {
    mobileCall(reply) {
        if method == "initialize" {
            mobileMixpanel = try Mixpanel.initialize(options: MixpanelOptions(token: options.text("token")))
            return nil
        }
        guard let sdk = mobileMixpanel else { throw MobileError.invalid("Initialize Mixpanel first") }
        switch method {
        case "identify": try sdk.identify(distinctId: options.text("userId"))
        case "track": try sdk.track(event: options.text("name"), properties: options["params"] as? Properties)
        case "flush": sdk.flush()
        default: sdk.reset()
        }
        return nil
    }
}

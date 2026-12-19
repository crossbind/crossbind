import Foundation
import SuperwallKit

@_cdecl("CBSuperwall")
public func CBSuperwall(_ method: NSString, _ options: NSDictionary, _ reply: @escaping MobileReply) {
    mobileCall(reply) {
        guard method == "configure" || Superwall.isInitialized else { throw MobileError.invalid("Configure Superwall first") }
        switch method {
        case "configure": try Superwall.configure(apiKey: options.text("apiKey"))
        case "identify": try Superwall.shared.identify(userId: options.text("userId"))
        case "register": try Superwall.shared.register(placement: options.text("placement"))
        default: Superwall.shared.reset()
        }
        return nil
    }
}

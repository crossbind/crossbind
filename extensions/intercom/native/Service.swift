import Foundation
import Intercom

@MainActor private var intercomReady = false

@_cdecl("CBIntercom")
public func CBIntercom(_ method: NSString, _ options: NSDictionary, _ reply: @escaping MobileReply) {
    mobileCall(reply) {
        if method == "initialize" {
            try Intercom.setApiKey(options.text("apiKey"), forAppId: options.text("appId"))
            intercomReady = true
            return nil
        }
        guard intercomReady else { throw MobileError.invalid("Initialize Intercom first") }
        switch method {
        case "login":
            let user = ICMUserAttributes()
            user.userId = try options.text("userId")
            try Intercom.setUserJwt(options.text("jwt"))
            try await withCheckedThrowingContinuation { continuation in
                Intercom.loginUser(with: user) { continuation.resume(with: $0) }
            }
        case "loginGuest":
            try await withCheckedThrowingContinuation { continuation in
                Intercom.loginUnidentifiedUser { continuation.resume(with: $0) }
            }
        case "logout": Intercom.logout()
        default: Intercom.present()
        }
        return nil
    }
}

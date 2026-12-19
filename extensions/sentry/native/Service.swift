import Foundation
import Sentry

@_cdecl("CBSentry")
public func CBSentry(_ method: NSString, _ options: NSDictionary, _ reply: @escaping MobileReply) {
    mobileCall(reply) {
        switch method {
        case "initialize":
            let dsn = try options.text("dsn")
            SentrySDK.start { $0.dsn = dsn }
            return nil
        case "captureMessage": return try SentrySDK.capture(message: options.text("message")).description
        default:
            let error = NSError(domain: "crossbind.app", code: 1, userInfo: [NSLocalizedDescriptionKey: try options.text("message")])
            return SentrySDK.capture(error: error).description
        }
    }
}

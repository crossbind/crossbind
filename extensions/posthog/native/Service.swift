import Foundation
import PostHog

@MainActor private var postHogReady = false

@_cdecl("CBPostHog")
public func CBPostHog(_ method: NSString, _ options: NSDictionary, _ reply: @escaping MobileReply) {
    mobileCall(reply) {
        let sdk = PostHogSDK.shared
        if method == "initialize" {
            let token = try options.text("token")
            let host = options["host"] as? String ?? "https://us.i.posthog.com"
            sdk.setup(PostHogConfig(projectToken: token, host: host))
            postHogReady = true
            return nil
        }
        guard postHogReady else { throw MobileError.invalid("Initialize PostHog first") }
        switch method {
        case "identify": try sdk.identify(options.text("userId"))
        case "capture": try sdk.capture(options.text("name"), properties: options["params"] as? [String: Any])
        case "flush": sdk.flush()
        default: sdk.reset()
        }
        return nil
    }
}

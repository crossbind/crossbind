import Foundation
import AmplitudeSwift

@MainActor private var mobileAmplitude: Amplitude?

@_cdecl("CBAmplitude")
public func CBAmplitude(_ method: NSString, _ options: NSDictionary, _ reply: @escaping MobileReply) {
    mobileCall(reply) {
        if method == "initialize" {
            mobileAmplitude = try Amplitude(configuration: Configuration(apiKey: options.text("apiKey")))
            return nil
        }
        guard let sdk = mobileAmplitude else { throw MobileError.invalid("Initialize Amplitude first") }
        switch method {
        case "identify": try sdk.setUserId(userId: options.text("userId"))
        case "track": try sdk.track(eventType: options.text("name"), eventProperties: options["params"] as? [String: Any])
        case "flush": sdk.flush()
        default: sdk.reset()
        }
        return nil
    }
}

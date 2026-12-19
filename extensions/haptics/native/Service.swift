import Foundation
import UIKit

@_cdecl("CBHaptics")
public func CBHaptics(_ method: NSString, _ options: NSDictionary, _ reply: @escaping MobileReply) {
    mobileCall(reply) {
        let style: UIImpactFeedbackGenerator.FeedbackStyle
        switch try options.text("style") {
        case "light": style = .light
        case "medium": style = .medium
        case "heavy": style = .heavy
        default: throw MobileError.invalid("Invalid impact style")
        }
        UIImpactFeedbackGenerator(style: style).impactOccurred()
        return nil
    }
}

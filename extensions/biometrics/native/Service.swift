import Foundation
import LocalAuthentication

@_cdecl("CBBiometrics")
public func CBBiometrics(_ method: NSString, _ options: NSDictionary, _ reply: @escaping MobileReply) {
    mobileCall(reply) {
        let context = LAContext()
        let policy = LAPolicy.deviceOwnerAuthenticationWithBiometrics
        if method == "isAvailable" { return context.canEvaluatePolicy(policy, error: nil) }
        context.localizedFallbackTitle = ""
        let reason = try options.text("reason")
        do { return try await context.evaluatePolicy(policy, localizedReason: reason) }
        catch let error as LAError where [.userCancel, .appCancel, .systemCancel, .authenticationFailed].contains(error.code) {
            return false
        }
    }
}

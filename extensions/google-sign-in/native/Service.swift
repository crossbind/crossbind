import UIKit
import GoogleSignIn

@_cdecl("CBGoogleSignIn")
public func CBGoogleSignIn(_ method: NSString, _ options: NSDictionary, _ reply: @escaping MobileReply) {
    mobileCall(reply) {
        let sdk = GIDSignIn.sharedInstance
        if method == "signOut" {
            sdk.signOut()
            return nil
        }
        let client = try options.text("clientId")
        let schemes = Bundle.main.object(forInfoDictionaryKey: "CFBundleURLTypes") as? [[String: Any]] ?? []
        let scheme = client.split(separator: ".").reversed().joined(separator: ".")
        guard schemes.contains(where: { ($0["CFBundleURLSchemes"] as? [String])?.contains(scheme) == true }) else {
            throw MobileError.invalid("Set iosClientId in googleSignIn() before building")
        }
        sdk.configuration = GIDConfiguration(clientID: client, serverClientID: options["serverClientId"] as? String)
        let result = try await sdk.signIn(withPresenting: mobilePresenter())
        guard let token = result.user.idToken else { throw MobileError.invalid("No ID token") }
        return ["idToken": token.tokenString]
    }
}

@_cdecl("CBGoogleURL")
public func CBGoogleURL(_ value: NSString) {
    if let url = URL(string: value as String) { GIDSignIn.sharedInstance.handle(url) }
}

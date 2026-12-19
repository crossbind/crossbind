import AuthenticationServices
import UIKit
import CryptoKit

@_cdecl("CBAppleSignIn")
public func CBAppleSignIn(_ method: NSString, _ options: NSDictionary, _ reply: @escaping MobileReply) {
    mobileCall(reply) {
        let state = try options.text("state")
        let nonce = try options.text("nonce")
        let request = ASAuthorizationAppleIDProvider().createRequest()
        request.state = state
        request.nonce = SHA256.hash(data: Data(nonce.utf8)).map { String(format: "%02x", $0) }.joined()
        guard let window = try mobilePresenter().view.window else { throw MobileError.invalid("No active window") }
        let handler = AppleSignInHandler(window, state)
        let controller = ASAuthorizationController(authorizationRequests: [request])
        controller.delegate = handler
        controller.presentationContextProvider = handler
        defer { withExtendedLifetime((controller, handler)) {} }
        return try await withCheckedThrowingContinuation { (continuation: CheckedContinuation<[String: String], Error>) in
            handler.continuation = continuation
            controller.performRequests()
        }
    }
}

private final class AppleSignInHandler: NSObject, ASAuthorizationControllerDelegate, ASAuthorizationControllerPresentationContextProviding {
    let window: UIWindow
    let state: String
    var continuation: CheckedContinuation<[String: String], Error>?

    init(_ window: UIWindow, _ state: String) {
        self.window = window
        self.state = state
    }

    func presentationAnchor(for controller: ASAuthorizationController) -> ASPresentationAnchor { window }

    func authorizationController(controller: ASAuthorizationController, didCompleteWithAuthorization auth: ASAuthorization) {
        defer { continuation = nil }
        guard let credential = auth.credential as? ASAuthorizationAppleIDCredential, credential.state == state,
              let token = credential.identityToken, let code = credential.authorizationCode else {
            continuation?.resume(throwing: MobileError.invalid("Invalid Apple credential or state"))
            return
        }
        continuation?.resume(returning: [
            "user": credential.user, "idToken": String(decoding: token, as: UTF8.self),
            "authorizationCode": String(decoding: code, as: UTF8.self), "state": state,
        ])
    }

    func authorizationController(controller: ASAuthorizationController, didCompleteWithError error: Error) {
        continuation?.resume(throwing: error)
        continuation = nil
    }
}

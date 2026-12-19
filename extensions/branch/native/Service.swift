import Foundation
import BranchSDK

@MainActor private var branchReady = false
@MainActor private var branchPending: CheckedContinuation<Any?, Error>?

@_cdecl("CBBranch")
public func CBBranch(_ method: NSString, _ options: NSDictionary, _ reply: @escaping MobileReply) {
    mobileCall(reply) {
        if method == "initialize" {
            let key = try options.text("key")
            guard key.hasPrefix("key_live_") || key.hasPrefix("key_test_") else {
                throw MobileError.invalid("Expected Branch key")
            }
            guard !branchReady else { return Branch.getInstance().getLatestReferringParams() }
            branchReady = true
            return try await withCheckedThrowingContinuation { continuation in
                branchPending = continuation
                Branch.getInstance(key).initSession(launchOptions: nil) { params, error in
                    Task { @MainActor in
                        let pending = branchPending
                        branchPending = nil
                        if let error { pending?.resume(throwing: error) }
                        else { pending?.resume(returning: params ?? [:]) }
                    }
                }
            }
        }
        guard branchReady else { throw MobileError.invalid("Initialize Branch first") }
        let branch = Branch.getInstance()
        switch method {
        case "handleUrl":
            guard branchPending == nil, let url = URL(string: try options.text("url")), url.scheme == "https" else {
                throw MobileError.invalid("Expected HTTPS link and an idle session")
            }
            return try await withCheckedThrowingContinuation { continuation in
                branchPending = continuation
                if !branch.handleDeepLink(withNewSession: url) {
                    branchPending = nil
                    continuation.resume(throwing: MobileError.invalid("Invalid Branch link"))
                }
            }
        case "setIdentity": try branch.setIdentity(options.text("userId"))
        default: branch.logout()
        }
        return nil
    }
}

import Foundation
import FirebaseAuth

@_cdecl("CBFirebaseAuth")
public func CBFirebaseAuth(_ method: NSString, _ options: NSDictionary, _ reply: @escaping MobileReply) {
    mobileCall(reply) {
        try requireFirebase()
        let auth = Auth.auth()
        let user: User
        switch method {
        case "signOut":
            try auth.signOut()
            return nil
        case "getCurrentUser":
            guard let current = auth.currentUser else { return nil }
            user = current
        case "getIdToken":
            guard let current = auth.currentUser else { throw MobileError.invalid("No signed-in user") }
            return try await current.getIDToken()
        case "createUser":
            user = try await auth.createUser(withEmail: options.text("email"), password: options.text("password")).user
        case "signIn":
            user = try await auth.signIn(withEmail: options.text("email"), password: options.text("password")).user
        default:
            user = try await auth.signInAnonymously().user
        }
        return ["uid": user.uid, "email": user.email as Any? ?? NSNull(), "anonymous": user.isAnonymous] as [String: Any]
    }
}

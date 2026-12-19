import Foundation
import FirebaseFirestore

@_cdecl("CBFirebaseFirestore")
public func CBFirebaseFirestore(_ method: NSString, _ options: NSDictionary, _ reply: @escaping MobileReply) {
    mobileCall(reply) {
        try requireFirebase()
        let doc = try mobileDocument(options)
        switch method {
        case "getDocument": return try firebaseOutput(try await doc.getDocument().data())
        case "setDocument":
            guard let data = options["data"] as? [String: Any] else { throw MobileError.invalid("Missing data") }
            try await doc.setData(data, merge: options["merge"] as? Bool ?? false)
        default: try await doc.delete()
        }
        return nil
    }
}

private func mobileDocument(_ options: NSDictionary) throws -> DocumentReference {
    let path = try options.text("path")
    let segments = path.components(separatedBy: "/")
    guard segments.count.isMultiple(of: 2), !segments.contains("") else { throw MobileError.invalid("Invalid document path") }
    return Firestore.firestore().document(path)
}

@_cdecl("CBFirebaseFirestoreWatch")
public func CBFirebaseFirestoreWatch(_ method: NSString, _ options: NSDictionary, _ send: @escaping MobileReply, _ onCancel: @escaping MobileOnCancel) {
    do {
        try requireFirebase()
        let document = try mobileDocument(options)
        var watch: ListenerRegistration?
        watch = document.addSnapshotListener { snapshot, error in
            do {
                if let error { throw error }
                send(try firebaseOutput(snapshot?.data()), nil)
            } catch {
                watch?.remove()
                watch = nil
                send(nil, error.localizedDescription)
            }
        }
        onCancel { watch?.remove(); watch = nil }
    } catch { send(nil, error.localizedDescription) }
}

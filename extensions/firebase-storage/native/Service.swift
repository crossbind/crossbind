import Foundation
import FirebaseStorage

@_cdecl("CBFirebaseStorage")
public func CBFirebaseStorage(_ method: NSString, _ options: NSDictionary, _ reply: @escaping MobileReply) {
    mobileCall(reply) {
        try requireFirebase()
        let bucket = try options.text("bucket")
        let path = try options.text("path")
        let file = Storage.storage(url: "gs://" + bucket).reference().child(path)
        switch method {
        case "upload":
            guard let bytes = try Data(base64Encoded: options.text("base64")), bytes.count <= 4 * 1024 * 1024 else {
                throw MobileError.invalid("Expected up to 4 MiB of Base64 data")
            }
            let metadata = StorageMetadata()
            metadata.contentType = options["contentType"] as? String ?? "application/octet-stream"
            _ = try await file.putDataAsync(bytes, metadata: metadata)
        case "getDownloadURL": return try await file.downloadURL().absoluteString
        default: try await file.delete()
        }
        return nil
    }
}

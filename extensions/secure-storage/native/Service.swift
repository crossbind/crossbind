import Foundation
import Security

private func checkKeychain(_ status: OSStatus) throws {
    guard status == errSecSuccess else { throw MobileError.invalid("Keychain operation failed (\(status))") }
}

@_cdecl("CBSecureStorage")
public func CBSecureStorage(_ method: NSString, _ options: NSDictionary, _ reply: @escaping MobileReply) {
    mobileCall(reply) {
        let key = try options.text("key")
        let query: [String: Any] = [
            kSecClass as String: kSecClassGenericPassword,
            kSecAttrService as String: (Bundle.main.bundleIdentifier ?? "crossbind") + ".secure-storage",
            kSecAttrAccount as String: key
        ]
        switch method {
        case "getItem":
            var lookup = query
            lookup[kSecReturnData as String] = true
            var result: CFTypeRef?
            let status = SecItemCopyMatching(lookup as CFDictionary, &result)
            if status == errSecItemNotFound { return nil }
            try checkKeychain(status)
            guard let data = result as? Data else { throw MobileError.invalid("Invalid Keychain item") }
            return String(decoding: data, as: UTF8.self)
        case "setItem":
            guard let value = options["value"] as? String else { throw MobileError.invalid("Missing value") }
            let fields: [String: Any] = [
                kSecValueData as String: Data(value.utf8),
                kSecAttrAccessible as String: kSecAttrAccessibleWhenUnlockedThisDeviceOnly
            ]
            let status = SecItemUpdate(query as CFDictionary, fields as CFDictionary)
            if status == errSecItemNotFound {
                try checkKeychain(SecItemAdd(query.merging(fields) { _, new in new } as CFDictionary, nil))
            } else { try checkKeychain(status) }
        default:
            let status = SecItemDelete(query as CFDictionary)
            if status != errSecItemNotFound { try checkKeychain(status) }
        }
        return nil
    }
}

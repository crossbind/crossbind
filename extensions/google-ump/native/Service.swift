import Foundation
import UserMessagingPlatform

@_cdecl("CBGoogleUMP")
public func CBGoogleUMP(_ method: NSString, _ options: NSDictionary, _ reply: @escaping MobileReply) {
    mobileCall(reply) {
        let info = ConsentInformation.shared
        if method == "requestConsent" {
            let parameters = RequestParameters()
            parameters.isTaggedForUnderAgeOfConsent = options["underAgeOfConsent"] as? Bool == true
            try await withCheckedThrowingContinuation { (continuation: CheckedContinuation<Void, Error>) in
                info.requestConsentInfoUpdate(with: parameters) { error in
                    if let error { continuation.resume(throwing: error) }
                    else { continuation.resume() }
                }
            }
            try await ConsentForm.loadAndPresentIfRequired(from: mobilePresenter())
        } else if method == "showPrivacyOptions" {
            try await ConsentForm.presentPrivacyOptionsForm(from: mobilePresenter())
        }
        return ["canRequestAds": info.canRequestAds, "privacyOptionsRequired": info.privacyOptionsRequirementStatus == .required]
    }
}

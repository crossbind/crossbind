#include <crossbind/extension.h>

void crossbind_extension_google_ump(crossbind::Registry &registry) {
    for (auto method : {"requestConsent", "getStatus", "showPrivacyOptions"}) {
        registry.function(std::string("google-ump.") + method, [method](crossbind::Call call) {
            crossbind::android::callJava("google-ump", method, std::move(call));
        });
    }
}

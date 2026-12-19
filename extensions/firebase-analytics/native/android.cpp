#include <crossbind/extension.h>

void crossbind_extension_firebase_analytics(crossbind::Registry &registry) {
    for (auto method : {"logEvent", "setUserId", "setEnabled"}) {
        registry.function(std::string("firebase-analytics.") + method, [method](crossbind::Call call) {
            crossbind::android::callJava("firebase-analytics", method, std::move(call));
        });
    }
}

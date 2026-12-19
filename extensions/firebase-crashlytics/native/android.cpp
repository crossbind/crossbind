#include <crossbind/extension.h>

void crossbind_extension_firebase_crashlytics(crossbind::Registry &registry) {
    for (auto method : {"log", "recordError", "setUserId", "setEnabled"}) {
        registry.function(std::string("firebase-crashlytics.") + method, [method](crossbind::Call call) {
            crossbind::android::callJava("firebase-crashlytics", method, std::move(call));
        });
    }
}

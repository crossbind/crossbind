#include <crossbind/extension.h>

void crossbind_extension_firebase_app_check(crossbind::Registry &registry) {
    for (auto method : {"initialize", "getToken"}) {
        registry.function(std::string("firebase-app-check.") + method, [method](crossbind::Call call) {
            crossbind::android::callJava("firebase-app-check", method, std::move(call));
        });
    }
}

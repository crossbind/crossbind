#include <crossbind/extension.h>

void crossbind_extension_firebase_remote_config(crossbind::Registry &registry) {
    for (auto method : {"fetchAndActivate", "getString", "getBoolean", "getNumber"}) {
        registry.function(std::string("firebase-remote-config.") + method, [method](crossbind::Call call) {
            crossbind::android::callJava("firebase-remote-config", method, std::move(call));
        });
    }
}

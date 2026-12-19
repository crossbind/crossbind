#include <crossbind/extension.h>

void crossbind_extension_firebase(crossbind::Registry &registry) {
    for (auto method : {"initialize", "isInitialized"}) {
        registry.function(std::string("firebase.") + method, [method](crossbind::Call call) {
            crossbind::android::callJava("firebase", method, std::move(call));
        });
    }
}

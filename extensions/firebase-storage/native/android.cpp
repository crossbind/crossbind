#include <crossbind/extension.h>

void crossbind_extension_firebase_storage(crossbind::Registry &registry) {
    for (auto method : {"upload", "getDownloadURL", "deleteObject"}) {
        registry.function(std::string("firebase-storage.") + method, [method](crossbind::Call call) {
            crossbind::android::callJava("firebase-storage", method, std::move(call));
        });
    }
}

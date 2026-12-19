#include <crossbind/extension.h>

void crossbind_extension_firebase_firestore(crossbind::Registry &registry) {
    for (auto method : {"getDocument", "setDocument", "deleteDocument", "onDocument"}) {
        registry.function(std::string("firebase-firestore.") + method, [method](crossbind::Call call) {
            crossbind::android::callJava("firebase-firestore", method, std::move(call));
        });
    }
}

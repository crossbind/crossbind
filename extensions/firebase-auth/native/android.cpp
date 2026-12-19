#include <crossbind/extension.h>

void crossbind_extension_firebase_auth(crossbind::Registry &registry) {
    for (auto method : {"signInAnonymously", "createUser", "signIn", "getCurrentUser", "getIdToken", "signOut"}) {
        registry.function(std::string("firebase-auth.") + method, [method](crossbind::Call call) {
            crossbind::android::callJava("firebase-auth", method, std::move(call));
        });
    }
}

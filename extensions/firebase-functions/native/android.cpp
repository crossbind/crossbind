#include <crossbind/extension.h>

void crossbind_extension_firebase_functions(crossbind::Registry &registry) {
    for (auto method : {"call"}) {
        registry.function(std::string("firebase-functions.") + method, [method](crossbind::Call call) {
            crossbind::android::callJava("firebase-functions", method, std::move(call));
        });
    }
}

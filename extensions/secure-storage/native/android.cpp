#include <crossbind/extension.h>

void crossbind_extension_secure_storage(crossbind::Registry &registry) {
    for (auto method : {"setItem", "getItem", "removeItem"}) {
        registry.function(std::string("secure-storage.") + method, [method](crossbind::Call call) {
            crossbind::android::callJava("secure-storage", method, std::move(call));
        });
    }
}

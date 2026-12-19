#include <crossbind/extension.h>

void crossbind_extension_superwall(crossbind::Registry &registry) {
    for (auto method : {"configure", "identify", "register", "reset"}) {
        registry.function(std::string("superwall.") + method, [method](crossbind::Call call) {
            crossbind::android::callJava("superwall", method, std::move(call));
        });
    }
}

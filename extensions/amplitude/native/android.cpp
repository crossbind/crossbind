#include <crossbind/extension.h>

void crossbind_extension_amplitude(crossbind::Registry &registry) {
    for (auto method : {"initialize", "identify", "track", "reset", "flush"}) {
        registry.function(std::string("amplitude.") + method, [method](crossbind::Call call) {
            crossbind::android::callJava("amplitude", method, std::move(call));
        });
    }
}

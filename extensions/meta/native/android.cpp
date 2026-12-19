#include <crossbind/extension.h>

void crossbind_extension_meta(crossbind::Registry &registry) {
    for (auto method : {"initialize", "logEvent", "flush"}) {
        registry.function(std::string("meta.") + method, [method](crossbind::Call call) {
            crossbind::android::callJava("meta", method, std::move(call));
        });
    }
}

#include <crossbind/extension.h>

void crossbind_extension_mixpanel(crossbind::Registry &registry) {
    for (auto method : {"initialize", "identify", "track", "reset", "flush"}) {
        registry.function(std::string("mixpanel.") + method, [method](crossbind::Call call) {
            crossbind::android::callJava("mixpanel", method, std::move(call));
        });
    }
}

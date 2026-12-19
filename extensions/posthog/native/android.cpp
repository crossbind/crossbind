#include <crossbind/extension.h>

void crossbind_extension_posthog(crossbind::Registry &registry) {
    for (auto method : {"initialize", "identify", "capture", "reset", "flush"}) {
        registry.function(std::string("posthog.") + method, [method](crossbind::Call call) {
            crossbind::android::callJava("posthog", method, std::move(call));
        });
    }
}

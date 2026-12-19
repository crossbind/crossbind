#include <crossbind/extension.h>

void crossbind_extension_adjust(crossbind::Registry &registry) {
    for (auto method : {"initialize", "trackEvent", "setEnabled"}) {
        registry.function(std::string("adjust.") + method, [method](crossbind::Call call) {
            crossbind::android::callJava("adjust", method, std::move(call));
        });
    }
}

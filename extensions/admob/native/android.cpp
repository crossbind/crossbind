#include <crossbind/extension.h>

void crossbind_extension_admob(crossbind::Registry &registry) {
    for (auto method : {"initialize", "showInterstitial"}) {
        registry.function(std::string("admob.") + method, [method](crossbind::Call call) {
            crossbind::android::callJava("admob", method, std::move(call));
        });
    }
}

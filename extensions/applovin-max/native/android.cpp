#include <crossbind/extension.h>

void crossbind_extension_applovin_max(crossbind::Registry &registry) {
    for (auto method : {"initialize", "showInterstitial"}) {
        registry.function(std::string("applovin-max.") + method, [method](crossbind::Call call) {
            crossbind::android::callJava("applovin-max", method, std::move(call));
        });
    }
}

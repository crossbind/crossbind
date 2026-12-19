#include <crossbind/extension.h>

void crossbind_extension_revenuecat_ui(crossbind::Registry &registry) {
    for (auto method : {"presentPaywall", "presentCustomerCenter"}) {
        registry.function(std::string("revenuecat-ui.") + method, [method](crossbind::Call call) {
            crossbind::android::callJava("revenuecat-ui", method, std::move(call));
        });
    }
}

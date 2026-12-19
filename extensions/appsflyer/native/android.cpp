#include <crossbind/extension.h>

void crossbind_extension_appsflyer(crossbind::Registry &registry) {
    for (auto method : {"start", "logEvent", "setCustomerUserId"}) {
        registry.function(std::string("appsflyer.") + method, [method](crossbind::Call call) {
            crossbind::android::callJava("appsflyer", method, std::move(call));
        });
    }
}

#include <crossbind/extension.h>

void crossbind_extension_adapty(crossbind::Registry &registry) {
    for (auto method : {"configure", "getProducts", "purchase", "getProfile", "restorePurchases"}) {
        registry.function(std::string("adapty.") + method, [method](crossbind::Call call) {
            crossbind::android::callJava("adapty", method, std::move(call));
        });
    }
}

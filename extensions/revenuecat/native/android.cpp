#include <crossbind/extension.h>

void crossbind_extension_revenuecat(crossbind::Registry &registry) {
    for (auto method : {"configure", "getOfferings", "getCustomerInfo", "purchase", "restorePurchases", "logIn", "logOut", "onCustomerInfoChanged"}) {
        registry.function(std::string("revenuecat.") + method, [method](crossbind::Call call) {
            crossbind::android::callJava("revenuecat", method, std::move(call));
        });
    }
}

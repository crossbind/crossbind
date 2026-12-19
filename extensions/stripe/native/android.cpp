#include <crossbind/extension.h>

void crossbind_extension_stripe(crossbind::Registry &registry) {
    for (auto method : {"initialize", "presentPaymentSheet"}) {
        registry.function(std::string("stripe.") + method, [method](crossbind::Call call) {
            crossbind::android::callJava("stripe", method, std::move(call));
        });
    }
}

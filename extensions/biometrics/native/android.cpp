#include <crossbind/extension.h>

void crossbind_extension_biometrics(crossbind::Registry &registry) {
    for (auto method : {"isAvailable", "authenticate"}) {
        registry.function(std::string("biometrics.") + method, [method](crossbind::Call call) {
            crossbind::android::callJava("biometrics", method, std::move(call));
        });
    }
}

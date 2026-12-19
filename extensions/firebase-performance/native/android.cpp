#include <crossbind/extension.h>

void crossbind_extension_firebase_performance(crossbind::Registry &registry) {
    for (auto method : {"startTrace", "incrementMetric", "stopTrace", "setEnabled"}) {
        registry.function(std::string("firebase-performance.") + method, [method](crossbind::Call call) {
            crossbind::android::callJava("firebase-performance", method, std::move(call));
        });
    }
}

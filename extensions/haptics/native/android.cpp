#include <crossbind/extension.h>

void crossbind_extension_haptics(crossbind::Registry &registry) {
    for (auto method : {"impact"}) {
        registry.function(std::string("haptics.") + method, [method](crossbind::Call call) {
            crossbind::android::callJava("haptics", method, std::move(call));
        });
    }
}

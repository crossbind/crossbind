#include <crossbind/extension.h>

void crossbind_extension_local_notifications(crossbind::Registry &registry) {
    for (auto method : {"requestPermission", "schedule", "cancel"}) {
        registry.function(std::string("local-notifications.") + method, [method](crossbind::Call call) {
            crossbind::android::callJava("local-notifications", method, std::move(call));
        });
    }
}

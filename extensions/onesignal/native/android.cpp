#include <crossbind/extension.h>

void crossbind_extension_onesignal(crossbind::Registry &registry) {
    for (auto method : {"initialize", "requestPermission", "login", "logout"}) {
        registry.function(std::string("onesignal.") + method, [method](crossbind::Call call) {
            crossbind::android::callJava("onesignal", method, std::move(call));
        });
    }
}

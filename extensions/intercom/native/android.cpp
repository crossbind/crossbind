#include <crossbind/extension.h>

void crossbind_extension_intercom(crossbind::Registry &registry) {
    for (auto method : {"initialize", "login", "loginGuest", "present", "logout"}) {
        registry.function(std::string("intercom.") + method, [method](crossbind::Call call) {
            crossbind::android::callJava("intercom", method, std::move(call));
        });
    }
}

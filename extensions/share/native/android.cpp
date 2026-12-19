#include <crossbind/extension.h>

void crossbind_extension_share(crossbind::Registry &registry) {
    for (auto method : {"share"}) {
        registry.function(std::string("share.") + method, [method](crossbind::Call call) {
            crossbind::android::callJava("share", method, std::move(call));
        });
    }
}

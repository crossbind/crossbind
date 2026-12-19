#include <crossbind/extension.h>

void crossbind_extension_branch(crossbind::Registry &registry) {
    for (auto method : {"initialize", "handleUrl", "setIdentity", "logout"}) {
        registry.function(std::string("branch.") + method, [method](crossbind::Call call) {
            crossbind::android::callJava("branch", method, std::move(call));
        });
    }
}

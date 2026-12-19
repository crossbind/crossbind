#include <crossbind/extension.h>

void crossbind_extension_google_sign_in(crossbind::Registry &registry) {
    for (auto method : {"signIn", "signOut"}) {
        registry.function(std::string("google-sign-in.") + method, [method](crossbind::Call call) {
            crossbind::android::callJava("google-sign-in", method, std::move(call));
        });
    }
    if (registry.options()["scheme"].isString()) registry.onOpenUrl([](const crossbind::OpenUrl &) {});
}

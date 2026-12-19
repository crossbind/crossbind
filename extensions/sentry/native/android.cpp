#include <crossbind/extension.h>

void crossbind_extension_sentry(crossbind::Registry &registry) {
    for (auto method : {"initialize", "captureMessage", "captureException"}) {
        registry.function(std::string("sentry.") + method, [method](crossbind::Call call) {
            crossbind::android::callJava("sentry", method, std::move(call));
        });
    }
}

#include "crossbind/extension.h"

void crossbind_extension_transcript(crossbind::Registry &registry) {
    for (std::string method : {"mount", "resize", "update"}) {
        registry.function("transcript." + method, [method](crossbind::Call call) {
            crossbind::android::callJava("transcript", method, std::move(call));
        });
    }
}

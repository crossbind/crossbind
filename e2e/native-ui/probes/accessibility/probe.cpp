#include "crossbind/extension.h"

void crossbind_extension_a11yprobe(crossbind::Registry &registry) {
    registry.function("a11yprobe.check", [](crossbind::Call call) {
        crossbind::android::callJava("a11yprobe", "check", std::move(call));
    });
}

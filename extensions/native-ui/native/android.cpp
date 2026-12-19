#include "options.h"

void crossbind_extension_native_ui(crossbind::Registry &registry) {
    registry.function("native-ui.cover", [](crossbind::Call call) {
        crossbind::android::callJava("native-ui", "cover", std::move(call));
    });
    registry.function("native-ui.predictive", [](crossbind::Call call) {
        crossbind::android::callJava("native-ui", "predictive", std::move(call));
    });
    nativeui::install(registry, [](const std::string &method, crossbind::Call call) {
        crossbind::android::callJava("native-ui", method, std::move(call));
    });
}

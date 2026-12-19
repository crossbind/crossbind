#include "crossbind/extension.h"

void crossbind_extension_calendar(crossbind::Registry &registry) {
    registry.function("calendar.open", [](crossbind::Call call) {
        crossbind::android::callJava("calendar", "open", std::move(call));
    });
}

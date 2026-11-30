// Android's Back for a page of the role app: the extension's Java takes the call whole and holds Back while it is open.
#include "crossbind/extension.h"

#include <utility>

void crossbind_extension_back(crossbind::Registry &registry) {
    registry.function("back.take", [](crossbind::Call call) { crossbind::android::callJava("back", "take", std::move(call)); });
}

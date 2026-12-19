#include <crossbind/extension.h>

void crossbind_extension_in_app_review(crossbind::Registry &registry) {
    for (auto method : {"requestReview"}) {
        registry.function(std::string("in-app-review.") + method, [method](crossbind::Call call) {
            crossbind::android::callJava("in-app-review", method, std::move(call));
        });
    }
}

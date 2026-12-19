#include <crossbind/mobile.h>

extern "C" crossbind::mobile::Entry CBInAppReview;

void crossbind_extension_in_app_review(crossbind::Registry &registry) {
    crossbind::mobile::bind(registry, "in-app-review", {"requestReview"}, CBInAppReview);
}

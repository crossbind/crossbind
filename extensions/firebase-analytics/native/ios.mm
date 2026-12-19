#include <crossbind/mobile.h>

extern "C" crossbind::mobile::Entry CBFirebaseAnalytics;

void crossbind_extension_firebase_analytics(crossbind::Registry &registry) {
    crossbind::mobile::bind(registry, "firebase-analytics", {"logEvent", "setUserId", "setEnabled"}, CBFirebaseAnalytics);
}

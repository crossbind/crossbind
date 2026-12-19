#include <crossbind/mobile.h>

extern "C" crossbind::mobile::Entry CBFirebaseCrashlytics;

void crossbind_extension_firebase_crashlytics(crossbind::Registry &registry) {
    crossbind::mobile::bind(registry, "firebase-crashlytics", {"log", "recordError", "setUserId", "setEnabled"}, CBFirebaseCrashlytics);
}

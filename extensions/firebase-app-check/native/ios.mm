#include <crossbind/mobile.h>

extern "C" crossbind::mobile::Entry CBFirebaseAppCheck;

void crossbind_extension_firebase_app_check(crossbind::Registry &registry) {
    crossbind::mobile::bind(registry, "firebase-app-check", {"initialize", "getToken"}, CBFirebaseAppCheck);
}

#include <crossbind/mobile.h>

extern "C" crossbind::mobile::Entry CBFirebaseRemoteConfig;

void crossbind_extension_firebase_remote_config(crossbind::Registry &registry) {
    crossbind::mobile::bind(registry, "firebase-remote-config", {"fetchAndActivate", "getString", "getBoolean", "getNumber"}, CBFirebaseRemoteConfig);
}

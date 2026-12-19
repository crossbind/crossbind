#include <crossbind/mobile.h>

extern "C" crossbind::mobile::Entry CBOneSignal;

void crossbind_extension_onesignal(crossbind::Registry &registry) {
    crossbind::mobile::bind(registry, "onesignal", {"initialize", "requestPermission", "login", "logout"}, CBOneSignal);
}
